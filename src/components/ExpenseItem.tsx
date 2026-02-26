"use client";

import { useState } from "react";
import { Expense, ExpenseFormData } from "@/types/expense";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/types/expense";
import { Pencil, Trash2, Check, X } from "lucide-react";
import ExpenseForm from "./ExpenseForm";

interface Props {
  expense: Expense;
  onUpdate: (id: string, data: ExpenseFormData) => void;
  onDelete: (id: string) => void;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function ExpenseItem({ expense, onUpdate, onDelete, isSelected, onSelect }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function handleUpdate(data: ExpenseFormData) {
    onUpdate(expense.id, data);
    setIsEditing(false);
  }

  function handleDelete() {
    if (showDeleteConfirm) {
      onDelete(expense.id);
    } else {
      setShowDeleteConfirm(true);
    }
  }

  const color = CATEGORY_COLORS[expense.category];
  const icon = CATEGORY_ICONS[expense.category];

  if (isEditing) {
    return (
      <div className="card p-4 border-l-4" style={{ borderLeftColor: color }}>
        <p className="text-sm font-medium text-gray-700 mb-3">Edit Expense</p>
        <ExpenseForm
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
          initialData={expense}
          isEditing
        />
      </div>
    );
  }

  return (
    <div
      className={`card p-4 flex items-center gap-3 group transition-all hover:shadow-md border-l-4 ${
        isSelected ? "ring-2 ring-blue-400 ring-offset-1" : ""
      }`}
      style={{ borderLeftColor: color }}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => onSelect(expense.id)}
        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 flex-shrink-0"
        aria-label="Select expense"
      />

      {/* Category Icon */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0"
        style={{ backgroundColor: `${color}20` }}
      >
        {icon}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{expense.description}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {expense.category}
          </span>
          <span className="text-xs text-gray-400">{formatDate(expense.date)}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-gray-900">{formatCurrency(expense.amount)}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        {showDeleteConfirm ? (
          <>
            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              title="Confirm delete"
            >
              <Check size={14} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="p-1.5 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors"
              title="Cancel"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              title="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
