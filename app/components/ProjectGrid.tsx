"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, PanelsTopLeft, Sun, type LucideIcon } from "lucide-react";
import { useState } from "react";
import ApexStoreProjectCard from "./ApexStoreProjectCard";
import { FadeIn, MagneticButton } from "./PortfolioMotion";
import ProjectActions, { type ProjectLinks } from "./ProjectActions";

type ProjectImage = {
  src: string;
  alt: string;
};

type Project = ProjectLinks & {
  id: string;
  description: string;
  stack: string[];
  featured?: boolean;
  category?: string;
  features?: string[];
  previews?: ProjectImage[];
  placeholder?: LucideIcon;
};

const NEXVORA: Project = {
  id: "nexvora-workbench",
  title: "Nexvora Workbench",
  description: "A suite of 12 privacy-first, client-side AI and media tools running 100% in the browser.",
  stack: ["Next.js", "WebAssembly", "Vercel"],
  liveUrl: "https://nexvora-workbench.vercel.app",
  githubUrl: "https://github.com/FaizanUlHaqofficial/Nexvora-Tools.git",
  featured: true,
  previews: [
    {
      src: "/nexvora-share.jpg",
      alt: "Nexvora Workbench banner with a purple loop and the headline 12 private tools in your browser",
    },
  ],
};

const APEXSTORE: ProjectLinks = {
  title: "ApexStore - Premium MERN eCommerce",
  liveUrl: "https://e-commerce-app-vbrv.vercel.app",
  githubUrl: "https://github.com/FaizanUlHaqofficial/E-commerce-App",
};

const SHAMS_SOLAR: Project = {
  id: "shams-solar",
  title: "Shams Solar (Enterprise Solar Solutions)",
  category: "Full-Stack Web App / E-commerce & Lead Generation",
  description:
    "A premium, production-ready solar energy platform for Faisalabad, featuring a dynamic ROI calculator, multi-step quote wizard, and a secure admin dashboard for lead management.",
  stack: [
    "Next.js 16 (App Router)",
    "TypeScript",
    "Tailwind CSS",
    "Prisma ORM",
    "PostgreSQL (Neon)",
    "Auth.js (NextAuth)",
    "Resend (Email API)",
    "Cloudflare Turnstile",
  ],
  features: [
    "Interactive Solar ROI Calculator with dynamic estimates in PKR.",
    "Multi-step Quote Wizard with draft preservation and retry logic.",
    "Admin Dashboard with a lead pipeline, PDF quote generation, and CSV export.",
    "Server-side CSRF protection, rate limiting, and bot protection.",
    "100/100 Lighthouse scores for SEO and accessibility.",
  ],
  liveUrl: "https://shams-solar-one.vercel.app",
  githubUrl: "https://github.com/FaizanUlHaqofficial/shams-solar-website",
  previews: [
    { src: "/projects/shams-solar/shams-1.png", alt: "Shams Solar homepage with rooftop panels and the headline Solar built for Central Punjab" },
    { src: "/projects/shams-solar/shams-2.png", alt: "Shams Solar ROI calculator showing estimated savings, system size, and payback in PKR" },
    { src: "/projects/shams-solar/shams-3.png", alt: "Shams Solar quote wizard showing its contact, site, usage, and review steps" },
  ],
  placeholder: Sun,
};

const PORTFOLIO: Project = {
  id: "personal-portfolio",
  title: "Faizan Ul Haq Portfolio",
  description: "A responsive portfolio with case studies, theme switching, and a contact form.",
  stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
  liveUrl: "/",
  githubUrl: "https://github.com/FaizanUlHaqofficial/Personal-Portfolio.git",
};

function ProjectPreview({ project }: { project: Project }) {
  const [previewIndex, setPreviewIndex] = useState(0);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const previews = project.previews?.filter(({ src }) => !failedSources.includes(src)) ?? [];
  const count = previews.length;
  const activeIndex = count > 0 ? previewIndex % count : 0;
  const preview = previews[activeIndex];
  const PlaceholderIcon = project.placeholder ?? PanelsTopLeft;

  function step(direction: number) {
    setPreviewIndex((current) => (current + direction + count) % count);
  }

  return (
    <div className="project-preview">
      {preview ? (
        <Image
          key={preview.src}
          src={preview.src}
          alt={preview.alt}
          fill
          className="project-preview-media project-preview-image"
          sizes="(min-width: 1152px) 352px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 48px)"
          onError={() => setFailedSources((sources) => [...sources, preview.src])}
        />
      ) : (
        <div aria-hidden="true" className="project-preview-media project-placeholder project-placeholder-portfolio">
          <span className="project-placeholder-icon">
            <PlaceholderIcon size={36} strokeWidth={1.4} />
          </span>
        </div>
      )}
      {project.featured && <span className="project-badge editorial-label">Featured Personal Project</span>}
      {count > 1 && (
        <div role="group" aria-label={`${project.title} screenshots`} className="absolute right-3 bottom-3 flex gap-1.5">
          <span className="sr-only" aria-live="polite">Screenshot {activeIndex + 1} of {count}</span>
          <MagneticButton
            type="button"
            aria-label="Previous screenshot"
            onClick={() => step(-1)}
            className="icon-button bg-[var(--bg-card)] hover:bg-[var(--accent-soft)]"
          >
            <ChevronLeft aria-hidden="true" size={18} />
          </MagneticButton>
          <MagneticButton
            type="button"
            aria-label="Next screenshot"
            onClick={() => step(1)}
            className="icon-button bg-[var(--bg-card)] hover:bg-[var(--accent-soft)]"
          >
            <ChevronRight aria-hidden="true" size={18} />
          </MagneticButton>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const titleId = `${project.id}-title`;

  return (
    <article
      id={project.id}
      aria-labelledby={titleId}
      className={`bento-card case-study project-card${project.featured ? " project-card-featured" : ""}`}
    >
      <ProjectPreview project={project} />

      <div className="project-card-body">
        <h3 id={titleId} className="project-card-title">{project.title}</h3>
        {project.category && (
          <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">{project.category}</p>
        )}
        <p className="project-card-description">{project.description}</p>

        <ul className="project-stack" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>

        {project.features && (
          <details className="mb-4 text-sm">
            <summary className="w-fit cursor-pointer rounded-sm font-semibold text-[var(--accent-primary)]">
              Key features
            </summary>
            <ul className="mt-2 list-disc space-y-1.5 ps-5 text-[var(--text-secondary)]">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </details>
        )}

        <ProjectActions project={project} />
      </div>
    </article>
  );
}

export default function ProjectGrid() {
  return (
    <div className="project-grid">
      <FadeIn className="min-w-0">
        <ProjectCard project={NEXVORA} />
      </FadeIn>
      <FadeIn delay={0.06} className="min-w-0">
        <ApexStoreProjectCard project={APEXSTORE} />
      </FadeIn>
      <FadeIn delay={0.12} className="min-w-0">
        <ProjectCard project={SHAMS_SOLAR} />
      </FadeIn>
      <FadeIn delay={0.18} className="min-w-0">
        <ProjectCard project={PORTFOLIO} />
      </FadeIn>
    </div>
  );
}
