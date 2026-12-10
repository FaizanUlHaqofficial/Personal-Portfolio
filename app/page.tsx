"use client";

import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  GraduationCap,
  Sun,
  Moon,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ContactForm, { ContactLinks } from "./components/ContactForm";
import { FadeIn, HeroTypewriter, MagneticButton, MagneticLink, PortfolioCursor, PortraitMotion } from "./components/PortfolioMotion";
import PortfolioAssistant from "./components/PortfolioAssistant";
import PortfolioFaq from "./components/PortfolioFaq";
import ProjectGrid from "./components/ProjectGrid";

const TECH_STACK = [
  "JavaScript",
  "Next.js",
  "React 19",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
];

const CV_SKILLS = ["HTML5", "CSS3", "JavaScript", "React", "MERN Stack"];

interface Article {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
}

const ARTICLES: Article[] = [
  {
    id: "nexvora-12-tools",
    tag: "Project Notes",
    readTime: "4 min read",
    title: "Building Privacy-First Tools in Nexvora Workbench",
    excerpt:
      "How I built 12 browser tools that people can use without an account or file uploads.",
    body: [
      "I built Nexvora Workbench around common tasks like extracting text from images, merging PDFs, and calculating cash-on-delivery profit.",
      "Processing files in the browser keeps them on the user's device. That lets people open a tool, complete a task, and download the result in a single session.",
    ],
  },
  {
    id: "nextjs-conversion",
    tag: "UI / UX",
    readTime: "3 min read",
    title: "Designing High-Converting Business Apps in 2026",
    excerpt:
      "Why disciplined color contrast, clear hierarchy, and sub-second JavaScript interactions outperform flashy animations.",
    body: [
      "International clients evaluate credibility within seconds. Replacing heavy decorative effects with purposeful micro-interactions, crisp typography, and clear value propositions directly improves conversion.",
      "I start each layout by identifying what the visitor needs to understand and what they came to do.",
    ],
  },
  {
    id: "self-taught-journey",
    tag: "Learning Notes",
    readTime: "3 min read",
    title: "From Self-Study to Full Stack Development",
    excerpt:
      "Starting online in 2021, training at Saylani for six months, and building full-stack MERN products for clients.",
    body: [
      "I started learning web development online in 2021 out of pure curiosity. I trained for six months at Saylani Mass IT Training and later interned at Codev Software House.",
      "Building Nexvora Workbench and ApexStore gave me two ways to apply what I learned: browser-side tools for private workflows and a MERN application with a storefront and admin dashboard.",
    ],
  },
];

function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const current = root.dataset.theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("dev-raw-theme", next);
    } catch {
      // The current page still responds when browser storage is unavailable.
    }
  }

  return (
    <MagneticButton type="button" onClick={toggleTheme} data-theme-toggle className="icon-button theme-toggle">
      <span className="switch-to-light">
        <Sun aria-hidden="true" size={17} />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="switch-to-dark">
        <Moon aria-hidden="true" size={17} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </MagneticButton>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [articleDialog, setArticleDialog] = useState<HTMLDialogElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeArticle && articleDialog && !articleDialog.open) {
      articleDialog.showModal();
    }
  }, [activeArticle, articleDialog]);

  return (
    <div className="relative min-h-screen">
      <div aria-hidden="true" className="ambient-grid fixed inset-0 pointer-events-none" />
      <PortfolioCursor modal={activeArticle ? articleDialog : null} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] cta cta-primary">
        Skip to content
      </a>

      {/* NAVBAR */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 top-0 bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border-subtle)] z-40"
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            setMobileMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="portfolio-nav max-w-6xl mx-auto px-6 py-3 flex justify-between items-center gap-4">
          <a
            href="#"
            className="wordmark nav-wordmark text-xl text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
          >
            Faizan Ul Haq
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#about" className="hover:text-[var(--accent-primary)]">About</a>
            <a href="#projects" className="hover:text-[var(--accent-primary)]">Work</a>
            <a href="#writing" className="hover:text-[var(--accent-primary)]">Writing</a>
          </div>

          <div className="flex items-center gap-3 md:justify-self-end">
            <ThemeToggle />
            <MagneticLink href="#contact" className="cta cta-primary max-md:hidden">
              Let&apos;s Talk <ArrowRight aria-hidden="true" size={16} />
            </MagneticLink>
            <MagneticButton
              ref={menuButton}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className="icon-button md:hidden"
            >
              {mobileMenuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            </MagneticButton>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!mobileMenuOpen}
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-3 text-sm font-medium"
        >
          {[
            { href: "#about", label: "About" },
            { href: "#projects", label: "Work" },
            { href: "#writing", label: "Writing" },
            { href: "#contact", label: "Let’s Talk" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* HERO SECTION */}
        <section aria-labelledby="hero-title" className="pt-24 md:pt-37 pb-14 md:pb-23 px-6 max-w-6xl mx-auto grid md:grid-cols-12 items-center gap-4 md:gap-12">
          <FadeIn onLoad className="md:col-span-7 flex flex-col gap-4 sm:gap-5 text-center md:text-left order-2 md:order-1">
            <div className="editorial-label inline-flex self-center md:self-start items-center gap-2">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
              Open to developer roles &amp; freelance work
            </div>

            <div className="space-y-3">
              <h1 id="hero-title" className="hero-title">
                Faizan Ul Haq
              </h1>
              <HeroTypewriter />
            </div>

            <p className="hero-copy text-base sm:text-lg text-[var(--text-secondary)] mx-auto md:mx-0 leading-relaxed">
              Hi, I&apos;m Faizan Ul Haq. I am a self-taught Full Stack Developer passionate about building high-performance, privacy-first web applications. I turn complex problems into seamless digital experiences.
            </p>

            {/* Tech Stack Strip */}
            <ul aria-label="Technology stack" className="hero-skills order-last flex flex-wrap gap-x-3 gap-y-2 justify-center md:justify-start">
              {TECH_STACK.map((tech) => (
                <li
                  key={tech}
                  className="text-xs font-mono text-[var(--text-secondary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 justify-center md:justify-start">
              <MagneticLink
                href="#projects"
                className="cta cta-primary hero-cta"
              >
                View My Work <ArrowRight aria-hidden="true" size={17} />
              </MagneticLink>
              <MagneticLink href="#contact" className="cta cta-secondary hero-cta">
                Let&apos;s Talk <ArrowRight aria-hidden="true" size={16} />
              </MagneticLink>
              <MagneticLink
                href="/Faizan_CV.pdf"
                download
                className="cta cta-cv"
              >
                Download CV <Download aria-hidden="true" size={17} />
              </MagneticLink>
            </div>
          </FadeIn>

          <figure className="md:col-span-5 flex flex-col items-center md:justify-self-end order-1 md:order-2 w-full max-w-85 justify-self-center">
            <PortraitMotion>
              <Image
                src="/faizan.webp"
                alt="Faizan Ul Haq standing beside a tree"
                fill
                sizes="(min-width: 768px) clamp(224px, 25vw, 280px), clamp(180px, 50vw, 216px)"
                loading="eager"
                fetchPriority="high"
              />
            </PortraitMotion>
            <figcaption className="portrait-caption text-center text-xs text-[var(--text-muted)]">
              <span className="block font-semibold text-[var(--text-primary)]">Faizan Ul Haq</span>
              <span>Full Stack Developer</span>
            </figcaption>
          </figure>
        </section>

        {/* ABOUT & EXPERIENCE BENTO */}
        <section id="about" className="editorial-section py-16 sm:py-20 px-6 max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-12 gap-6">
            <FadeIn className="md:col-span-7 bento-card p-6 sm:p-8 lg:p-9 rounded-3xl flex flex-col justify-between">
              <div>
                <span className="editorial-label">
                  Background
                </span>
                <h2 className="editorial-heading mt-2 mb-3">
                  The Journey
                </h2>
                <p className="about-role mb-5 text-base font-semibold">Full Stack Developer</p>
                <div className="about-copy space-y-4 text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                  <p>
                    My journey started with self-learning and completing certifications (like Cisco), leading me to master the MERN stack. I focus on building tools that respect user privacy and deliver exceptional UX.
                  </p>
                  <p>
                    I&apos;m currently pursuing a Bachelors in Cyber Security at the University of Agriculture, where I&apos;m learning to apply security principles to the MERN applications I build.
                  </p>
                  <p>
                    During my internship at Codev Software House, I built responsive interfaces and debugged client applications.
                  </p>
                </div>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
                  <h3 id="education" className="editorial-label mb-3">Education</h3>
                  <ul className="education-list divide-y divide-[var(--border-subtle)] text-sm">
                    <li>
                      <div className="flex min-w-0 items-start gap-2.5">
                        <GraduationCap aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                        <div>
                          <span className="block font-semibold">Bachelors in Cyber Security</span>
                          <span className="block text-[var(--text-secondary)]">University of Agriculture</span>
                        </div>
                      </div>
                      <span className="education-date">Present</span>
                    </li>
                    <li>
                      <span>Govt. Municipal Graduate College Faisalabad</span>
                      <span className="education-date">2022–2024</span>
                    </li>
                    <li>
                      <span>Govt. City Muslim Higher Secondary School</span>
                      <span className="education-date">2020–2022</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-5">
                  <h3 className="editorial-label mb-3">Core skills</h3>
                  <ul className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                    {CV_SKILLS.map((skill) => (
                      <li key={skill} className="rounded-full border border-[var(--border-subtle)] px-3 py-1">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-5 mt-5 border-t border-[var(--border-subtle)]">
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">2021</p>
                  <p className="text-xs text-[var(--text-muted)]">Started Coding Online</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
                  <p className="text-xs text-[var(--text-muted)]">Live Web Tools</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--accent-primary)]">MERN</p>
                  <p className="text-xs text-[var(--text-muted)]">Full-stack focus</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.15}
              className="md:col-span-5 bento-card p-6 sm:p-8 lg:p-9 rounded-3xl"
            >
              <span className="editorial-label">
                Track Record
              </span>
              <h2 id="experience" className="editorial-heading mt-2 mb-6">
                Experience &amp; Training
              </h2>
              <ol className="career-timeline space-y-6">
                <li>
                  <h3 className="text-base font-semibold">Advanced Web Development</h3>
                  <p className="career-meta">Tech Hub Institute · 2026–present</p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Currently studying backend development and databases.
                  </p>
                </li>

                <li>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Independent Full Stack Development
                  </h3>
                  <p className="career-meta">
                    Personal projects
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Built Nexvora Workbench for private browser workflows and ApexStore as a full-stack MERN storefront.
                  </p>
                </li>

                <li>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Web Development Intern
                  </h3>
                  <p className="career-meta">
                    Codev Software House · 3 months
                  </p>
                  <ul className="text-sm text-[var(--text-secondary)] space-y-1.5">
                    <li className="flex gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        size={15}
                        className="text-[var(--accent-primary)] shrink-0 mt-0.5"
                      />
                      Built responsive UI components with cross-browser compatibility.
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        size={15}
                        className="text-[var(--accent-primary)] shrink-0 mt-0.5"
                      />
                      Debugged and optimized production client applications.
                    </li>
                  </ul>
                </li>

                <li>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Web Development Trainee
                  </h3>
                  <p className="career-meta">
                    Saylani Mass IT Training (SMIT) · 6 months
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Trained in JavaScript and the MERN stack.
                  </p>
                </li>
              </ol>
            </FadeIn>
          </div>
        </section>

        {/* FEATURED WORK */}
        <section id="projects" className="editorial-section py-16 sm:py-20 px-6 max-w-6xl mx-auto relative z-10">
          <FadeIn className="mb-8">
            <h2 className="editorial-heading">
              Selected Projects
            </h2>
          </FadeIn>

          <ProjectGrid />
          <FadeIn className="mt-8 flex justify-center sm:justify-start">
            <MagneticLink href="#contact" className="cta cta-secondary">
              Start a Conversation <ArrowRight aria-hidden="true" size={16} />
            </MagneticLink>
          </FadeIn>
        </section>

        {/* WRITING / INSIGHTS SECTION */}
        <section id="writing" className="editorial-section py-16 sm:py-20 px-6 max-w-6xl mx-auto relative z-10">
          <FadeIn className="mb-10">
            <span className="editorial-label">
              Writing &amp; Notes
            </span>
            <h2 className="editorial-heading mt-2">
              Development Notes
            </h2>
            <p className="text-[var(--text-secondary)] mt-2 text-sm sm:text-base">
              Notes on building JavaScript apps, designing usable interfaces, and learning full stack development.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {ARTICLES.map((article, idx) => (
              <FadeIn key={article.id} delay={idx * 0.08}>
                <MagneticButton
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setActiveArticle(article)}
                  className="w-full h-full text-left bento-card p-6 rounded-3xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] mb-4">
                      <span className="text-[var(--accent-primary)]">{article.tag}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition mb-2.5">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                    <BookOpen aria-hidden="true" size={14} /> Read Note
                  </div>
                </MagneticButton>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ARTICLE MODAL */}
        <dialog
          ref={setArticleDialog}
          aria-labelledby="article-title"
          onClose={() => setActiveArticle(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="article-dialog fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg max-h-[min(85dvh,38rem)] overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-2xl"
        >
          {activeArticle && (
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-[var(--accent-primary)]">
                  {activeArticle.tag} • {activeArticle.readTime}
                </span>
                <MagneticButton
                  type="button"
                  autoFocus
                  aria-label="Close article"
                  onClick={() => articleDialog?.close()}
                  className="icon-button"
                >
                  <X aria-hidden="true" size={18} />
                </MagneticButton>
              </div>
              <h2 id="article-title" className="text-2xl font-bold mb-4">
                {activeArticle.title}
              </h2>
              <div className="space-y-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          )}
        </dialog>

        {/* CONTACT */}
        <section id="contact" tabIndex={-1} className="editorial-section py-16 md:py-24 px-6 max-w-4xl mx-auto text-center relative">
          <FadeIn>
            <h2 className="editorial-heading mb-4">
              Let&apos;s talk about your project
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto text-sm sm:text-base">
              Tell me what you&apos;re building, from a responsive website to a custom MERN application.
            </p>
            <ContactForm />
          </FadeIn>
        </section>

        <PortfolioFaq />
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 pt-8 pb-20 sm:pb-12 text-center text-xs sm:text-sm text-[var(--text-muted)]">
        <FadeIn>
          <p className="footer-credit">Designed &amp; Built by Faizan Ul Haq <span>© 2026</span></p>
          <div className="mt-4"><ContactLinks allowCopy /></div>
        </FadeIn>
      </footer>
      <PortfolioAssistant />
    </div>
  );
}
