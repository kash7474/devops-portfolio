import { prisma } from "@/lib/db";
import { site } from "@/lib/site";
import ProjectGrid from "@/components/ProjectGrid";
import SkillBars from "@/components/SkillBars";

// Render on each request so the build does not need a database connection.
export const dynamic = "force-dynamic";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="mb-10 text-3xl font-bold text-white">
        {title}<span className="text-brand">.</span>
      </h2>
      {children}
    </section>
  );
}

export default async function Home() {
  const [projects, skills, certs] = await Promise.all([
    prisma.project.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] }),
    prisma.skill.findMany({ orderBy: { level: "desc" } }),
    prisma.certification.findMany({ orderBy: { issuedAt: "desc" } }),
  ]);

  return (
    <main>
      <nav className="fixed top-0 z-10 flex w-full justify-between border-b border-line bg-ink/80 px-6 py-4 backdrop-blur">
        <span className="font-semibold text-white">{site.name}<span className="text-brand">_</span></span>
        <div className="flex gap-6 text-sm">
          {["projects", "skills", "certifications"].map((s) => (
            <a key={s} href={`#${s}`} className="capitalize hover:text-brand">{s}</a>
          ))}
        </div>
      </nav>

      <header className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />
        <div className="relative">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-brand">{site.role}</p>
          <h1 className="text-5xl font-extrabold text-white sm:text-7xl">{site.name}</h1>
          <p className="mx-auto mt-6 max-w-xl text-neutral-400">{site.tagline}</p>
          <div className="mt-8 flex justify-center gap-4">
            <a href="#projects" className="rounded-lg bg-brand px-6 py-3 font-medium text-white transition hover:brightness-110">View projects</a>
            <a href={site.github} className="rounded-lg border border-line px-6 py-3 transition hover:border-brand">GitHub</a>
          </div>
        </div>
      </header>

      <Section id="projects" title="Projects"><ProjectGrid projects={projects} /></Section>
      <Section id="skills" title="Skills"><SkillBars skills={skills} /></Section>
      <Section id="certifications" title="Certifications">
        <div className="grid gap-5 sm:grid-cols-2">
          {certs.map((c) => (
            <div key={c.id} className="rounded-2xl border border-line bg-panel p-6 transition hover:border-brand/60">
              <h3 className="font-semibold text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-neutral-400">{c.issuer} · {c.issuedAt.getFullYear()}</p>
              {c.credentialUrl && <a href={c.credentialUrl} className="mt-3 inline-block text-sm text-brand">Verify ↗</a>}
            </div>
          ))}
        </div>
      </Section>

      <footer className="border-t border-line py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </main>
  );
}
