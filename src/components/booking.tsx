"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { book } from "@/app/contact/actions";
import type { Result } from "@/app/contact/check";
import { choices } from "@/services";
import { site } from "@/site";
import s from "./booking.module.css";

const today = () => new Date().toLocaleDateString("en-CA");
const readable = (date: string) =>
  new Date(`${date}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** The same booking as a WhatsApp message, for when it could not be saved. */
function asMessage(form: HTMLFormElement) {
  const data = new FormData(form);
  const lines = [
    `Name: ${data.get("name")}`,
    `Need: ${data.getAll("needs").join(", ")}`,
    `By: ${data.get("date")}`,
    `${data.get("brief")}`,
    `${data.get("files")}`,
  ];
  return `${site.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
}

export function Booking({ children }: { children: ReactNode }) {
  const [slate, setSlate] = useState({ name: "", needs: [] as string[], date: "" });
  const [edited, setEdited] = useState<string[]>([]);
  const [result, send, pending] = useActionState(
    (last: Result, form: FormData) => book(last, form).catch((): Result => ({ failed: true })),
    {},
  );
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const { saved, preview, failed } = result;
  // An answer that has changed since it was checked is no longer marked wrong.
  const errors: NonNullable<Result["errors"]> = Object.fromEntries(
    Object.entries(result.errors ?? {}).filter(([name]) => !edited.includes(name)),
  );

  useEffect(() => {
    if (result.saved || result.preview) done.current?.focus();
    else if (result.errors) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [result]);

  function onInput(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    setSlate({
      name: String(data.get("name")),
      needs: data.getAll("needs").map(String),
      date: String(data.get("date")),
    });
    setEdited([...edited, (event.target as HTMLInputElement).name]);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Sent by hand, because React empties the fields after a form action, even when there are errors.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setEdited([]);
    startTransition(() => send(data));
  }

  const field = (name: keyof typeof errors) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof typeof errors) =>
    errors[name] && (
      <p id={`${name}-error`} className={s.error}>
        {errors[name]}
      </p>
    );

  return (
    <section id="book" className={s.book}>
      <div className={s.side}>
        {children}
        <div className={s.slate} data-shut={saved || preview} aria-hidden>
          <i className={s.stick} />
          <i className={s.stick} />
          <dl>
            <div>
              <dt>Client</dt>
              <dd>{slate.name || "Your name"}</dd>
            </div>
            <div>
              <dt>Scene</dt>
              <dd>{slate.needs.join(", ") || "What you need"}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{slate.date ? readable(slate.date) : "When you need it"}</dd>
            </div>
          </dl>
        </div>
      </div>

      {saved || preview ? (
        <div className={s.done}>
          <h2 ref={done} tabIndex={-1}>
            {preview ? "This is only a preview" : "We have your booking"}
          </h2>
          <p className="lede">
            {preview
              ? "You filled in the form correctly, but nothing was sent or saved. On the real website, we would now message you on WhatsApp."
              : "Thank you. We will message you on WhatsApp to confirm the price and the date. Forgot something? Just send it to us there."}
          </p>
        </div>
      ) : (
        <form ref={form} className={s.form} onInput={onInput} onSubmit={onSubmit} noValidate>
          <fieldset aria-describedby={errors.needs && "needs-error"}>
            <legend>What do you need?</legend>
            <div className={s.choices}>
              {choices.map((choice, i) => (
                <label key={choice}>
                  <input type="checkbox" name="needs" value={choice} aria-invalid={i === 0 && Boolean(errors.needs)} />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
            {error("needs")}
          </fieldset>

          <div>
            <label htmlFor="name">Your name</label>
            <input {...field("name")} autoComplete="name" maxLength={300} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="whatsapp">WhatsApp number</label>
            <input {...field("whatsapp")} type="tel" autoComplete="tel" maxLength={30} />
            {error("whatsapp")}
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input {...field("email")} type="email" autoComplete="email" maxLength={300} />
            {error("email")}
          </div>
          <div>
            <label htmlFor="channel">
              Your channel, page or website <small>Optional</small>
            </label>
            <input id="channel" name="channel" inputMode="url" maxLength={300} />
          </div>
          <div className={s.wide}>
            <label htmlFor="files">
              Link to your files <small>Optional</small>
            </label>
            <input id="files" name="files" inputMode="url" maxLength={1000} aria-describedby="files-help" />
            <p id="files-help">Google Drive, Dropbox or WeTransfer. Set sharing to “Anyone with the link”.</p>
          </div>
          <div className={s.wide}>
            <label htmlFor="brief">What should we make?</label>
            <textarea {...field("brief")} rows={4} maxLength={3000} aria-describedby={errors.brief ? "brief-error brief-help" : "brief-help"} />
            <p id="brief-help">For example: cut a 20-minute vlog down to 8, or a wedding card in Hindi with our photo.</p>
            {error("brief")}
          </div>
          <div>
            <label htmlFor="style">
              A video or design you like <small>Optional</small>
            </label>
            <input id="style" name="style" inputMode="url" maxLength={1000} aria-describedby="style-help" />
            <p id="style-help">Paste a link so we can see the style.</p>
          </div>
          <div>
            <label htmlFor="date">When do you need it?</label>
            <input {...field("date")} type="date" onFocus={(event) => (event.target.min = today())} />
            {error("date")}
          </div>
          {/* A trap for spam bots. People never see it. */}
          <input name="company" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

          <div className={s.wide}>
            {failed && (
              <p className={s.error} role="alert">
                We could not save your booking.{" "}
                <a
                  href={site.whatsapp}
                  onClick={(event) => {
                    if (form.current) event.currentTarget.href = asMessage(form.current);
                  }}
                >
                  Send it to us on WhatsApp instead
                </a>
                .
              </p>
            )}
            <button type="submit" className="btn" disabled={pending}>
              <span>{pending ? "Sending" : "Send booking"}</span>
              <i aria-hidden />
            </button>
            <p>You do not pay anything now. We confirm the price first.</p>
          </div>
        </form>
      )}
    </section>
  );
}
