import { projectRequest as c, type ChoiceQuestion } from "@/content/project-request";
import { isEmail, isPhone, normalizeUrl } from "@/lib/validators";

/**
 * The form rules behind /project-request: what is on screen, what is valid,
 * and how a submission is cleaned. Pure, and safe for the client bundle,
 * which is why it is separate from lib/projectRequest.ts: that module reads
 * the homepage pricing content, and content/home.ts re-exports every case
 * study.
 *
 * Since 27 Nov 2026 the form is four short questions and a contact form, one
 * screen each (owner, after averlo.co/booking).
 */

export type Answers = {
  need: string[];
  size: string;
  deadline: string;
  deadlineDate: string;
  deadlineReason: string;
  budget: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  currentUrl: string;
  note: string;
  /** Lead source tag from `?via=`. Never personal data (§8). */
  via: string;
};

export type Field = keyof Answers;

export const VIA_PATTERN = /^[a-z0-9-]{1,24}$/;

export const emptyAnswers: Answers = {
  need: [],
  size: "",
  deadline: "",
  deadlineDate: "",
  deadlineReason: "",
  budget: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  currentUrl: "",
  note: "",
  via: "",
};

export const MULTI = ["need"] as const;
export type MultiField = (typeof MULTI)[number];

const CHOICES = {
  need: c.need,
  size: c.size,
  deadline: c.deadline,
  budget: c.budget,
} satisfies Partial<Record<Field, ChoiceQuestion>>;
export type ChoiceField = keyof typeof CHOICES;

const TEXT_LIMITS = {
  deadlineReason: c.deadlineReason.maxLength,
  name: c.name.maxLength,
  email: c.email.maxLength,
  company: c.company.maxLength,
  phone: c.phone.maxLength,
  currentUrl: c.currentUrl.maxLength,
  note: c.note.maxLength,
} satisfies Partial<Record<Field, number>>;

/** The one textarea; every other typed answer is one line. */
const MULTILINE = new Set<Field>(["note"]);

/** The label a choice id stands for, or "" for an id the question doesn't list. */
export function labelOf(field: ChoiceField, value: string): string {
  return CHOICES[field].options.find((opt) => opt.value === value)?.label ?? "";
}

export const has = (list: string[], value: string) => list.includes(value);

/**
 * Which conditional questions are on screen for these answers. One function
 * for both sides: the form shows exactly these, and the server keeps exactly
 * these, so a hidden question can never submit a value.
 */
export function visibility(a: Answers) {
  // The size question is skipped when every need is a landing page or Google work.
  const landingOrSeoOnly = a.need.length > 0 && a.need.every((n) => n === "landing" || n === "seo");
  return {
    size: !landingOrSeoOnly,
    deadlineFixed: a.deadline === "fixed",
    // Partner-sourced leads are priced by the partner: no euro figures (§8).
    budget: !a.via,
  };
}
export type Visibility = ReturnType<typeof visibility>;

/** Clear every answer whose question is hidden, so it submits nothing. */
export function prune(a: Answers): Answers {
  const v = visibility(a);
  const out = { ...a };
  if (!v.size) out.size = "";
  if (!v.deadlineFixed) {
    out.deadlineDate = "";
    out.deadlineReason = "";
  }
  if (!v.budget) out.budget = "";
  return out;
}

/**
 * Tick or untick one multi-select option. An exclusive option ("Not sure")
 * clears the rest, and picking anything else clears it.
 */
export function toggle(field: MultiField, list: string[], value: string): string[] {
  if (list.includes(value)) return list.filter((v) => v !== value);
  if (isExclusive(field, value)) return [value];
  return [...list.filter((v) => !isExclusive(field, v)), value];
}

/** "Not sure": an answer that stands alone. */
export function isExclusive(field: MultiField, value: string): boolean {
  return Boolean(CHOICES[field].options.find((opt) => opt.value === value)?.exclusive);
}

/**
 * Read and clean a submission: trim, cap every text, keep only listed choice
 * ids, settle exclusive options, then drop whatever is hidden. Takes getters
 * rather than FormData, so it doesn't care where the values came from.
 */
export function parseAnswers(get: (key: string) => string, getAll: (key: string) => string[]): Answers {
  const out: Answers = { ...emptyAnswers };

  for (const [field, max] of Object.entries(TEXT_LIMITS) as [keyof typeof TEXT_LIMITS, number][]) {
    let value = get(field);
    // One-line answers stay on one line: a pasted or forged line break must
    // never reach the email subject or split a line of the email body.
    if (!MULTILINE.has(field)) value = value.replace(/\s+/g, " ");
    out[field] = value.trim().slice(0, max);
  }

  for (const field of Object.keys(CHOICES) as ChoiceField[]) {
    if ((MULTI as readonly string[]).includes(field)) continue;
    const value = get(field).trim();
    (out[field] as string) = labelOf(field, value) ? value : "";
  }

  for (const field of MULTI) {
    const allowed = new Set(CHOICES[field].options.map((opt) => opt.value));
    const picked = [...new Set(getAll(field).map((v) => v.trim()))].filter((v) => allowed.has(v));
    // A tampered pair of exclusives, or an exclusive beside others: keep the
    // first exclusive alone, which is what the form itself would hold.
    const exclusive = picked.find((v) => CHOICES[field].options.find((opt) => opt.value === v)?.exclusive);
    out[field] = exclusive ? [exclusive] : picked;
  }

  const date = get("deadlineDate").trim();
  out.deadlineDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) ? date : "";

  const via = get("via").trim();
  out.via = VIA_PATTERN.test(via) ? via : "";

  return prune(out);
}

/* ------------------------------------------------------------------ *
 * Screens
 * ------------------------------------------------------------------ */

/** The five screens, in order: four questions, then the form. */
export const SCREENS = ["need", "size", "deadline", "budget", "details"] as const;
export type Screen = (typeof SCREENS)[number];

/** The screens these answers show, in order. */
export function screens(a: Answers): Screen[] {
  const v = visibility(a);
  return SCREENS.filter((s) => (s === "size" ? v.size : s === "budget" ? v.budget : true));
}

/** A choice question with no "Not sure" style option gets the plainer error. */
function pickMessage(field: ChoiceField): string {
  const unsure = CHOICES[field].options.some((opt) => opt.value === "unsure");
  return unsure ? c.errors.pick : c.errors.pickOne;
}

/**
 * The problems on one screen, in on-screen order, so the first entry is the
 * field to focus. The budget is optional, and so is everything on the form
 * but the name and email.
 */
export function validateScreen(screen: Screen, a: Answers): [Field, string][] {
  const errors: [Field, string][] = [];
  if (screen === "need" && !a.need.length) errors.push(["need", pickMessage("need")]);
  if (screen === "size" && visibility(a).size && !a.size) errors.push(["size", pickMessage("size")]);
  if (screen === "deadline" && !a.deadline) errors.push(["deadline", pickMessage("deadline")]);
  if (screen === "details") {
    if (!a.name.trim()) errors.push(["name", c.errors.name]);
    if (!a.email.trim()) errors.push(["email", c.errors.emailEmpty]);
    else if (!isEmail(a.email.trim())) errors.push(["email", c.errors.email]);
    if (a.phone.trim() && !isPhone(a.phone.trim())) errors.push(["phone", c.errors.phone]);
    if (a.currentUrl.trim() && !normalizeUrl(a.currentUrl)) errors.push(["currentUrl", c.errors.url]);
  }
  return errors;
}

/** Every problem on every screen these answers show, the first screen's first. */
export function validateAll(a: Answers): [Screen, [Field, string][]] | null {
  for (const screen of screens(a)) {
    const problems = validateScreen(screen, a);
    if (problems.length) return [screen, problems];
  }
  return null;
}
