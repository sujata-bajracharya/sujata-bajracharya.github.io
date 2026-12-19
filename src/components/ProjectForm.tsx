"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { site } from "@/content/site";
import { lockScroll } from "@/lib/scrollLock";

const SERVICES = ["Product design", "UI/UX design", "Website", "Design system", "Brand & visual identity", "Prototype / MVP"];
const TIMELINES = ["As soon as possible", "1–3 months", "3+ months", "Flexible"];
const BUDGETS = ["Under $2k", "$2k–5k", "$5k–10k", "$10k+", "Not sure yet"];

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useProjectForm = () => useContext(Ctx);

export function ProjectFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>{isOpen && <ProjectDialog onClose={() => setOpen(false)} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

type Status = "idle" | "sending" | "sent-email" | "sent" | "error";

function ProjectDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<Element | null>(null);
  const titleId = useId();
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    returnFocus.current = document.activeElement;
    firstFieldRef.current?.focus();
    const unlock = lockScroll();
    return () => {
      unlock();
      (returnFocus.current as HTMLElement | null)?.focus?.();
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input, textarea, select",
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();

    const facts = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
      services.length > 0 ? `Looking for: ${services.join(", ")}` : "",
      timeline ? `Timeline: ${timeline}` : "",
      budget ? `Budget: ${budget}` : "",
    ].filter(Boolean);
    const summary = `${facts.join("\n")}\n\n${details}`;

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, company, services, timeline, budget, details, _replyto: email }),
        });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `New project enquiry — ${name}${company ? ` (${company})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
    setStatus("sent-email");
  };

  const done = status === "sent" || status === "sent-email";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <motion.div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        className="relative max-h-[92dvh] w-full max-w-[38rem] overflow-y-auto rounded-t-xl bg-paper text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.38)] ring-1 ring-ink/10 sm:rounded-xl"
        initial={{ y: 16, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 10, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-6 pb-5 pt-6 sm:px-8">
          <div>
            <p className="meta">New enquiry</p>
            <h2 id={titleId} className="mt-2 font-serif text-[2rem] leading-[1] tracking-[-0.03em]">
              Start a project
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {done ? (
          <div className="px-6 py-10 sm:px-8">
            <p className="font-serif text-[1.5rem] leading-[1.15] tracking-[-0.02em]">
              {status === "sent" ? "Thank you — your message is on its way." : "Your email app should now be open."}
            </p>
            <p className="mt-3 max-w-[44ch] text-small text-muted">
              {status === "sent" ? (
                "I’ll get back to you within two working days."
              ) : (
                <>
                  Your enquiry is ready to send. If nothing opened, write to{" "}
                  <a href={`mailto:${site.email}`} className="ulink text-ink">
                    {site.email}
                  </a>
                  .
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 inline-flex h-9 items-center rounded-full bg-ink px-4 text-small text-paper transition-transform hover:-translate-y-px"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6 px-6 py-6 sm:px-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" required>
                <input ref={firstFieldRef} name="name" required autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Email" required>
                <input name="email" type="email" required autoComplete="email" className={inputClass} />
              </Field>
            </div>
            <Field label="Company or team" hint="Optional">
              <input name="company" autoComplete="organization" className={inputClass} />
            </Field>

            <ChipGroup
              legend="What do you need help with?"
              hint="Choose any"
              options={SERVICES}
              isSelected={(o) => services.includes(o)}
              onToggle={(o) => setServices((v) => (v.includes(o) ? v.filter((x) => x !== o) : [...v, o]))}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <ChipGroup
                legend="Timeline"
                options={TIMELINES}
                isSelected={(o) => timeline === o}
                onToggle={(o) => setTimeline((v) => (v === o ? "" : o))}
              />
              <ChipGroup
                legend="Budget"
                options={BUDGETS}
                isSelected={(o) => budget === o}
                onToggle={(o) => setBudget((v) => (v === o ? "" : o))}
              />
            </div>

            <Field label="Project details" required>
              <textarea
                name="details"
                required
                rows={4}
                placeholder="What are you building, who is it for, and where would you like help?"
                className={`${inputClass} resize-y leading-relaxed`}
              />
            </Field>

            {status === "error" && (
              <p role="alert" className="text-small text-[#d7261e]">
                Something went wrong sending your message. Please try again, or email {site.email}.
              </p>
            )}

            <div className="flex flex-col-reverse items-start gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-micro text-muted">
                Prefer email?{" "}
                <a href={`mailto:${site.email}`} className="ulink text-ink">
                  {site.email}
                </a>
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-small text-paper transition-[transform,opacity] duration-300 hover:-translate-y-px disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
                <span aria-hidden>→</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

const inputClass =
  "w-full rounded-md border border-line bg-transparent px-3 py-2 text-body text-ink outline-none transition-colors placeholder:text-muted/70 hover:border-muted focus:border-ink";

function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-small">
        <span>
          {label}
          {required && <span className="text-muted"> *</span>}
        </span>
        {hint && <span className="text-micro text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function ChipGroup({
  legend,
  hint,
  options,
  isSelected,
  onToggle,
}: {
  legend: string;
  hint?: string;
  options: string[];
  isSelected: (o: string) => boolean;
  onToggle: (o: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 flex w-full items-baseline justify-between text-small">
        <span>{legend}</span>
        {hint && <span className="text-micro text-muted">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = isSelected(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={`h-8 rounded-full border px-3 text-small transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-muted hover:text-ink"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
