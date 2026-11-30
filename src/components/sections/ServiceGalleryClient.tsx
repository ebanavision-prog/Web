"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import type { Project } from "@prisma/client";
import { X } from "lucide-react";
import { pickText } from "@/lib/localized";
import { CASE_STUDY_CATEGORIES } from "@/lib/categories";
import type { AppLocale } from "@/i18n/routing";

// Simplified sibling of PortfolioClient.tsx: a single-category gallery for a
// service landing page, so there's no "all categories" filter and no load
// more pagination — just every project for this service in one grid. Still
// applies the same case-study treatment PortfolioClient uses for
// Marketing/Consultoría, since a landing page for one of those services is
// guaranteed to be showing nothing but case-study cards.
export default function ServiceGalleryClient({ projects }: { projects: Project[] }) {
  const locale = useLocale() as AppLocale;
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const isCaseStudy = CASE_STUDY_CATEGORIES.has(project.category);

          if (isCaseStudy) {
            return (
              <button
                key={project.id}
                onClick={() => setSelected(project)}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-red to-zinc-950 p-6 text-left"
              >
                <h3 className="heading mb-2 text-lg text-white">
                  {pickText(project.title, locale)}
                </h3>
                <p className="line-clamp-4 text-sm text-white/80">
                  {pickText(project.description, locale)}
                </p>
              </button>
            );
          }

          return (
            <button
              key={project.id}
              onClick={() => setSelected(project)}
              className="group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] text-left"
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={pickText(project.title, locale)}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
              )}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-6">
                <h3 className="heading text-lg text-white">
                  {pickText(project.title, locale)}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-black">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={pickText(selected.title, locale)}
                  fill
                  className="object-contain"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
              )}
            </div>
            <div className="flex items-start justify-between p-6">
              <div>
                <h3 className="heading text-xl text-zinc-900 dark:text-white">
                  {pickText(selected.title, locale)}
                </h3>
                {selected.client && (
                  <p className="text-sm text-zinc-500">{selected.client}</p>
                )}
              </div>
              <button onClick={() => setSelected(null)} aria-label="Cerrar">
                <X className="h-6 w-6 text-zinc-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
