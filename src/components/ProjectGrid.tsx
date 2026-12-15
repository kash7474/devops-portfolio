"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@prisma/client";

function follow(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              active === t ? "border-brand bg-brand text-white" : "border-line hover:border-brand"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -4 }}
              onMouseMove={follow}
              className="spotlight rounded-2xl border border-line p-6 transition-colors hover:border-brand/60"
            >
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-neutral-400">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded bg-brand/10 px-2 py-0.5 text-xs text-brand">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex gap-4 text-sm">
                {p.repoUrl && <a href={p.repoUrl} className="hover:text-brand" target="_blank" rel="noreferrer">Code ↗</a>}
                {p.liveUrl && <a href={p.liveUrl} className="hover:text-brand" target="_blank" rel="noreferrer">Live ↗</a>}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
