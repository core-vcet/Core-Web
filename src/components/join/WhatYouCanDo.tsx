import { Code2, Users, GraduationCap, GitPullRequest } from "lucide-react";

const opportunities = [
  { icon: Code2, text: "Build real-world projects with a team." },
  { icon: GraduationCap, text: "Learn and experiment with technologies." },
  { icon: Users, text: "Participate in workshops and technical events." },
  { icon: GitPullRequest, text: "Collaborate and contribute to open-source work." },
];

export function WhatYouCanDo() {
  return (
    <aside className="rounded-xl border border-line bg-card p-5 sm:p-6">
      <h2 className="font-display text-2xl text-fg">What you can do in CoRE</h2>
      <ul className="mt-5 space-y-4">
        {opportunities.map(({ icon: Icon, text }) => (
          <li key={text} className="flex gap-3 text-sm text-fg2">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-fg" aria-hidden="true" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
