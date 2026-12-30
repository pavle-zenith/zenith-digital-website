"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { useCurrency } from "@/components/ui/LocalPrice";
import {
  submitProjectRequest,
  type ProjectRequestState,
} from "@/app/project-request/actions";
import {
  projectRequest as c,
  type ChoiceOption,
  type ChoiceQuestion,
  type TextQuestion,
} from "@/content/project-request";
import { trackLead, trackStep } from "@/lib/analytics";
import { priceText } from "@/lib/currency";
import {
  SCREENS,
  VIA_PATTERN,
  emptyAnswers,
  isExclusive,
  prune,
  screens,
  toggle,
  validateAll,
  validateScreen,
  visibility,
  type Answers,
  type Field,
  type Screen,
} from "@/lib/projectRequestForm";
import { cn } from "@/lib/utils";

type Contact = { email: string; whatsapp: string };
type Errors = Partial<Record<Field, string>>;
type View = "intro" | Screen;
/** What a history entry this form pushed carries, beside Next's own keys. */
type Entry = { zdScreen?: View; zdPrev?: boolean } | null;

const initialState: ProjectRequestState = { status: "idle" };

/** The budget slider's stops: every band but "Not sure", which is a pill. */
const BANDS = c.budget.options.filter((o) => o.value !== "unsure");
const BUDGET_UNSURE = c.budget.options.find((o) => o.value === "unsure") as ChoiceOption;

/**
 * The server action, with a dropped connection turned into the form's own
 * failure message. Without this a network error would throw past the form
 * to the error page; this way the answers stay on screen to send again.
 */
async function send(prev: ProjectRequestState, data: FormData): Promise<ProjectRequestState> {
  try {
    return await submitProjectRequest(prev, data);
  } catch {
    return { status: "error", message: c.errors.failed };
  }
}

// Screens reported this page load. Module level, not a ref: the Suspense
// fallback below is a second instance of the form, and each screen should be
// counted once however many instances mount.
const tracked = new Set<number>();

/**
 * /project-request: four short questions and a contact form, one screen each
 * (owner, 27 Nov 2026, after averlo.co/booking).
 *
 * - Desktop: the flow fills the screen's height inside the site's 1440px
 *   frame, rails and hairlines as on every page. Phones: the frame is the
 *   screen, so it is full screen.
 * - A header with the wordmark and the count ("2 / 5"), a progress line, the
 *   question at the top of one column, and Back and Continue fixed at the
 *   foot. Only the column scrolls, if a screen ever needs it.
 * - The intro (heading, lead, Pavle's byline) is the first screen.
 * - Options are pills with an icon; the budget is a slider over the bands.
 * - Continue checks the screen; Send checks every screen and goes back to
 *   the first with a problem. The server runs the same rules
 *   (lib/projectRequestForm.ts).
 * - Every screen is a history entry, so a phone's back gesture steps back.
 * - Nothing is saved between visits: a refresh starts again at the intro.
 */
export function ProjectRequestForm({ contact, founderImage }: { contact: Contact; founderImage: string }) {
  // useSearchParams needs a Suspense boundary for prerendering; the fallback
  // is the same form with no `via`, as PartnerForm does it.
  return (
    <Suspense fallback={<Flow via="" contact={contact} founderImage={founderImage} />}>
      <WithVia contact={contact} founderImage={founderImage} />
    </Suspense>
  );
}

function WithVia({ contact, founderImage }: { contact: Contact; founderImage: string }) {
  const raw = useSearchParams().get("via") ?? "";
  return <Flow via={VIA_PATTERN.test(raw) ? raw : ""} contact={contact} founderImage={founderImage} />;
}

function Flow({ via, contact, founderImage }: { via: string; contact: Contact; founderImage: string }) {
  const [answers, setAnswers] = useState<Answers>(() => ({ ...emptyAnswers, via }));
  const [view, setView] = useState<View>("intro");
  const [errors, setErrors] = useState<Errors>({});
  const [state, dispatch, pending] = useActionState(send, initialState);

  const mainRef = useRef<HTMLElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  // Read by the popstate listener, which is registered once.
  const answersRef = useRef(answers);
  const doneRef = useRef(false);
  // Set the moment a send starts, before `pending` can re-render: a double tap
  // fires two submit events in one frame, and both would see pending false.
  const sendingRef = useRef(false);
  /** Where focus goes after the next render: the screen's heading or a field. */
  const focusNext = useRef<"heading" | Field | null>(null);
  /** Picks cleared by "Not sure", kept to restore. */
  const stash = useRef<string[]>([]);

  const headingId = useId();
  const hintId = useId();

  const v = visibility(answers);
  const list = screens(answers);
  const done = state.status === "success";
  const index = view === "intro" ? -1 : list.indexOf(view);
  const last = view === "details";

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    if (!pending) sendingRef.current = false;
  }, [pending]);

  // Every visit starts at the intro: mark this entry as the intro, and drop
  // the `?step=` an earlier version of the form kept in the address.
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("step");
    window.history.replaceState(
      { ...window.history.state, zdScreen: "intro", zdPrev: false },
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, []);

  // One analytics event per screen reached, numbered in the full order
  // (need 1 to details 5), so a skipped question never shifts the numbers.
  useEffect(() => {
    if (view === "intro" || done) return;
    const n = SCREENS.indexOf(view) + 1;
    if (tracked.has(n)) return;
    tracked.add(n);
    trackStep(n);
  }, [view, done]);

  // The browser's back and forward gestures move between screens, never past
  // one that isn't answered.
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      if (doneRef.current) return;
      const target = (event.state as Entry)?.zdScreen ?? "intro";
      const to = reachable(answersRef.current, target);
      if (to !== target) {
        window.history.replaceState({ ...window.history.state, zdScreen: to, zdPrev: false }, "");
      }
      setErrors({});
      focusNext.current = "heading";
      setView(to);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Move focus after a screen change or a failed check.
  useEffect(() => {
    const target = focusNext.current;
    if (!target) return;
    focusNext.current = null;
    const main = mainRef.current;
    if (target === "heading") {
      main?.scrollTo({ top: 0 });
      main?.querySelector<HTMLElement>("[data-heading]")?.focus({ preventScroll: true });
      return;
    }
    const field = main?.querySelector<HTMLElement>(`[data-field="${target}"]`);
    const control = field?.querySelector<HTMLElement>("input, textarea");
    field?.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    control?.focus({ preventScroll: true });
  }, [view, errors]);

  // A failed send: the button was disabled while it ran, so focus fell to the
  // page. Put it on the message, which also reads it out.
  useEffect(() => {
    if (state.status !== "error" || pending) return;
    mainRef.current?.querySelector<HTMLElement>("[data-send-error]")?.focus();
  }, [state, pending]);

  useEffect(() => {
    if (!done) return;
    doneRef.current = true;
    trackLead("project-request");
    window.history.replaceState({ ...window.history.state, zdScreen: null, zdPrev: false }, "");
    mainRef.current?.querySelector<HTMLElement>("[data-heading]")?.focus({ preventScroll: true });
  }, [done]);

  /** Change answers, re-apply the visibility rules, and clear the edited fields' errors. */
  const change = (fields: Field[], next: Partial<Answers>) => {
    setAnswers((prev) => prune({ ...prev, ...next }));
    setErrors((prev) => {
      if (!fields.some((f) => f in prev)) return prev;
      const rest = { ...prev };
      for (const f of fields) delete rest[f];
      return rest;
    });
  };
  const pick = (field: Field) => (value: string) => change([field], { [field]: value });
  const type = (field: Field) => (value: string) => change([field], { [field]: value });
  // Ticking "Not sure" clears the other needs; unticking it, or picking
  // something else, brings them back, so one tap never loses an answer.
  const flipNeed = (value: string) => {
    const before = answers.need;
    let after = toggle("need", before, value);
    const wasAlone = before.some((x) => isExclusive("need", x));
    const isAlone = after.some((x) => isExclusive("need", x));
    if (!wasAlone && isAlone) stash.current = before;
    if (wasAlone && !isAlone) {
      after = [...new Set([...stash.current, ...after])];
      stash.current = [];
    }
    change(["need"], { need: after });
  };

  const go = (to: View) => {
    setErrors({});
    window.history.pushState({ ...window.history.state, zdScreen: to, zdPrev: true }, "");
    focusNext.current = "heading";
    setView(to);
  };

  const fail = (problems: [Field, string][]) => {
    setErrors(Object.fromEntries(problems));
    focusNext.current = problems[0][0];
  };

  const goNext = () => {
    if (view === "intro") return go(list[0]);
    const problems = validateScreen(view, answers);
    if (problems.length) return fail(problems);
    if (!last) return go(list[index + 1]);

    // Send: every screen checked again; the first with a problem comes back
    // on screen with its message.
    const found = validateAll(answers);
    if (found) {
      const [screen, screenProblems] = found;
      if (screen !== view) {
        window.history.replaceState({ ...window.history.state, zdScreen: screen, zdPrev: false }, "");
        setView(screen);
      }
      return fail(screenProblems);
    }
    sendingRef.current = true;
    const data = formDataOf(answers, honeypotRef.current?.value ?? "");
    startTransition(() => dispatch(data));
  };

  const goBack = () => {
    if (view === "intro") return;
    setErrors({});
    const entry = window.history.state as Entry;
    // The previous screen is the previous history entry: let the browser go
    // there, so the back gesture and this button walk the same stack.
    if (entry?.zdPrev && entry.zdScreen === view) return window.history.back();
    const to: View = index > 0 ? list[index - 1] : "intro";
    window.history.replaceState({ ...window.history.state, zdScreen: to, zdPrev: false }, "");
    focusNext.current = "heading";
    setView(to);
  };

  // Continue is the form's submit button, so Enter in a one-line field moves
  // on (and sends on the last screen); the textarea keeps Enter for new lines.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || sendingRef.current) return;
    goNext();
  };

  const progress = done ? 1 : view === "intro" ? 0 : (index + 1) / list.length;
  const question = view === "intro" || view === "details" ? null : QUESTION[view];

  return (
    <div className="tone-light h-dvh bg-light-bg text-light-text">
      {/* The site's frame: a 1440px column between hairline rails. */}
      <div className="frame flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between sm:h-20">
          <Link href="/" className="font-display text-body-lg font-medium lowercase tracking-tight">
            {c.wordmark}
          </Link>
          {view !== "intro" && !done ? (
            <p className="font-mono text-label tabular-nums text-light-muted">
              <span aria-hidden>{c.counter(index + 1, list.length)}</span>
              <span className="sr-only">{c.counterLabel(index + 1, list.length)}</span>
            </p>
          ) : null}
        </header>
        {/* The header's bottom rule, filling as the screens go by. */}
        <div
          role="progressbar"
          aria-label={c.progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="frame-bleed h-0.5 shrink-0 bg-(--rule)"
        >
          <div
            className="h-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {done ? (
          <main id="main" ref={mainRef} className={mainCls}>
            <div role="status" className={columnCls}>
              <Success name={answers.name} contact={contact} />
            </div>
          </main>
        ) : (
          <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <main id="main" ref={mainRef} className={mainCls}>
              {/* Keyed by screen, so each one arrives with the same short rise. */}
              <div key={view} className={columnCls}>
                {view === "intro" ? (
                  <Intro founderImage={founderImage} />
                ) : (
                  <>
                    <h1 id={headingId} data-heading tabIndex={-1} className={headingCls}>
                      {question ? question.label : c.contactStep.label}
                    </h1>
                    {question?.hint ? (
                      <p id={hintId} className="mt-3 text-body-lg text-light-muted">
                        {keepLast(question.hint)}
                      </p>
                    ) : null}
                    <div className="mt-8 sm:mt-10">{body()}</div>
                  </>
                )}
              </div>
            </main>

            {/* The actions, in the same place on every screen: Back at the left,
                Continue filling the rest, under a rule across the frame. */}
            <div className="frame-bleed shrink-0 border-t border-(--rule)">
              <div className={cn(innerCls, "flex gap-3 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:py-6")}>
                {view !== "intro" ? (
                  <button type="button" onClick={goBack} className={backCls}>
                    {c.buttons.back}
                  </button>
                ) : null}
                <button type="submit" disabled={pending} className={primaryCls}>
                  {view === "intro"
                    ? c.buttons.start
                    : last
                      ? pending
                        ? c.buttons.pending
                        : c.buttons.submit
                      : c.buttons.next}
                  <Arrow />
                </button>
              </div>
            </div>

            {/* Honeypot: hidden from people, filled by bots. */}
            <input
              ref={honeypotRef}
              type="text"
              name="fax"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
          </form>
        )}
      </div>
    </div>
  );

  /** The current screen's answers. */
  function body(): ReactNode {
    const labelled = { labelledBy: headingId, describedBy: question?.hint ? hintId : undefined };
    switch (view) {
      case "need":
        return <Choice field="need" q={c.need} multiple value={answers.need} onPick={flipNeed} error={errors.need} {...labelled} />;
      case "size":
        return <Choice field="size" q={c.size} value={answers.size} onPick={pick("size")} error={errors.size} {...labelled} />;
      case "deadline":
        return (
          <Choice field="deadline" q={c.deadline} value={answers.deadline} onPick={pick("deadline")} error={errors.deadline} {...labelled}>
            {v.deadlineFixed ? (
              <>
                <Text
                  field="deadlineDate"
                  q={c.deadlineDate}
                  inputType="date"
                  min={todayIso()}
                  value={answers.deadlineDate}
                  onType={type("deadlineDate")}
                />
                <Text
                  field="deadlineReason"
                  q={c.deadlineReason}
                  value={answers.deadlineReason}
                  onType={type("deadlineReason")}
                />
              </>
            ) : null}
          </Choice>
        );
      case "budget":
        return <Budget value={answers.budget} onChange={pick("budget")} {...labelled} />;
      case "details":
        return (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Text
                field="name"
                q={c.name}
                value={answers.name}
                onType={type("name")}
                error={errors.name}
                autoComplete="name"
                required
              />
              <Text
                field="email"
                q={c.email}
                inputType="email"
                inputMode="email"
                autoComplete="email"
                value={answers.email}
                onType={type("email")}
                error={errors.email}
                required
              />
              <Text
                field="company"
                q={c.company}
                value={answers.company}
                onType={type("company")}
                autoComplete="organization"
              />
              <Text
                field="phone"
                q={c.phone}
                inputType="tel"
                inputMode="tel"
                autoComplete="tel"
                value={answers.phone}
                onType={type("phone")}
                error={errors.phone}
              />
              <div className="sm:col-span-2">
                <Text
                  field="currentUrl"
                  q={c.currentUrl}
                  inputMode="url"
                  autoComplete="url"
                  value={answers.currentUrl}
                  onType={type("currentUrl")}
                  error={errors.currentUrl}
                />
              </div>
              <div className="sm:col-span-2">
                <Text field="note" q={c.note} rows={3} value={answers.note} onType={type("note")} />
              </div>
            </div>
            <p className="mt-6 text-body text-light-muted">
              {c.consent.before}{" "}
              <Link href={c.consent.href} target="_blank" rel="noopener" className={linkCls}>
                {c.consent.link}
              </Link>
              .
            </p>
            {state.status === "error" ? (
              <p
                role="alert"
                tabIndex={-1}
                data-send-error
                className="mt-5 flex items-start gap-2 text-body text-negative-ink focus:outline-none"
              >
                <AlertIcon />
                <span>{state.message}</span>
              </p>
            ) : null}
          </>
        );
      default:
        return null;
    }
  }
}

/* ------------------------------------------------------------------ *
 * Rules
 * ------------------------------------------------------------------ */

/** Each question screen's heading and hint. */
const QUESTION: Record<Exclude<Screen, "details">, { label: string; hint?: string }> = {
  need: c.need,
  size: c.size,
  deadline: c.deadline,
  budget: c.budget,
};

/**
 * Where a back or forward gesture may land: the screen asked for, unless an
 * earlier one is unanswered (then that one), or the answers no longer show it
 * (then the nearest shown screen before it).
 */
function reachable(a: Answers, target: View): View {
  if (target === "intro") return "intro";
  const list = screens(a);
  let to: Screen | undefined = target;
  if (!list.includes(target)) {
    const at = SCREENS.indexOf(target);
    to = [...list].reverse().find((s) => SCREENS.indexOf(s) < at);
  }
  if (!to) return list[0];
  for (const screen of list) {
    if (screen === to) break;
    if (validateScreen(screen, a).length) return screen;
  }
  return to;
}

/** The answers as the server action reads them, hidden questions dropped. */
function formDataOf(a: Answers, fax: string): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(prune(a))) {
    if (Array.isArray(value)) for (const item of value) data.append(key, item);
    else data.set(key, value);
  }
  data.set("fax", fax);
  return data;
}

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ------------------------------------------------------------------ *
 * Parts
 * ------------------------------------------------------------------ */

// The scrolling area spans the frame's rails, so its scrollbar sits on the
// rail; the column inside puts the frame's gutter back.
const mainCls = "frame-bleed relative min-h-0 flex-1 overflow-y-auto";

/** The frame's gutter, then the one centred column every screen uses. */
const innerCls = "mx-auto w-full max-w-[calc(42rem+2*clamp(20px,4vw,64px))] px-[clamp(20px,4vw,64px)]";

const columnCls = cn(innerCls, "pt-10 pb-12 sm:pt-14 lg:pt-12 motion-safe:animate-[wf-rise_.35s_ease-out]");

const headingCls =
  "font-display text-h2 font-medium leading-tight tracking-tight text-balance text-light-text focus:outline-none";

// scroll-mb: a focused field scrolls clear of the actions at the foot.
const inputCls =
  "mt-1.5 w-full scroll-mb-28 rounded-btn border border-light-border bg-light-bg px-4 py-3 text-body text-light-text outline-none transition placeholder:text-light-muted focus:border-light-muted aria-invalid:border-negative";

const primaryCls =
  "btn-animated group btn flex-1 border-transparent active:scale-[.99] disabled:opacity-60";

const backCls =
  "btn shrink-0 btn-line active:scale-[.99]";

const linkCls = "font-medium text-light-text underline underline-offset-4 transition hover:text-accent";

/**
 * The first screen: what this is, what happens after it, and who's asking.
 * Order matters on a phone: the heading, the lead and the three "what happens
 * next" lines sit above the actions; the founder line, the proof row, one
 * testimonial and the partner marks follow for anyone who scrolls first.
 */
function Intro({ founderImage }: { founderImage: string }) {
  const t = c.intro.testimonial;
  return (
    <>
      <p className="font-mono text-label uppercase track-label text-light-muted">{c.intro.eyebrow}</p>
      <h1
        data-heading
        tabIndex={-1}
        className="mt-4 font-display text-h1 font-medium leading-[1.08] tracking-tight text-balance focus:outline-none"
      >
        {c.intro.heading}
      </h1>
      <p className="mt-5 text-body-lg text-light-muted">{keepLast(c.intro.lead)}</p>

      {/* What happens next */}
      <h2 className="mt-8 font-mono text-label uppercase track-label text-light-muted">{c.intro.nextLabel}</h2>
      <ol className="mt-4 space-y-3">
        {c.intro.next.map((line, i) => (
          <li key={line} className="flex items-start gap-3 text-body text-light-text">
            <span
              aria-hidden
              className="mt-px inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-btn bg-light-surface font-mono text-label tabular-nums text-light-muted"
            >
              {i + 1}
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ol>

      {/* Who reads it */}
      <div className="mt-8 flex items-center gap-3">
        <Image
          src={founderImage}
          alt=""
          width={80}
          height={100}
          className="h-12 w-12 shrink-0 rounded-[6px] object-cover object-top"
        />
        <div>
          <p className="text-body font-medium text-light-text">{keepLast(c.intro.founder.name)}</p>
          <p className="text-body text-light-muted">{keepLast(c.intro.founder.credentials)}</p>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 text-body text-light-muted">
        <Lock />
        {c.intro.privacy}
      </p>

      {/* Proof, for anyone who scrolls before starting */}
      <div className="mt-10 border-t border-light-border pt-8">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {c.intro.proof.avatars.map((src) => (
              <span key={src} className="relative h-10 w-10 overflow-hidden rounded-[6px] ring-2 ring-light-bg">
                <Image src={src} alt="" fill sizes="40px" className="object-cover" />
              </span>
            ))}
          </div>
          <p className="font-display text-body font-medium text-light-text">{keepLast(c.intro.proof.label)}</p>
        </div>

        <figure className="mt-8">
          <blockquote className="text-body-lg text-light-text">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-4 flex items-center gap-3">
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[6px]">
              <Image src={t.avatar} alt="" fill sizes="36px" className="object-cover" />
            </span>
            <span className="text-body">
              <span className="font-medium text-light-text">{t.name}</span>
              <span className="text-light-muted">, {t.role}</span>
            </span>
          </figcaption>
        </figure>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {c.intro.logos.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={180}
              height={40}
              className={cn(logo.className, "w-auto object-contain opacity-60 invert")}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function Lock() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Success({ name, contact }: { name: string; contact: Contact }) {
  // "Dr. Ana Petrović" is greeted as Ana, not as "Dr.".
  const names = name.trim().split(/\s+/);
  const firstName = names.find((n) => !n.endsWith(".")) ?? names[0];
  return (
    <>
      <h1 data-heading tabIndex={-1} className={headingCls}>
        {c.success.heading(firstName)}
      </h1>
      <p className="mt-4 text-body-lg text-light-muted">{keepLast(c.success.body)}</p>
      <p className="mt-8 border-t border-light-border pt-6 text-body">
        {c.success.more}{" "}
        <a href={contact.email} className={linkCls}>
          {c.success.emailLink}
        </a>
        <span aria-hidden className="text-light-muted">
          {" · "}
        </span>
        <a href={contact.whatsapp} target="_blank" rel="noopener" className={linkCls}>
          {c.success.whatsappLink}
        </a>
      </p>
    </>
  );
}

/**
 * A question answered by tapping: radios, or checkboxes with `multiple`.
 * Pills, one under another, as on averlo.co/booking. An answer that clears
 * the others ("Not sure yet") sits below a rule, so the either/or reads
 * before the tap. Fields an option reveals render under the list. Labelled
 * by the screen's heading.
 */
function Choice({
  field,
  q,
  value,
  onPick,
  error,
  multiple = false,
  labelledBy,
  describedBy,
  children,
}: {
  field: Field;
  q: ChoiceQuestion;
  value: string | string[];
  onPick: (value: string) => void;
  error?: string;
  multiple?: boolean;
  labelledBy?: string;
  describedBy?: string;
  children?: ReactNode;
}) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  return (
    <fieldset data-field={field} aria-labelledby={labelledBy} aria-describedby={describedBy} className="min-w-0">
      <div className="flex flex-col items-stretch gap-2 sm:items-start">
        {q.options.map((option, i) => (
          <div key={option.value} className="contents">
            {option.exclusive && !q.options[i - 1]?.exclusive ? (
              <span aria-hidden className="my-2 block w-full border-t border-light-border" />
            ) : null}
            <Pill
              type={multiple ? "checkbox" : "radio"}
              name={field}
              option={option}
              checked={selected.includes(option.value)}
              onChange={() => onPick(option.value)}
              invalid={Boolean(error)}
              describedBy={errorId}
            />
          </div>
        ))}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      {children ? <div className="mt-6 grid max-w-md gap-5">{children}</div> : null}
    </fieldset>
  );
}

/**
 * The budget, as on averlo.co/booking: the chosen band large, a slider over
 * the bands under it, and "Not sure" as a pill. Optional, so nothing is
 * chosen until the slider is touched; touching it anywhere, even where the
 * handle already rests, picks that band.
 */
function Budget({
  value,
  onChange,
  labelledBy,
  describedBy,
}: {
  value: string;
  onChange: (value: string) => void;
  labelledBy?: string;
  describedBy?: string;
}) {
  const band = BANDS.findIndex((o) => o.value === value);
  const at = Math.max(band, 0);
  const currency = useCurrency();
  // The visitor sees their own currency; the request reaches us as the same band in euros.
  const label = (i: number) => (i < 0 ? c.budget.empty : priceText(BANDS[i].label, currency));
  const pct = band < 0 ? 0 : (at / (BANDS.length - 1)) * 100;
  const pickAt = (i: number) => onChange(BANDS[i].value);
  // A first touch on the handle where it already rests changes nothing, so
  // no change event fires; this picks that band instead.
  const touch = () => {
    if (band < 0) pickAt(at);
  };

  return (
    <div data-field="budget">
      <p
        aria-hidden
        className={cn(
          "font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-none tracking-tight tabular-nums",
          band < 0 && "text-light-muted",
        )}
      >
        {label(band)}
      </p>
      <input
        type="range"
        min={0}
        max={BANDS.length - 1}
        step={1}
        value={at}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-valuetext={label(band)}
        onChange={(event) => pickAt(Number(event.target.value))}
        onPointerDown={touch}
        onKeyDown={touch}
        // The site's slider, as on the cost calculator (globals.css
        // .cost-range): `--fill` is how far the track is filled.
        className={cn("cost-range mt-8 transition-opacity", value === "unsure" && "opacity-40")}
        style={{ "--fill": `${pct}%` } as CSSProperties}
      />
      <div aria-hidden className="mt-4 flex justify-between text-body text-light-muted">
        <span>{label(0)}</span>
        <span>{label(BANDS.length - 1)}</span>
      </div>
      <span aria-hidden className="mt-8 mb-6 block w-full border-t border-light-border" />
      <Pill
        type="checkbox"
        name="budgetUnsure"
        option={BUDGET_UNSURE}
        checked={value === "unsure"}
        onChange={() => onChange(value === "unsure" ? "" : "unsure")}
      />
    </div>
  );
}

/**
 * An option pill: icon and label, a hairline at rest, Midnight Ink with white
 * text once chosen, plus a tick so the choice never rests on colour alone.
 * The tick's room is kept while unchosen, so choosing never changes a pill's
 * width. The real checkbox or radio is inside, visually hidden; the focus
 * ring is drawn on the whole pill.
 */
function Pill({
  type,
  name,
  option,
  checked,
  onChange,
  invalid,
  describedBy,
}: {
  type: "checkbox" | "radio";
  name: string;
  option: ChoiceOption;
  checked: boolean;
  onChange: () => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <label className={pillCls}>
      <input
        type={type}
        name={name}
        value={option.value}
        checked={checked}
        onChange={onChange}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        className="peer sr-only"
      />
      {option.icon ? <Icon name={option.icon} /> : null}
      <span className="mr-auto">{option.label}</span>
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-has-checked:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 13l4 4 10-10" />
      </svg>
    </label>
  );
}

// relative: the visually hidden input is placed against the pill, so it
// can't sit outside the scrolling column and stretch the page.
const pillCls = cn(
  "group relative inline-flex min-h-12 w-full cursor-pointer select-none items-center gap-3 rounded-full border px-5 py-3 text-body font-medium leading-snug transition-colors sm:w-auto",
  "border-light-border bg-light-bg text-light-text not-has-checked:hover:bg-light-surface",
  "has-checked:border-accent has-checked:bg-accent has-checked:text-accent-ink",
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)",
);

/** A typed answer with its own label: one line, or a textarea when given `rows`. */
function Text({
  field,
  q,
  value,
  onType,
  error,
  rows,
  inputType = "text",
  inputMode,
  autoComplete,
  required,
  min,
}: {
  field: Field;
  q: TextQuestion;
  value: string;
  onType: (value: string) => void;
  error?: string;
  rows?: number;
  inputType?: "text" | "email" | "tel" | "date";
  inputMode?: "url" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  min?: string;
}) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  const shared = {
    id,
    name: field,
    value,
    required,
    maxLength: q.maxLength,
    placeholder: q.placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": errorId,
  };

  return (
    <div data-field={field} className="min-w-0">
      <label htmlFor={id} className="block text-body font-medium text-light-text">
        {q.label}
      </label>
      {rows ? (
        <textarea
          {...shared}
          rows={rows}
          onChange={(event) => onType(event.target.value)}
          className={cn(inputCls, "resize-none")}
        />
      ) : (
        <input
          {...shared}
          type={inputType}
          inputMode={inputMode}
          autoComplete={autoComplete}
          min={min}
          // Addresses and emails are typed lower case and unspellchecked.
          autoCapitalize={inputMode === "url" || inputMode === "email" ? "none" : undefined}
          spellCheck={inputMode === "url" || inputMode === "email" ? false : undefined}
          onChange={(event) => onType(event.target.value)}
          className={cn(
            inputCls,
            // iOS draws an empty date field with no height of its own.
            inputType === "date" && "min-h-[50px] appearance-none",
          )}
        />
      )}
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}

function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-3 flex items-start gap-2 text-body text-negative-ink">
      <AlertIcon />
      <span>{children}</span>
    </p>
  );
}

function AlertIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-[3px] h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* lucide:circle-alert */}
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  );
}

/** The site's button arrow: the resting glyph slides out as a second slides in. */
function Arrow() {
  return (
    <span className="arrow-glyph relative overflow-hidden" aria-hidden>
      <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[170%]">
        &rarr;
      </span>
      <span className="absolute inset-y-0 left-0 inline-block -translate-x-[170%] transition-transform duration-300 ease-out group-hover:translate-x-0">
        &rarr;
      </span>
    </span>
  );
}

/** The pills' icons, keyed off the content's `icon` names. Lucide, drawn in the text colour. */
function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name] ?? ICONS.help}
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  // lucide:globe
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  // lucide:refresh-cw
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ),
  // lucide:shopping-bag
  bag: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  // lucide:target
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  // lucide:arrow-right-left
  transfer: (
    <>
      <path d="m16 3 4 4-4 4" />
      <path d="M20 7H4" />
      <path d="m8 21-4-4 4-4" />
      <path d="M4 17h16" />
    </>
  ),
  // lucide:search
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  // lucide:circle-help
  help: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </>
  ),
  // lucide:file
  file: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </>
  ),
  // lucide:files
  files: (
    <>
      <path d="M20 7h-3a2 2 0 0 1-2-2V2" />
      <path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" />
      <path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" />
    </>
  ),
  // lucide:layers
  layers: (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </>
  ),
  // lucide:zap
  zap: (
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  ),
  // lucide:calendar
  calendar: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  // lucide:calendar-range
  range: (
    <>
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4" />
      <path d="M3 10h18" />
      <path d="M8 2v4" />
      <path d="M17 14h-6" />
      <path d="M13 18H7" />
      <path d="M7 14h.01" />
      <path d="M17 18h.01" />
    </>
  ),
  // lucide:hourglass
  hourglass: (
    <>
      <path d="M5 22h14" />
      <path d="M5 2h14" />
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </>
  ),
  // lucide:flag
  flag: (
    <>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <path d="M4 22v-7" />
    </>
  ),
};
