export function OptInNotice() {
  return (
    <aside
      aria-label="Leaderboard privacy notice"
      className="flex flex-col gap-3 rounded-xl border border-div bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="space-y-1">
        <p className="text-sm font-semibold text-fg">
          Participation is opt-in
        </p>
        <p className="max-w-3xl text-sm leading-6 text-text2">
          Only members who choose to appear publicly are included. This
          concept preview uses sample data and is not connected to a live
          contribution system.
        </p>
      </div>

      <span className="w-fit shrink-0 rounded-full border border-line-strong px-3 py-1 text-xs font-medium text-text2">
        Concept preview
      </span>
    </aside>
  );
}
