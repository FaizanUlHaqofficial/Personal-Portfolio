"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Send, X } from "lucide-react";
import { MagneticButton } from "./PortfolioMotion";

type Message = {
  sender: "assistant" | "visitor";
  text: string;
  link?: { href: string; label: string };
};

const QUICK_PROMPTS = ["Skills", "Education", "Experience", "Projects", "Contact"];

function getReply(query: string): Omit<Message, "sender"> {
  if (/contact|hir(e|ing)|availab|e-?mail|whatsapp|reach|quote|price/i.test(query)) {
    return {
      text: "Faizan is open to developer roles and freelance projects. Use the contact form to send a message to faiziinfo.05@gmail.com.",
      link: { href: "#contact", label: "Go to Contact" },
    };
  }
  if (/education|school|college|university|degree|cyber\s*security|stud(?:y|ies|ied)|tech hub|databases?|202[0346]/i.test(query)) {
    return {
      text: "Faizan is pursuing a Bachelors in Cyber Security at the University of Agriculture. He attended Govt. City Muslim Higher Secondary School (2020–2022) and Govt. Municipal Graduate College Faisalabad (2022–2024). He also studies backend development and databases at Tech Hub Institute.",
      link: { href: "#education", label: "See education" },
    };
  }
  if (/experien|intern|training|saylani|smit|cisco|self[- ]taught|where did .*work|2021|2022/i.test(query)) {
    return {
      text: "Faizan is a self-taught MERN Stack Developer. He trained at Saylani Mass IT Training (SMIT) for six months, took a Cisco web development course, and spent three months interning at Codev Software House.",
      link: { href: "#experience", label: "See experience and training" },
    };
  }
  if (/nexvora|tools/i.test(query)) {
    return {
      text: "Faizan built Nexvora Workbench, a suite of 12 privacy-first, client-side AI and media tools that run entirely in your browser.",
      link: { href: "#nexvora-workbench", label: "See Nexvora Workbench" },
    };
  }
  if (/project|portfolio|e-?commerce|case stud|demo|built/i.test(query)) {
    return {
      text: "Faizan’s projects include Nexvora Workbench, a suite of 12 privacy-first browser tools, and ApexStore, a MERN eCommerce app with checkout and an admin dashboard.",
      link: { href: "#projects", label: "See featured projects" },
    };
  }
  if (/stack|skills?|tech|javascript|react|next\.js|mern|mongodb|node\.js|html|css/i.test(query)) {
    return {
      text: "Faizan’s core skills are HTML5, CSS3, JavaScript, React, and the MERN stack (MongoDB, Express, React, and Node.js).",
    };
  }
  if (/\b(?:cv|r[eé]sum[eé]|background|bio|work)\b|about faizan|who is faizan/i.test(query)) {
    return {
      text: "Faizan Ul Haq is a self-taught MERN Stack Developer with internship experience. The About section lists his education and training, and the hero includes a Download CV button.",
      link: { href: "#about", label: "Read about Faizan" },
    };
  }
  return { text: "I can answer questions about Faizan’s skills, education, experience, projects, or contact details." };
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "assistant",
      text: "Hi! Ask me about Faizan’s CV, projects, or how to get in touch.",
    },
  ]);
  const reducedMotion = useReducedMotion();
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const log = transcript.current;
    if (open && log) log.scrollTop = log.scrollHeight;
  }, [messages, open]);

  function closeAssistant() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  function ask(question: string) {
    const text = question.trim();
    if (!text) return;
    setMessages((previous) => [
      ...previous,
      { sender: "visitor", text },
      { sender: "assistant", ...getReply(text) },
    ]);
    setInput("");
  }

  return (
    <aside
      aria-label="Portfolio assistant"
      className="assistant-widget fixed z-50 flex flex-col items-end gap-2"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") closeAssistant();
      }}
    >
      <div id="portfolio-assistant" hidden={!open}>
        {open && (
          <motion.section
            aria-labelledby="assistant-title"
            initial={reducedMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16 }}
            className="assistant-panel flex flex-col overflow-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-3 py-2.5">
              <h2 id="assistant-title" className="flex items-center gap-2 text-sm font-semibold">
                <Bot aria-hidden="true" size={19} className="text-[var(--accent-primary)]" /> Portfolio Assistant
              </h2>
              <MagneticButton ref={closeButton} type="button" onClick={closeAssistant} aria-label="Close assistant" className="icon-button">
                <X aria-hidden="true" size={16} />
              </MagneticButton>
            </header>

            <div
              ref={transcript}
              role="log"
              aria-label="Assistant responses"
              aria-relevant="additions"
              tabIndex={0}
              className="assistant-transcript h-44 min-h-20 overflow-y-auto space-y-2.5 p-3.5 focus-visible:outline-offset-[-3px]"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`w-fit max-w-[88%] rounded-xl px-3 py-2 text-sm leading-relaxed wrap-anywhere ${
                    message.sender === "visitor"
                      ? "ml-auto bg-[var(--accent-fill)] text-[var(--accent-ink)]"
                      : "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                  }`}
                >
                  <span className="sr-only">{message.sender === "visitor" ? "You: " : "Assistant: "}</span>
                  {message.text}
                  {message.link && (
                    <a
                      href={message.link.href}
                      onClick={() => setOpen(false)}
                      className="mt-1 inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] underline underline-offset-2"
                    >
                      {message.link.label} <ArrowRight aria-hidden="true" size={13} />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="flex shrink-0 flex-wrap gap-1.5 px-3.5 py-2">
              {QUICK_PROMPTS.map((question) => (
                <MagneticButton
                  key={question}
                  type="button"
                  onClick={() => ask(question)}
                  className="min-h-8 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 text-xs font-medium text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
                >
                  {question}
                </MagneticButton>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
              className="flex shrink-0 items-center gap-2 border-t border-[var(--border-subtle)] p-3"
            >
              <input
                type="text"
                maxLength={240}
                aria-label="Ask the portfolio assistant"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question"
                className="contact-field min-w-0 placeholder:text-[var(--text-muted)]"
              />
              <MagneticButton type="submit" aria-label="Ask question" className="icon-button">
                <Send aria-hidden="true" size={16} />
              </MagneticButton>
            </form>
          </motion.section>
        )}
      </div>
      <MagneticButton
        ref={launcher}
        type="button"
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        aria-controls="portfolio-assistant"
        onClick={() => (open ? closeAssistant() : setOpen(true))}
        className="cta cta-primary w-11 gap-2 px-0 shadow-lg min-[96rem]:w-auto min-[96rem]:px-3.5"
      >
        <Bot aria-hidden="true" size={19} />
        <span className="hidden min-[96rem]:inline">Ask about Faizan</span>
      </MagneticButton>
    </aside>
  );
}
