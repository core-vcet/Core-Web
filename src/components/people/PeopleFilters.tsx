
"use client";

import * as React from "react";
import {
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/Modal";

export interface PeopleFiltersProps {
  batches: string[];
  skills: string[];
  roles: string[];
  value: {
    batch?: string;
    skills: string[];
    role?: string;
    q?: string;
  };
  onChange: (next: PeopleFiltersProps["value"]) => void;
}

export function PeopleFilters({
  batches,
  skills,
  roles,
  value,
  onChange,
}: PeopleFiltersProps) {
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [draft, setDraft] = React.useState(value);
  const [searchDraft, setSearchDraft] = React.useState(value.q ?? "");

  React.useEffect(() => {
    setSearchDraft(value.q ?? "");
  }, [value.q]);

  React.useEffect(() => {
    if (!sheetOpen) {
      setDraft(value);
    }
  }, [sheetOpen, value]);

  React.useEffect(() => {
    if (sheetOpen) return;

    const timeout = window.setTimeout(() => {
      if (searchDraft !== (value.q ?? "")) {
        onChange({ ...value, q: searchDraft });
      }
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [searchDraft, value, onChange, sheetOpen]);

  const activeCount =
    Number(Boolean(value.batch)) +
    Number(Boolean(value.role)) +
    value.skills.length +
    Number(Boolean(value.q));

  const draftActiveCount =
    Number(Boolean(draft.batch)) +
    Number(Boolean(draft.role)) +
    draft.skills.length +
    Number(Boolean(draft.q));

  const toggleSkill = (
    current: PeopleFiltersProps["value"],
    skill: string,
  ) => {
    const selected = current.skills.includes(skill);

    return {
      ...current,
      skills: selected
        ? current.skills.filter((item) => item !== skill)
        : [...current.skills, skill],
    };
  };

  const clearFilters = () => {
    const emptyValue = {
      batch: "",
      role: "",
      skills: [],
      q: "",
    };

    setSearchDraft("");
    setDraft(emptyValue);
    onChange(emptyValue);
  };

  const removeFilter = (type: string, item?: string) => {
    if (type === "skill" && item) {
      onChange({
        ...value,
        skills: value.skills.filter((skill) => skill !== item),
      });
      return;
    }

    if (type === "q") {
      setSearchDraft("");
    }

    onChange({
      ...value,
      [type]: "",
    });
  };

  const handleApply = () => {
    onChange(draft);
    setSearchDraft(draft.q ?? "");
    setSheetOpen(false);
  };

  const renderSkillChips = (
    current: PeopleFiltersProps["value"],
    update: (next: PeopleFiltersProps["value"]) => void,
  ) => (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => {
        const selected = current.skills.includes(skill);

        return (
          <button
            key={skill}
            type="button"
            aria-pressed={selected}
            onClick={() => update(toggleSkill(current, skill))}
            className={[
              "min-h-11 min-w-11 rounded-full border px-3 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg",
              selected
                ? "border-btn bg-btn text-btn-text"
                : "border-line-strong bg-transparent text-fg hover:bg-card-hover",
            ].join(" ")}
          >
            {skill}
          </button>
        );
      })}
    </div>
  );

  const renderControls = (
    current: PeopleFiltersProps["value"],
    update: (next: PeopleFiltersProps["value"]) => void,
    searchValue: string,
    onSearchChange: (next: string) => void,
  ) => (
    <div className="space-y-5">
      <div className="min-w-0 flex-1">
        <Input
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          maxLength={80}
          placeholder="Search people"
          aria-label="Search people by name"
          leftIcon={<Search size={18} />}
        />
      </div>

      <div className="w-full">
        <Select
          aria-label="Filter by batch"
          value={current.batch ?? ""}
          onChange={(event) =>
            update({ ...current, batch: event.target.value })
          }
        >
          <option value="">All batches</option>
          {batches.map((batch) => (
            <option key={batch} value={batch}>
              {batch}
            </option>
          ))}
        </Select>
      </div>

      <div className="w-full">
        <Select
          aria-label="Filter by role"
          value={current.role ?? ""}
          onChange={(event) =>
            update({ ...current, role: event.target.value })
          }
        >
          <option value="">All roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </Select>
      </div>

      <div className="w-full">
        <p className="mb-2 text-sm font-medium text-fg">
          Filter by skills
        </p>
        {renderSkillChips(current, update)}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Desktop filters */}
      <div className="hidden space-y-4 md:block">
        <div className="flex flex-wrap items-start gap-3">
          <div className="min-w-[220px] flex-1">
            <Input
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              maxLength={80}
              placeholder="Search people"
              aria-label="Search people by name"
              leftIcon={<Search size={18} />}
            />
          </div>

          <div className="w-40">
            <Select
              aria-label="Filter by batch"
              value={value.batch ?? ""}
              onChange={(event) =>
                onChange({ ...value, batch: event.target.value })
              }
            >
              <option value="">All batches</option>
              {batches.map((batch) => (
                <option key={batch} value={batch}>
                  {batch}
                </option>
              ))}
            </Select>
          </div>

          <div className="w-40">
            <Select
              aria-label="Filter by role"
              value={value.role ?? ""}
              onChange={(event) =>
                onChange({ ...value, role: event.target.value })
              }
            >
              <option value="">All roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-fg">
            Filter by skills
          </p>
          {renderSkillChips(value, onChange)}
        </div>
      </div>

      {/* Mobile filter button */}
      <div className="md:hidden">
        <Button
          type="button"
          variant="secondary"
          leftIcon={<SlidersHorizontal size={18} />}
          onClick={() => {
            setDraft(value);
            setSheetOpen(true);
          }}
        >
          Filters
          {activeCount > 0 && (
            <span className="ml-1 rounded-full bg-btn px-2 py-0.5 text-xs text-btn-text">
              {activeCount}
            </span>
          )}
        </Button>
      </div>

      {/* Active filter chips */}
      {activeCount > 0 && (
        <div
          className="flex flex-wrap items-center gap-2"
          aria-label="Active filters"
        >
          {value.q && (
            <button
              type="button"
              onClick={() => removeFilter("q")}
              aria-label="Remove filter Search"
              className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-line-strong bg-card px-3 text-sm text-fg"
            >
              Search: {value.q}
              <X size={14} aria-hidden="true" />
            </button>
          )}

          {value.batch && (
            <button
              type="button"
              onClick={() => removeFilter("batch")}
              aria-label="Remove filter Batch"
              className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-line-strong bg-card px-3 text-sm text-fg"
            >
              {value.batch}
              <X size={14} aria-hidden="true" />
            </button>
          )}

          {value.role && (
            <button
              type="button"
              onClick={() => removeFilter("role")}
              aria-label="Remove filter Role"
              className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-line-strong bg-card px-3 text-sm text-fg"
            >
              {value.role}
              <X size={14} aria-hidden="true" />
            </button>
          )}

          {value.skills.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => removeFilter("skill", skill)}
              aria-label={`Remove filter ${skill}`}
              className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-line-strong bg-card px-3 text-sm text-fg"
            >
              {skill}
              <X size={14} aria-hidden="true" />
            </button>
          ))}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearFilters}
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Mobile filter sheet */}
      <Modal
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="People filters"
        description="Choose the filters you want to apply."
        variant="sheet"
        size="md"
        footer={
          <>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                const emptyValue = {
                  batch: "",
                  role: "",
                  skills: [],
                  q: "",
                };
                setDraft(emptyValue);
              }}
            >
              Clear
            </Button>

            <Button type="button" onClick={handleApply}>
              Apply filters
              {draftActiveCount > 0 && ` (${draftActiveCount})`}
            </Button>
          </>
        }
      >
        {renderControls(
          draft,
          setDraft,
          draft.q ?? "",
          (next) => setDraft({ ...draft, q: next }),
        )}
      </Modal>
    </div>
  );
}
