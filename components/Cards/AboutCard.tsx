'use client';

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { BookOpen, Guitar, Target, UserRound } from "lucide-react";

type AboutLayout = "intro" | "story" | "goal" | "outside";

interface AboutCardProps {
  title?: string;
  header?: string;
  image?: string;
  altImage?: string;
  texts: string[];
  position: "left" | "right";
  layout?: AboutLayout;
}

const sectionIcons = {
  "My Story": BookOpen,
  "My Goal": Target,
  "Outside Work": Guitar,
} as const;

const AboutCard = ({ title, header, image, altImage, texts, position, layout }: AboutCardProps) => {
  const reduceMotion = useReducedMotion();
  const SectionIcon = title && title in sectionIcons ? sectionIcons[title as keyof typeof sectionIcons] : UserRound;
  const variant = layout ?? (header ? "intro" : title === "My Story" ? "story" : title === "My Goal" ? "goal" : "outside");
  const headingId = title ? `about-${title.toLowerCase().replaceAll(" ", "-")}` : "about-intro-heading";
  const paragraphs = texts.map((text, index) => <p key={`${title ?? "intro"}-${index}`}>{text}</p>);
  const imageOnLeft = position === "left";

  const eyebrow = title ? (
    <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 sm:text-sm">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/[0.07]">
        <SectionIcon aria-hidden="true" className="size-4" />
      </span>
      <h2 id={headingId} className="font-semibold">{title}</h2>
    </div>
  ) : null;

  const copy = (
    <div className="min-w-0">
      {eyebrow}
      {header && <h2 id={headingId} className="mb-5 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">{header}</h2>}
      <div className="space-y-4 text-sm leading-7 text-slate-200 sm:text-base sm:leading-7">{paragraphs}</div>
    </div>
  );

  // The parent layout owns the image dimensions; fill this entire positioned layer.
  const photo = image ? (
    <div className="absolute inset-0 overflow-hidden bg-slate-900">
      <Image src={image} alt={altImage || ""} fill unoptimized={image.startsWith("http")} priority={variant === "intro"} sizes="(max-width: 767px) 100vw, 40vw" className="object-cover object-top" />
    </div>
  ) : null;

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
      aria-labelledby={headingId}
      className="my-7 overflow-hidden rounded-3xl border border-blue-200/20 bg-[#071329] shadow-[0_18px_50px_-32px_rgba(0,0,0,0.8)] transition-colors duration-300 hover:border-cyan-200/35 sm:my-10 lg:my-12"
    >
      {variant === "intro" && (
        <div className="grid min-w-0 grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {image && <div className="relative min-h-[19rem] sm:min-h-[25rem] md:min-h-[34rem]">{photo}</div>}
          <div className="flex min-w-0 items-center px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
            <div className="w-full">{copy}<div className="mt-8 h-1 w-16 rounded-full bg-cyan-300/70" /></div>
          </div>
        </div>
      )}

      {variant === "story" && (
        <div>
          {image && (
            <div className="relative h-[17rem] border-b border-blue-200/15 bg-slate-950 sm:h-[22rem] lg:h-[26rem]">
              <Image src={image} alt={altImage || ""} fill unoptimized={image.startsWith("http")} sizes="100vw" className="object-contain object-center" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071329] to-transparent" />
            </div>
          )}
          <div className="px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
            {eyebrow}
            <div className="grid grid-cols-1 gap-x-12 gap-y-4 text-sm leading-7 text-slate-200 sm:text-base sm:leading-7 md:grid-cols-2">{paragraphs}</div>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-cyan-300/60 via-blue-300/20 to-transparent" />
          </div>
        </div>
      )}

      {variant === "goal" && (
        <div className="grid min-w-0 grid-cols-1 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
          {image && <div className="relative min-h-[18rem] bg-slate-950 p-5 sm:min-h-[22rem] md:min-h-full md:p-8"><div className="relative h-full min-h-[17rem] overflow-hidden rounded-2xl border border-blue-200/15"><Image src={image} alt={altImage || ""} fill unoptimized={image.startsWith("http")} sizes="(max-width: 767px) 100vw, 32vw" className="object-cover object-top" /></div></div>}
          <div className="flex min-w-0 items-center px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
            <div className="w-full">{copy}<div className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-blue-200/55"><span className="h-px w-9 bg-cyan-300/60" />Looking ahead</div></div>
          </div>
        </div>
      )}

      {variant === "outside" && (
        <div className={`grid min-w-0 grid-cols-1 ${imageOnLeft ? "md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]" : "md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"}`}>
          {imageOnLeft && image && <div className="relative min-h-[17rem] border-b border-blue-200/15 bg-slate-950 md:min-h-[28rem] md:border-b-0 md:border-r">{photo}</div>}
          <div className="flex min-w-0 items-center px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">{copy}</div>
          {!imageOnLeft && image && <div className="relative min-h-[17rem] border-t border-blue-200/15 bg-slate-950 md:min-h-[28rem] md:border-l md:border-t-0">{photo}</div>}
        </div>
      )}
    </motion.section>
  );
};

export default AboutCard;
