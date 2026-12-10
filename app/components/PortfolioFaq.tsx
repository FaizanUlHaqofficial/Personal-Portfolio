"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { CONTACT_EMAIL } from "./ContactForm";
import { FadeIn } from "./PortfolioMotion";

const QUESTIONS = [
  {
    id: "services",
    question: "What services do you offer?",
    answer: "I build full-stack websites, MERN stack applications, and privacy-first tools that process data on the client.",
  },
  {
    id: "availability",
    question: "Are you available for freelance or full-time roles?",
    answer: "Yes. I’m open to freelance projects and full-time developer roles.",
  },
  {
    id: "stack",
    question: "What is your main tech stack?",
    answer: "I work mainly with React, Next.js, Node.js, MongoDB, and Tailwind CSS.",
  },
  {
    id: "contact",
    question: "How can I contact you?",
    answer: (
      <>
        Email me at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-[var(--accent-primary)] underline underline-offset-3"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        or send a message through the{" "}
        <a href="#contact" className="font-medium text-[var(--accent-primary)] underline underline-offset-3">
          contact form
        </a>.
      </>
    ),
  },
];

export default function PortfolioFaq() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.24, ease: "easeInOut" as const };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="editorial-section relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-20"
    >
      <div className="grid items-start gap-7 md:grid-cols-12 md:gap-10">
        <FadeIn className="md:col-span-5">
          <h2 id="faq-title" className="editorial-heading max-w-[15ch]">
            Frequently Asked Questions
          </h2>
        </FadeIn>

        <FadeIn delay={0.08} className="min-w-0 md:col-span-7">
          <div className="bento-card divide-y divide-[var(--border-subtle)] overflow-hidden rounded-3xl">
            {QUESTIONS.map(({ id, question, answer }) => {
              const expanded = openId === id;
              const triggerId = `faq-${id}-trigger`;
              const answerId = `faq-${id}-answer`;

              return (
                <div key={id} className={expanded ? "bg-[var(--accent-soft)]" : undefined}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={answerId}
                      onClick={() => setOpenId((current) => current === id ? null : id)}
                      className="group flex min-h-16 w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm font-semibold hover:text-[var(--accent-primary)] focus-visible:outline-offset-[-4px] sm:px-6 sm:text-base"
                    >
                      {question}
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ rotate: expanded ? 45 : 0 }}
                        transition={transition}
                        className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-primary)] group-hover:border-[var(--border-accent)]"
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                  </h3>
                  <motion.div
                    id={answerId}
                    role="region"
                    aria-labelledby={triggerId}
                    inert={!expanded}
                    initial={false}
                    animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                    transition={transition}
                    className="overflow-hidden"
                  >
                    <p className="max-w-prose px-5 pt-1 pb-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6">
                      {answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
