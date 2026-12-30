"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { SceneFrame } from "@/components/immersive3d/SceneFrame";
import { universeProjects } from "@/data/universe";
import { PROJECT_SCENE_ACCENTS } from "@/lib/immersive3d/registry";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { SectionHeading, SdhBadge } from "@/components/sdh/PlatformUI";

export function ProjectArtwork({ visual, name }: { visual: string; name: string }) {
  const palette = PROJECT_SCENE_ACCENTS[visual] ?? PROJECT_SCENE_ACCENTS.universe;
  return (
    <div
      className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_60%_30%,rgba(139,92,246,0.32),transparent_58%),#090810]"
      role="img"
      aria-label={`${name} 3D project preview`}
    >
      <SceneFrame
        className="h-full w-full"
        variant="project"
        sceneKey={visual}
        accent={palette.accent}
        secondary={palette.secondary}
      />
      <span className="absolute left-3 bottom-3 rounded-full border border-white/15 bg-[#090810]/75 px-2.5 py-1 sdh-mono text-[10px] uppercase tracking-wider text-[#EDE7FF] backdrop-blur-sm">
        {visual}
      </span>
    </div>
  );
}

const CATEGORIES = ["All", ...Array.from(new Set(universeProjects.map((p) => p.category)))];

export function UniverseProjectDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const projects = useMemo(
    () =>
      universeProjects.filter((project) => {
        const matchesCat = category === "All" || project.category === category;
        const text = `${project.name} ${project.description} ${project.category} ${project.technologies.join(" ")}`.toLowerCase();
        return matchesCat && text.includes(query.trim().toLowerCase());
      }),
    [category, query],
  );

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Project Archive"
            title="Projects,"
            accent="in orbit."
            description="Applications, interactive platforms, and creative builds connected to SANDY DIGITAL HUB."
          />
        </div>
      </section>

      <section className="bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="sdh-surface flex flex-col gap-4 rounded-3xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sdh-accent-text)]"
              />
              <span className="sr-only">Search projects</span>
              <input
                id="projects-search"
                name="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project archive..."
                className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] py-2.5 pl-10 pr-9 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--sdh-text-muted)]"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                        : "border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {projects.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={
                    project.demoUrl && project.demoUrl.startsWith("/")
                      ? project.demoUrl
                      : `/projects/${project.slug}`
                  }
                  className="group flex flex-col justify-between gap-5 rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-5 shadow-[var(--sdh-shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]"
                >
                  <div className="space-y-4">
                    <ProjectArtwork visual={project.visual} name={project.name} />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--sdh-accent-text)]">
                        {project.category}
                      </span>
                      <SdhBadge tone={project.status === "Live" ? "emerald" : "amber"}>
                        {project.status}
                      </SdhBadge>
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="sdh-display text-xl font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                        {project.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                        {project.description}
                      </p>
                    </div>
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--sdh-text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--sdh-border)] pt-4 text-xs font-bold text-[var(--sdh-accent-text)]">
                    <span>Open project</span>
                    <ArrowUpRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="sdh-surface space-y-3 rounded-3xl p-10 text-center">
              <p className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                No projects match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
