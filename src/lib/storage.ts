import { Expense } from "@/types/expense";

const STORAGE_KEY = "expense_tracker_data";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    console.error("Failed to save expenses to localStorage");
  }
}

export function generateId(): string {
  return `expense_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
