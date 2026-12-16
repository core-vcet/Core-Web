import type { Pillar } from "@/content/about";

export function PillarGrid({ pillars }: { pillars: Pillar[] }) {
  if (pillars.length === 0) return null;

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <article
            key={pillar.title}
            className="border-t border-div pt-6"
          >
            <Icon className="mb-5 size-10 text-fg" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="text-xl font-semibold text-fg">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg2">
                {pillar.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
