interface LeaderboardFiltersProps {
  categories: string[];
  semesters: string[];
  selectedCategory: string;
  selectedSemester: string;
  onCategoryChange: (category: string) => void;
  onSemesterChange: (semester: string) => void;
}

function FilterGroup({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-fg">{label}</h3>

      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const isSelected = selected === option;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-btn bg-btn text-btn-text"
                  : "border-line-strong bg-transparent text-fg hover:bg-card-hover"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LeaderboardFilters({
  categories,
  semesters,
  selectedCategory,
  selectedSemester,
  onCategoryChange,
  onSemesterChange,
}: LeaderboardFiltersProps) {
  return (
    <section
      aria-label="Filter leaderboard"
      className="grid gap-5 rounded-xl border border-div bg-card p-4 sm:p-5"
    >
      <FilterGroup
        label="Category"
        options={["All categories", ...categories]}
        selected={selectedCategory}
        onChange={onCategoryChange}
      />

      <FilterGroup
        label="Semester"
        options={["All semesters", ...semesters]}
        selected={selectedSemester}
        onChange={onSemesterChange}
      />
    </section>
  );
}
