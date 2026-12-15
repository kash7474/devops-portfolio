"use client";

import { motion } from "framer-motion";
import type { Skill } from "@prisma/client";

export default function SkillBars({ skills }: { skills: Skill[] }) {
  const groups = Object.entries(
    skills.reduce<Record<string, Skill[]>>((acc, s) => {
      (acc[s.category] ??= []).push(s);
      return acc;
    }, {}),
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {groups.map(([category, items]) => (
        <div key={category} className="rounded-2xl border border-line bg-panel p-6">
          <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-brand">{category}</h3>
          {items.map((s) => (
            <div key={s.id} className="mb-4 last:mb-0">
              <div className="mb-1 flex justify-between text-sm"><span>{s.name}</span><span className="text-neutral-500">{s.level}%</span></div>
              <div className="h-1.5 rounded bg-line">
                <motion.div
                  className="h-full rounded bg-brand"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
