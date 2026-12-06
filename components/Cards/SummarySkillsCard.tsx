'use client';

import { motion } from "motion/react";
import { Preference } from "@/app/data/enum";
import { useEffect, useState } from "react";
import { getSkills, ApiSkill } from "@/app/lib/api";
import { useLoading } from "@/app/lib/loading-context";
import SectionSkeleton from "@/components/SectionSkeleton";

const SummarySkillsCard = () => {
  const [skills, setSkills] = useState<ApiSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const { register, unregister } = useLoading();

  useEffect(() => {
    const key = "section-skills";
    register(key);
    getSkills()
      .then(setSkills)
      .catch(() => setSkills([]))
      .finally(() => {
        unregister(key);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const coreSkills = skills.filter(
    (skill) => skill.preference === Preference.CORE_SKILL
  );

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="pointer-events-none absolute inset-x-8 top-1/2 hidden h-px -translate-y-1/2 bg-linear-to-r from-transparent via-blue-400/30 to-transparent lg:block" />
      <div className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-5">
        {loading ? (
          <SectionSkeleton variant="chips" count={7} />
        ) : coreSkills.length > 0 ? (
          coreSkills.map((skill, index) => (
            <motion.div
              key={skill.skill}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.28) }}
              whileHover={{ y: -6, scale: 1.035 }}
              className="group relative flex min-h-28 w-[108px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-slate-900/75 px-3 py-4 shadow-lg shadow-blue-950/20 transition-colors hover:border-cyan-300/45 hover:bg-slate-800/90 sm:min-h-32 sm:w-32 sm:rounded-3xl"
            >
              <div className="flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
                <img
                  src={skill.image}
                  alt={skill.skill}
                  title={skill.skill}
                  loading="lazy"
                  decoding="async"
                  className="max-h-12 max-w-12 object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.12)] sm:max-h-14 sm:max-w-14"
                />
              </div>
              <span className="text-center text-xs font-semibold text-slate-200 transition-colors group-hover:text-cyan-200 sm:text-sm">
                {skill.skill}
              </span>
            </motion.div>
          ))
        ) : (
          <p className="text-sm text-slate-400">Skills are currently unavailable.</p>
        )}
      </div>
    </div>
  );
};

export default SummarySkillsCard;
