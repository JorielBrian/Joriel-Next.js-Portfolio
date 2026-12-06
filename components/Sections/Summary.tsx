'use client';

import Link from "next/link";
import SummaryCard from "@/components/Cards/SummaryCard";
import SummarySkillsCard from "@/components/Cards/SummarySkillsCard";
import SectionHeading from "@/components/Sections/SectionHeading";

const Summary = () => (
  <section id="about" className="py-12 sm:py-16 lg:py-20">
    <div className="mx-auto w-full max-w-[88rem] px-2 sm:px-4">
      <SectionHeading
        eyebrow="About me"
        title="A little about me"
      />

      <div className="overflow-hidden rounded-3xl border border-cyan-300/15 bg-slate-950/50 p-5 shadow-[0_24px_80px_-40px_rgba(34,211,238,0.25)] sm:p-8 lg:p-10">
      <SummaryCard />

      <div className="mt-14 border-t border-white/10 pt-10 sm:mt-16 sm:pt-12">
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            My Skills
          </h3>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Technologies I work with
          </p>
          <div className="mx-auto mt-4 h-px w-24 bg-linear-to-r from-transparent via-cyan-400 to-transparent" />
        </div>
        <SummarySkillsCard />
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/about"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/40 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
        >
          More about me <span aria-hidden="true" className="ml-2">↗</span>
        </Link>
      </div>
    </div>
  </div>
  </section>
);

export default Summary;
