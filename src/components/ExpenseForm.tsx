"use client";

import { useState, useEffect } from "react";
import { Expense, ExpenseFormData, CATEGORIES, Category } from "@/types/expense";
import { format } from "date-fns";
import { Save, X } from "lucide-react";

interface Props {
  onSubmit: (data: ExpenseFormData) => void;
  onCancel?: () => void;
  initialData?: Expense;
  isEditing?: boolean;
}

interface FormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export default function ExpenseForm({ onSubmit, onCancel, initialData, isEditing }: Props) {
  const [form, setForm] = useState<ExpenseFormData>({
    date: format(new Date(), "yyyy-MM-dd"),
    amount: "",
    category: "Food",
    description: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        date: initialData.date,
        amount: initialData.amount.toString(),
        category: initialData.category,
        description: initialData.description,
      });
    }
  }, [initialData]);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.date) errs.date = "Date is required";
    if (!form.amount) {
      errs.amount = "Amount is required";
    } else if (isNaN(parseFloat(form.amount)) || parseFloat(form.amount) <= 0) {
      errs.amount = "Amount must be a positive number";
    } else if (parseFloat(form.amount) > 1_000_000) {
      errs.amount = "Amount seems too large";
    }
    if (!form.category) errs.category = "Category is required";
    if (!form.description.trim()) {
      errs.description = "Description is required";
    } else if (form.description.trim().length < 2) {
      errs.description = "Description must be at least 2 characters";
    }
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 200)); // small UX delay
      onSubmit(form);
      if (!isEditing) {
        setForm({
          date: format(new Date(), "yyyy-MM-dd"),
          amount: "",
          category: "Food",
          description: "",
        });
      }
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(field: keyof ExpenseFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Date */}
        <div>
          <label className="label" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            type="date"
            className={`input ${errors.date ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`}
            value={form.date}
            max={format(new Date(), "yyyy-MM-dd")}
            onChange={(e) => handleChange("date", e.target.value)}
          />
          {errors.date && <p className="error-text">{errors.date}</p>}
        </div>

        {/* Amount */}
        <div>
          <label className="label" htmlFor="amount">
            Amount (USD)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
              $
            </span>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              className={`input pl-6 ${errors.amount ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`}
              value={form.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
            />
          </div>
          {errors.amount && <p className="error-text">{errors.amount}</p>}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="label" htmlFor="category">
          Category
        </label>
        <select
          id="category"
          className={`input ${errors.category ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`}
          value={form.category}
          onChange={(e) => handleChange("category", e.target.value as Category)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <p className="error-text">{errors.category}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <input
          id="description"
          type="text"
          placeholder="What did you spend on?"
          className={`input ${errors.description ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`}
          value={form.description}
          maxLength={200}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        {errors.description && <p className="error-text">{errors.description}</p>}
        <p className="text-xs text-gray-400 mt-1 text-right">{form.description.length}/200</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-1">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          <Save size={14} />
          {isSubmitting ? "Saving..." : isEditing ? "Update Expense" : "Add Expense"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            <X size={14} />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
