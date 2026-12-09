import type { Pillar } from "@/content/about";

export function PillarGrid({ pillars }: { pillars: Pillar[] }) {
  if (pillars.length === 0) return null;

  return (
    <div className="border-t border-div md:grid md:grid-cols-2">
      {pillars.map((pillar, index) => {
        const Icon = pillar.icon;
        return (
          <article
            key={pillar.title}
            className={`flex gap-4 border-b border-div py-6 md:px-6 ${
              index % 2 === 1 ? "md:border-l" : ""
            } ${index === 0 || index === 2 ? "md:pl-0" : ""}`}
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-fg" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold text-fg">{pillar.title}</h3>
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
