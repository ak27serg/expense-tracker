"use client";

import { FilterState, CATEGORIES, Category } from "@/types/expense";
import { Search, X, SlidersHorizontal } from "lucide-react";

interface Props {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
}

export default function FilterBar({ filters, onChange, resultCount }: Props) {
  function update(patch: Partial<FilterState>) {
    onChange({ ...filters, ...patch });
  }

  function clearAll() {
    onChange({ startDate: "", endDate: "", category: "All", searchQuery: "" });
  }

  const hasActive =
    filters.startDate || filters.endDate || filters.category !== "All" || filters.searchQuery;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
          <input
            type="text"
            placeholder="Search expenses..."
            className="input pl-9"
            value={filters.searchQuery}
            onChange={(e) => update({ searchQuery: e.target.value })}
          />
        </div>

        {/* Category */}
        <select
          className="input"
          value={filters.category}
          onChange={(e) => update({ category: e.target.value as Category | "All" })}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Date Range */}
        <div className="flex gap-2">
          <input
            type="date"
            className="input text-xs flex-1"
            placeholder="From"
            value={filters.startDate}
            onChange={(e) => update({ startDate: e.target.value })}
            title="Start date"
          />
          <input
            type="date"
            className="input text-xs flex-1"
            placeholder="To"
            value={filters.endDate}
            min={filters.startDate}
            onChange={(e) => update({ endDate: e.target.value })}
            title="End date"
          />
        </div>
      </div>

      {/* Results count + clear */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span className="flex items-center gap-1.5">
          <SlidersHorizontal size={13} />
          {resultCount} result{resultCount !== 1 ? "s" : ""}
          {hasActive && " (filtered)"}
        </span>
        {hasActive && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs font-medium"
          >
            <X size={12} />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
