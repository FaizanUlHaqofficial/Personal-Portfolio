"use client";

import { Check, Copy, LoaderCircle, Mail, MessageCircle, Send } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { MagneticButton } from "./PortfolioMotion";

export const CONTACT_EMAIL = "faiziinfo.05@gmail.com";
const GMAIL_LINK_URL = "mailto:code005dev@gmail.com";
const WHATSAPP_URL = "https://wa.me/923085558270";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms routes messages to the inbox registered to this key.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || "";
const EMAIL_SUBJECT = "New message from Faizan Ul Haq’s portfolio";

type SubmissionStatus =
  | { state: "idle" | "sending" }
  | { state: "success" | "error"; message: string };

export function ContactLinks({ allowCopy = false }: { allowCopy?: boolean }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = copyStatus === "copied";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <a href={GMAIL_LINK_URL} aria-label="Email Faizan" title="Email Faizan" className="icon-button">
          <Mail aria-hidden="true" size={18} />
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Faizan on WhatsApp (opens in a new tab)"
          title="WhatsApp"
          className="icon-button"
        >
          <MessageCircle aria-hidden="true" size={18} />
        </a>
        {allowCopy && (
          <MagneticButton
            onClick={copyEmail}
            type="button"
            aria-label="Copy email address"
            title={copied ? "Copied!" : "Copy email address"}
            className={`icon-button ${copied ? "border-[var(--border-accent)] bg-[var(--accent-soft)]" : ""}`}
          >
            {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          </MagneticButton>
        )}
      </div>
      {allowCopy && (
        <p role="status" className="min-h-5 text-xs text-[var(--text-secondary)]">
          {copied && <span className="font-semibold text-[var(--accent-primary)]">Copied!</span>}
          {copyStatus === "failed" && <>Copy is unavailable. Select and copy {CONTACT_EMAIL}.</>}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionStatus>({ state: "idle" });
  const inFlight = useRef(false);
  const sending = status.state === "sending";

  async function sendMessage(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const name = form.elements.namedItem("name") as HTMLInputElement;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;

    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter a message.");
    if (!form.reportValidity()) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus({ state: "error", message: "The contact form is temporarily unavailable." });
      return;
    }

    const body = JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: EMAIL_SUBJECT,
      name: name.value.trim(),
      email: email.value.trim(),
      message: message.value.trim(),
      botcheck: new FormData(form).has("botcheck"),
    });

    inFlight.current = true;
    setStatus({ state: "sending" });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();

      if (!response.ok || result?.success !== true) {
        setStatus({ state: "error", message: "Couldn’t send your message. Please try again." });
        return;
      }

      form.reset();
      setStatus({ state: "success", message: "Message sent successfully!" });
    } catch {
      setStatus({ state: "error", message: "Couldn’t send your message. Please try again." });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form
      method="post"
      onSubmit={sendMessage}
      className="bento-card mx-auto max-w-2xl rounded-3xl px-8 py-6 text-left sm:py-8"
    >
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <fieldset disabled={sending} className="grid min-w-0 gap-5 sm:grid-cols-2">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Name
          <input name="name" autoComplete="name" required maxLength={100} className="contact-field" onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} className="contact-field" />
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium sm:col-span-2">
          Message
          <textarea name="message" rows={5} required maxLength={1500} className="contact-field resize-y" onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
      </fieldset>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <MagneticButton type="submit" disabled={sending} className="cta cta-primary disabled:cursor-wait disabled:opacity-70">
          {sending ? (
            <>Sending… <LoaderCircle aria-hidden="true" size={16} className="motion-safe:animate-spin" /></>
          ) : (
            <>Send <Send aria-hidden="true" size={16} /></>
          )}
        </MagneticButton>
        <p role="status" className="text-sm text-[var(--text-primary)]">
          {"message" in status ? status.message : ""}
        </p>
      </div>
    </form>
  );
}
