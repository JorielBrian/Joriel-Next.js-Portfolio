'use client';

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { BookOpen, Guitar, Target, UserRound } from "lucide-react";

interface AboutCardProps {
  title?: string;
  header?: string;
  image?: string;
  altImage?: string;
  texts: string[];
  position: "left" | "right";
}

const sectionIcons = {
  "My Story": BookOpen,
  "My Goal": Target,
  "Outside Work": Guitar,
} as const;

const AboutCard = ({ title, header, image, altImage, texts, position }: AboutCardProps) => {
  const reduceMotion = useReducedMotion();
  const SectionIcon = title && title in sectionIcons ? sectionIcons[title as keyof typeof sectionIcons] : UserRound;
  const imageOnLeft = position === "left";
  const headingId = title ? `about-${title.toLowerCase().replaceAll(" ", "-")}` : "about-intro-heading";

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
      aria-labelledby={headingId}
      className="my-6 scroll-mt-24 overflow-hidden rounded-2xl border border-blue-300/20 bg-slate-950/80 shadow-none transition-colors duration-300 hover:border-cyan-300/35 sm:my-8 lg:my-10"
    >
      <div className={`grid min-w-0 grid-cols-1 md:min-h-[30rem] ${imageOnLeft ? "md:grid-cols-[35fr_65fr]" : "md:grid-cols-[65fr_35fr]"}`}>
        {image && (
          <div className={`relative min-h-[16rem] overflow-hidden bg-slate-950 sm:min-h-[20rem] md:min-h-full ${imageOnLeft ? "md:order-first md:border-r md:border-blue-300/15" : "md:order-last md:border-l md:border-blue-300/15"}`}>
            <Image
              src={image}
              alt={altImage || ""}
              fill
              unoptimized={image.startsWith("http")}
              priority={!title}
              sizes="(max-width: 767px) 100vw, 35vw"
              className="object-cover object-top"
            />
          </div>
        )}

        <div className={`flex min-w-0 flex-col justify-center bg-slate-950/70 px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12 ${imageOnLeft ? "md:order-last" : "md:order-first"}`}>
          <div className="min-w-0">
            {title && (
              <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:text-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/5">
                  <SectionIcon aria-hidden="true" className="size-4" />
                </span>
                <span>{title}</span>
              </div>
            )}
            {header && (
              <h2 id={headingId} className="mb-5 max-w-xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {header}
              </h2>
            )}
            <div className="max-w-none space-y-4 text-sm leading-7 text-slate-200 sm:text-base sm:leading-7">
              {texts.map((text, index) => <p key={`${title ?? "intro"}-${index}`}>{text}</p>)}
            </div>
            <div className="mt-7 h-px w-12 bg-cyan-300/60" aria-hidden="true" />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutCard;
