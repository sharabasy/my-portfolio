"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { contact, profile } from "@/lib/content";
import { useApp } from "@/context/AppProvider";
import SectionHeading from "@/components/SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Brand icons as inline SVG (lucide-react no longer ships brand icons). */
function GithubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.095.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63Zm0-21.79C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0Z" />
    </svg>
  );
}

/**
 * Arabic + Latin tech names: a glued conjunction ("وNext.js", "بـReact")
 * renders as "Next.jsg". Split the Arabic prefix off as its own word and
 * bidi-isolate Latin tokens (trailing punctuation stays outside the
 * isolate so it lands on the correct side in RTL).
 */
function expandBidiWords(text: string): string[] {
  return text
    .split(" ")
    .flatMap((word) => {
      const m = word.match(/^(و|بـ|لـ|فـ)([A-Za-z].*)$/);
      return m ? [m[1], m[2]] : [word];
    })
    .filter(Boolean);
}

function BidiWord({ word, rtl = false }: { word: string; rtl?: boolean }) {
  const m = word.match(
    /^([A-Za-z0-9](?:[A-Za-z0-9+#/-]|\.(?=[A-Za-z0-9]))*)([.,،؛:!?]*)$/,
  );
  if (!m) return <>{word}</>;
  // In RTL, trailing punctuation belongs on the LEFT of the Latin word;
  // an rtl wrapper around the isolate puts it there.
  if (rtl && m[2]) {
    return (
      <span dir="rtl">
        <bdi>{m[1]}</bdi>
        {m[2]}
      </span>
    );
  }
  return (
    <>
      <bdi>{m[1]}</bdi>
      {m[2]}
    </>
  );
}

function ScrubWord({
  progress,
  range,
  rtl,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  rtl?: boolean;
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      <BidiWord word={children} rtl={rtl} />{" "}
    </motion.span>
  );
}

/**
 * Contact: giant LET'S TALK, scroll-scrubbed line, call + WhatsApp
 * buttons for both numbers, email, and social icon circles.
 */
export default function Contact() {
  const { lang } = useApp();
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = expandBidiWords(contact.text[lang]);

  const btn =
    "inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-sm font-extrabold transition duration-300 hover:-translate-y-1 hover:scale-[1.03] sm:w-auto sm:px-7 sm:text-base";

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1400px] scroll-mt-16 px-5 py-20 sm:scroll-mt-20 sm:px-[6vw] sm:py-[110px]"
    >
      <SectionHeading word="LET'S TALK" label={contact.title[lang]} />

      <p
        ref={textRef}
        className="mx-auto max-w-[900px] text-center text-[clamp(1.15rem,5.2vw,2rem)] sm:text-[clamp(1.3rem,2.8vw,2rem)] font-bold leading-[1.75] text-slate-900 dark:text-[#eef4ff]"
      >
        {words.map((word, i) => (
          <ScrubWord
            key={`${lang}-${i}`}
            progress={scrollYProgress}
            rtl={lang === "ar"}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </ScrubWord>
        ))}
      </p>

      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 1, ease: EASE }}
        className="mt-12 flex flex-col items-center gap-7 sm:mt-[54px]"
      >
        <div className="flex w-full max-w-[430px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <a
            href={`mailto:${profile.email}`}
            className={`${btn} bg-gradient-to-br from-[#2563eb] to-[#60a5fa] text-white shadow-[0_16px_40px_-12px_#2563eb]`}
          >
            <Mail size={18} />
            {lang === "ar" ? "ابعت إيميل" : "Email me"}
          </a>

          {profile.phones.flatMap((phone) => {
            const digits = phone.number.replace(/[^0-9]/g, "");
            return [
              <a
                key={`call-${digits}`}
                href={`tel:${phone.number.replace(/\s/g, "")}`}
                className={`${btn} border border-[#2563eb]/30 bg-white/75 text-slate-800 backdrop-blur hover:border-[#60a5fa] hover:text-[var(--accent)] dark:border-[#60a5fa]/35 dark:bg-white/5 dark:text-slate-100`}
              >
                <Phone size={17} />
                {lang === "ar" ? "اتصل" : "Call"} · {phone.label[lang]}
              </a>,
              <a
                key={`wa-${digits}`}
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noreferrer"
                className={`${btn} bg-[#22c55e] text-white shadow-[0_16px_40px_-12px_#22c55e]`}
              >
                <WhatsappIcon />
                <bdi>WhatsApp</bdi> · {phone.label[lang]}
              </a>,
            ];
          })}
        </div>

        <div className="flex items-center justify-center gap-4">
          {[
            {
              href: profile.links.github,
              label: "GitHub",
              icon: <GithubIcon />,
            },
            {
              href: profile.links.linkedin,
              label: "LinkedIn",
              icon: <LinkedinIcon />,
            },
            { href: "https://x.com/__sharabasy", label: "X", icon: <XIcon /> },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#2563eb]/30 bg-white/75 text-slate-800 shadow-[0_12px_30px_-18px_rgba(30,64,175,0.4)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:rotate-6 dark:border-[#60a5fa]/35 dark:bg-white/5 dark:shadow-none hover:border-transparent hover:bg-[#2563eb] hover:text-white hover:shadow-[0_16px_36px_-12px_#2563eb] dark:bg-white/5 dark:text-slate-100"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
