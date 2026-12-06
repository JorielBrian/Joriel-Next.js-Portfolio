'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { getContentBlock } from "@/app/lib/api";
import { useLoading } from "@/app/lib/loading-context";
import SectionSkeleton from "@/components/SectionSkeleton";

const SummaryCard = () => {
  const [about, setAbout] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { register, unregister } = useLoading();

  useEffect(() => {
    const key = "summary-about";
    register(key);
    getContentBlock("ABOUT")
      .then((block) => setAbout(block.paragraphs))
      .catch(() => setAbout([]))
      .finally(() => {
        unregister(key);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(260px,0.85fr)_minmax(0,1.35fr)] lg:gap-12">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-cyan-400/25 via-blue-500/15 to-violet-500/25 blur-2xl" />
        <div className="absolute -left-3 top-8 h-4/5 w-full rounded-[2rem] border border-cyan-300/25 bg-blue-500/10" />
        <div className="absolute -right-3 -top-3 h-4/5 w-full rounded-[2rem] border border-blue-300/20 bg-violet-500/10" />
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-cyan-200/40 bg-slate-900 shadow-2xl">
          <Image
            src="/Profile Picture.png"
            alt="Portrait of Joriel Brian"
            width={600}
            height={600}
            priority={false}
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 80vw, 380px"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
        className="min-w-0 text-white"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
          About me
        </p>
        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl xl:text-5xl">
          Hi, I&apos;m <span className="bg-linear-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">Joriel Brian</span>
        </h3>
        <p className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">
          Full Stack Developer
        </p>

        <div className="mt-6 space-y-4">
          {loading ? (
            <SectionSkeleton variant="text" count={3} />
          ) : about.length > 0 ? (
            about.map((paragraph, index) => (
              <p key={index} className="text-base leading-8 text-slate-300 sm:text-lg">
                {paragraph}
              </p>
            ))
          ) : (
            <p className="text-base leading-8 text-slate-400 sm:text-lg">
              Welcome to my portfolio. Explore my work and the technologies I use.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default SummaryCard;
