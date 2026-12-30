"use server";

import { headers } from "next/headers";

import { bookContact } from "@/content/book-a-call";
import { searchAscent } from "@/content/search-ascent";
import { websiteInAWeek } from "@/content/website-in-a-week";

import {
  isEmail,
  isPhone,
  normalizeUrl,
  notify,
  quarantine,
  rateLimited,
  spamReason,
  storeSubmission,
  type Submission,
} from "@/lib/forms";

/** What the visitor typed, sent back with an error so the form can refill it. */
export type ContactValues = Partial<
  Record<"name" | "email" | "phone" | "website" | "message" | "check" | "plan", string>
>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; values?: ContactValues };

/**
 * Contact form on /book-a-call, and the message form on /services/website-and-seo,
 * which also asks which plan it's about. Two delivery legs, both best-effort: the row
 * lands in Supabase (the durable record) and a notification goes out through
 * Resend. A submission counts as delivered if either leg succeeds, so the form
 * keeps working while one of them is unconfigured or having a bad day, and a
 * lead is only ever lost if both fail.
 */
export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (formData.get("fax")) {
    return { status: "success" };
  }

  const ip = ((await headers()).get("x-forwarded-for") ?? "local")
    .split(",")[0]
    .trim();
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: "Too many requests. Try again in a bit.",
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Optional pair: only rejected when filled in and malformed.
  const phone = String(formData.get("phone") ?? "").trim();
  const rawWebsite = String(formData.get("website") ?? "").trim();
  const website = rawWebsite ? normalizeUrl(rawWebsite) : null;
  const check = String(formData.get("check") ?? "").trim();

  // Only on the two sales pages, and only one of the plans on that page.
  const salesPage = [searchAscent, websiteInAWeek].find((p) => p.path === formData.get("page"));
  const plan = salesPage?.booking.message.plan.options.find((p) => p.id === formData.get("plan"));

  // React resets the form after every submission, so an error has to carry
  // the typed values back or the visitor loses everything they wrote.
  const values: ContactValues = { name, email, phone, website: rawWebsite, message, check, plan: plan?.id };
  const fail = (text: string): ContactFormState => ({
    status: "error",
    message: text,
    values,
  });

  if (!name) {
    return fail("Add your name.");
  }
  if (!isEmail(email)) {
    return fail("That doesn't look like an email address.");
  }
  if (!message) {
    return fail("Tell us what you need.");
  }
  if (!bookContact.fields.check.answers.includes(check.toLowerCase())) {
    return fail("That's not quite it. What's 2 + 2?");
  }
  if (phone && !isPhone(phone)) {
    return fail("That doesn't look like a phone number.");
  }
  if (rawWebsite && !website) {
    return fail("That doesn't look like a website address.");
  }

  const submission: Submission = {
    source: "book-a-call",
    name,
    email,
    phone: phone || null,
    website,
    message,
    ...(salesPage && { payload: { page: salesPage.path, ...(plan && { plan: plan.label }) } }),
  };

  // Looks like spam: kept for review, not emailed, answered as a success.
  const spam = spamReason({
    text: [message],
    names: [name],
    sites: website ? [website] : [],
    openedAt: formData.get("ts"),
    now: Date.now(),
  });
  if (spam) {
    await quarantine({ ...submission, spam });
    return { status: "success" };
  }

  const stored = await storeSubmission(submission);

  const emailed = await notify({
    subject: `Contact form: ${name}`,
    replyTo: email,
    to: process.env.CONTACT_TO_EMAIL,
    lines: [
      `Name: ${name}`,
      `Email: ${email}`,
      phone && `Phone: ${phone}`,
      website && `Website: ${website}`,
      plan ? `Plan: ${[plan.label, plan.price].filter(Boolean).join(", ")}` : null,
      salesPage ? `Sent from: ${salesPage.path}` : null,
      "",
      message,
    ],
  });

  if (!stored && !emailed) {
    console.error("submitContact: submission not delivered", { name, email });
    return fail("Something went wrong sending your message.");
  }

  return { status: "success" };
}
