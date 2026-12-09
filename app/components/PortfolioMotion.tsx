"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
const cursorSpring = { stiffness: 620, damping: 32, mass: 0.42 };
const textEntry = [
  "textarea",
  "input:not([type])",
  "input:is([type=text], [type=email], [type=search], [type=password], [type=number], [type=tel], [type=url])",
  "[contenteditable]:not([contenteditable=false])",
  "[role=textbox]",
].join(", ");
const interactive = "a[href], button:not(:disabled), [role=button], [role=link], summary, .case-study";

export function PortfolioCursor({ modal }: { modal: HTMLDialogElement | null }) {
  const x = useSpring(0, cursorSpring);
  const y = useSpring(0, cursorSpring);
  const scale = useSpring(1, { stiffness: 360, damping: 26, mass: 0.5 });
  const opacity = useMotionValue(0);

  useEffect(() => {
    const preference = window.matchMedia(
      "(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const body = document.body;
    let listeners: AbortController | null = null;
    let active = false;
    let highlighted = false;

    const hide = () => {
      if (!active) return;
      active = false;
      highlighted = false;
      delete body.dataset.customCursor;
      opacity.set(0);
      scale.jump(1);
    };

    const move = (event: PointerEvent) => {
      const target = event.target;
      if (event.pointerType !== "mouse" || !(target instanceof Element) || target.closest(textEntry)) {
        hide();
        return;
      }

      if (active) {
        x.set(event.clientX);
        y.set(event.clientY);
      } else {
        active = true;
        x.jump(event.clientX);
        y.jump(event.clientY);
        opacity.set(1);
        body.dataset.customCursor = "active";
      }

      const nextHighlight = Boolean(target.closest(interactive));
      if (nextHighlight !== highlighted) {
        highlighted = nextHighlight;
        scale.set(highlighted ? 1.55 : 1);
      }
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };
    const disconnect = () => {
      listeners?.abort();
      listeners = null;
      hide();
    };
    const syncPreference = () => {
      if (!preference.matches) {
        disconnect();
        return;
      }
      if (listeners) return;

      listeners = new AbortController();
      const options = { passive: true, signal: listeners.signal };
      window.addEventListener("pointermove", move, options);
      window.addEventListener("pointerover", move, options);
      window.addEventListener("pointerdown", move, options);
      window.addEventListener("pointerout", leave, options);
      window.addEventListener("pointercancel", hide, options);
      window.addEventListener("blur", hide, options);
      document.addEventListener("visibilitychange", hide, options);
    };

    preference.addEventListener("change", syncPreference);
    syncPreference();
    return () => {
      preference.removeEventListener("change", syncPreference);
      disconnect();
    };
  }, [x, y, scale, opacity]);

  const cursor = (
    <div aria-hidden="true" className="portfolio-cursor-layer">
      <motion.div className="portfolio-cursor" style={{ x, y, scale, opacity }} />
    </div>
  );

  return modal ? createPortal(cursor, modal) : cursor;
}

export function PortraitMotion({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="portrait-stage"
      initial={false}
      animate="rest"
      whileHover={reducedMotion ? undefined : "hover"}
    >
      <motion.div
        aria-hidden="true"
        className="portrait-glow"
        variants={{ rest: { opacity: 0.52 }, hover: { opacity: 0.87 } }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      <motion.div
        className="portrait-frame"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.035 } }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        <motion.div
          className="portrait-float"
          inherit={false}
          initial={{ y: 0 }}
          animate={{ y: reducedMotion ? 0 : [0, -6, 0] }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <div className="image-container">{children}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const HERO_ROLES = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Problem Solver",
  "UI/UX Enthusiast",
];

const typeTime = 0.058;
const eraseTime = 0.032;
const roleHold = 1.55;
const roleGap = 0.22;
const roleDuration = (role: string) => role.length * (typeTime + eraseTime) + roleHold + roleGap;
const roleCycleDuration = HERO_ROLES.reduce((total, role) => total + roleDuration(role), 0);

function typedRoleAt(time: number) {
  for (const role of HERO_ROLES) {
    const duration = roleDuration(role);
    if (time < duration) {
      const eraseStart = role.length * typeTime + roleHold;
      const visibleCharacters = time < eraseStart
        ? Math.min(role.length, Math.floor(time / typeTime) + 1)
        : Math.max(0, role.length - Math.floor((time - eraseStart) / eraseTime));
      return role.slice(0, visibleCharacters);
    }
    time -= duration;
  }
  return "";
}

export function HeroTypewriter() {
  const [text, setText] = useState(() => typedRoleAt(0));
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const playback = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    let previous = typedRoleAt(0);
    const animation = animate(0, roleCycleDuration, {
      ease: "linear",
      duration: roleCycleDuration,
      repeat: Infinity,
      onUpdate: (time) => {
        const next = typedRoleAt(time);
        if (next === previous) return;
        previous = next;
        setText(next);
      },
    });
    playback.current = animation;
    return () => {
      animation.stop();
      playback.current = null;
    };
  }, [reducedMotion]);

  function toggleTyping() {
    if (paused) playback.current?.play();
    else playback.current?.pause();
    setPaused(!paused);
  }

  return (
    <div className="hero-role">
      <span className="sr-only">{HERO_ROLES[0]}</span>
      <div className="hero-role-copy" aria-hidden="true">
        {HERO_ROLES.map((role) => (
          <span key={role} className="hero-role-measure">
            {role}<span className="hero-role-caret" />
          </span>
        ))}
        <span className="hero-role-typed">
          {text}
          <motion.span
            className="hero-role-caret"
            initial={false}
            animate={{ opacity: paused ? 1 : [1, 0.35, 1] }}
            transition={{ duration: paused ? 0 : 0.9, repeat: paused ? 0 : Infinity }}
          />
        </span>
        <span className="hero-role-static">{HERO_ROLES[0]}</span>
      </div>
      <MagneticButton
        type="button"
        className="hero-role-toggle icon-button"
        onClick={toggleTyping}
        aria-label={paused ? "Resume role animation" : "Pause role animation"}
      >
        {paused ? <Play aria-hidden="true" size={14} /> : <Pause aria-hidden="true" size={14} />}
      </MagneticButton>
    </div>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className = "",
  onLoad = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  onLoad?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0.94, y: 12 }}
      animate={reducedMotion || onLoad ? visible : undefined}
      whileInView={reducedMotion || onLoad ? undefined : visible}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.48,
        delay: reducedMotion ? 0 : delay,
        ease: revealEase,
      }}
      className={`motion-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}

function useMagnetic() {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 340, damping: 29 });
  const y = useSpring(0, { stiffness: 340, damping: 29 });

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return {
    style: { x, y },
    onPointerMove(event: ReactPointerEvent<HTMLElement>) {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2 + x.get();
      const offsetY = event.clientY - rect.top - rect.height / 2 + y.get();
      x.set(Math.max(-4, Math.min(4, offsetX * 0.09)));
      y.set(Math.max(-3, Math.min(3, offsetY * 0.12)));
    },
    onPointerLeave: reset,
    onBlur: reset,
  };
}

export function MagneticLink({ className, ...props }: HTMLMotionProps<"a">) {
  const magnetic = useMagnetic();
  return <motion.a {...props} {...magnetic} className={`magnetic-control ${className ?? ""}`} />;
}

export function MagneticButton({ className, ...props }: HTMLMotionProps<"button">) {
  const magnetic = useMagnetic();
  return <motion.button {...props} {...magnetic} className={`magnetic-control ${className ?? ""}`} />;
}
