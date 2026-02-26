"use client";

import { useState } from "react";
import { Expense, ExpenseFormData, FilterState } from "@/types/expense";
import { filterExpenses, exportToCSV } from "@/lib/utils";
import FilterBar from "./FilterBar";
import ExpenseItem from "./ExpenseItem";
import { Download, Trash2, ChevronDown } from "lucide-react";

interface Props {
  expenses: Expense[];
  onUpdate: (id: string, data: ExpenseFormData) => void;
  onDelete: (id: string) => void;
  onDeleteMultiple: (ids: string[]) => void;
}

const PAGE_SIZE = 20;

export default function ExpenseList({ expenses, onUpdate, onDelete, onDeleteMultiple }: Props) {
  const [filters, setFilters] = useState<FilterState>({
    startDate: "",
    endDate: "",
    category: "All",
    searchQuery: "",
  });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = filterExpenses(expenses, filters).sort((a, b) => {
    const mult = sortDir === "desc" ? -1 : 1;
    if (sortBy === "date") return mult * (a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
    return mult * (a.amount - b.amount);
  });

  const paged = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = filtered.length > paged.length;

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selected.size === paged.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paged.map((e) => e.id)));
    }
  }

  function handleDeleteSelected() {
    onDeleteMultiple(Array.from(selected));
    setSelected(new Set());
  }

  function handleSort(field: "date" | "amount") {
    if (sortBy === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortDir("desc");
    }
    setPage(1);
  }

  const sortIndicator = (field: "date" | "amount") => {
    if (sortBy !== field) return null;
    return sortDir === "desc" ? " ↓" : " ↑";
  };

  if (expenses.length === 0) {
    return (
      <div className="card p-12 text-center">
        <p className="text-4xl mb-3">📋</p>
        <p className="text-lg font-medium text-gray-700">No expenses yet</p>
        <p className="text-sm text-gray-400 mt-1">Add your first expense to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <FilterBar
        filters={filters}
        onChange={(f) => {
          setFilters(f);
          setPage(1);
          setSelected(new Set());
        }}
        resultCount={filtered.length}
      />

      {/* Bulk actions bar */}
      {selected.size > 0 && (
        <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-blue-700">
            {selected.size} item{selected.size !== 1 ? "s" : ""} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportToCSV(paged.filter((e) => selected.has(e.id)))}
              className="btn-secondary text-xs px-3 py-1.5"
            >
              <Download size={13} />
              Export selected
            </button>
            <button onClick={handleDeleteSelected} className="btn-danger text-xs px-3 py-1.5">
              <Trash2 size={13} />
              Delete selected
            </button>
          </div>
        </div>
      )}

      {/* Sort + select all header */}
      <div className="flex items-center justify-between text-xs text-gray-500 px-1">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={paged.length > 0 && selected.size === paged.length}
            onChange={toggleSelectAll}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          Select all
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSort("date")}
            className={`font-medium transition-colors ${sortBy === "date" ? "text-blue-600" : "hover:text-gray-700"}`}
          >
            Date{sortIndicator("date")}
          </button>
          <button
            onClick={() => handleSort("amount")}
            className={`font-medium transition-colors ${sortBy === "amount" ? "text-blue-600" : "hover:text-gray-700"}`}
          >
            Amount{sortIndicator("amount")}
          </button>
          <button
            onClick={() => exportToCSV(filtered)}
            className="flex items-center gap-1 font-medium text-gray-500 hover:text-gray-700 transition-colors"
          >
            <Download size={12} />
            Export CSV
          </button>
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-2xl mb-2">🔍</p>
          <p className="text-sm text-gray-500">No expenses match your filters</p>
        </div>
      ) : (
        <div className="space-y-2">
          {paged.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onUpdate={onUpdate}
              onDelete={onDelete}
              isSelected={selected.has(expense.id)}
              onSelect={toggleSelect}
            />
          ))}

          {hasMore && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="w-full btn-secondary gap-2 py-3 text-sm"
            >
              <ChevronDown size={15} />
              Load more ({filtered.length - paged.length} remaining)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
