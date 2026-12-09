"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { MagneticButton } from "./PortfolioMotion";
import ProjectActions, { type ProjectLinks } from "./ProjectActions";
import styles from "./ApexStoreProjectCard.module.css";

const STACK = ["React", "Node.js", "Express", "MongoDB", "SCSS", "Vercel"];

export default function ApexStoreProjectCard({ project }: { project: ProjectLinks }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      id="ecommerce-application"
      aria-labelledby="apexstore-title"
      className={`bento-card case-study project-card ${styles.card}`}
    >
      <div className="project-preview">
        {imageFailed ? (
          <div
            aria-hidden="true"
            className="project-preview-media project-placeholder project-placeholder-commerce"
          >
            <span className="project-placeholder-icon">
              <ShoppingBag size={36} strokeWidth={1.4} />
            </span>
          </div>
        ) : (
          <Image
            src="/apexstore-thumbnail.png"
            alt="ApexStore eCommerce storefront preview"
            fill
            sizes="(min-width: 1152px) 352px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 48px)"
            className="project-preview-media project-preview-image"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className="project-card-body">
        <h3 id="apexstore-title" className="project-card-title">
          {project.title}
        </h3>

        <ul className={`project-stack ${styles.stack}`} aria-label="ApexStore tech stack">
          {STACK.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>

        <p
          id="apexstore-description"
          className={`project-card-description ${styles.description}`}
          data-expanded={expanded}
        >
          A fully functional, responsive eCommerce platform featuring secure JWT authentication,
          dynamic product filtering, a complete cart and checkout system, and a comprehensive
          admin dashboard for product and order management.
        </p>
        <MagneticButton
          type="button"
          className={styles.descriptionToggle}
          aria-expanded={expanded}
          aria-controls="apexstore-description"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Read more"}
        </MagneticButton>

        <ProjectActions project={project} />
      </div>
    </article>
  );
}
