import { Expense, Category, FilterState } from "@/types/expense";
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from "date-fns";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "MMM d, yyyy");
  } catch {
    return dateStr;
  }
}

export function getTotalAmount(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getMonthlyTotal(expenses: Expense[]): number {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  return expenses
    .filter((e) => {
      try {
        const date = parseISO(e.date);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      } catch {
        return false;
      }
    })
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getTopCategory(expenses: Expense[]): { category: Category; amount: number } | null {
  if (expenses.length === 0) return null;
  const totals = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    },
    {} as Record<string, number>
  );
  const top = Object.entries(totals).sort(([, a], [, b]) => b - a)[0];
  return top ? { category: top[0] as Category, amount: top[1] } : null;
}

export function getCategoryTotals(expenses: Expense[]): { category: Category; amount: number; count: number }[] {
  const totals = expenses.reduce(
    (acc, e) => {
      if (!acc[e.category]) acc[e.category] = { amount: 0, count: 0 };
      acc[e.category].amount += e.amount;
      acc[e.category].count += 1;
      return acc;
    },
    {} as Record<string, { amount: number; count: number }>
  );
  return Object.entries(totals)
    .map(([category, data]) => ({ category: category as Category, ...data }))
    .sort((a, b) => b.amount - a.amount);
}

export function getMonthlyTrends(expenses: Expense[]): { month: string; amount: number }[] {
  const trends = expenses.reduce(
    (acc, e) => {
      try {
        const month = format(parseISO(e.date), "MMM yyyy");
        acc[month] = (acc[month] || 0) + e.amount;
      } catch {
        // skip invalid dates
      }
      return acc;
    },
    {} as Record<string, number>
  );
  return Object.entries(trends)
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => {
      const dateA = new Date(a.month);
      const dateB = new Date(b.month);
      return dateA.getTime() - dateB.getTime();
    });
}

export function filterExpenses(expenses: Expense[], filters: FilterState): Expense[] {
  return expenses.filter((expense) => {
    if (filters.category !== "All" && expense.category !== filters.category) return false;

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      if (
        !expense.description.toLowerCase().includes(query) &&
        !expense.category.toLowerCase().includes(query)
      )
        return false;
    }

    if (filters.startDate) {
      try {
        const expDate = parseISO(expense.date);
        const startDate = parseISO(filters.startDate);
        if (expDate < startDate) return false;
      } catch {
        // skip
      }
    }

    if (filters.endDate) {
      try {
        const expDate = parseISO(expense.date);
        const endDate = parseISO(filters.endDate);
        if (expDate > endDate) return false;
      } catch {
        // skip
      }
    }

    return true;
  });
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ["Date", "Amount", "Category", "Description"];
  const rows = expenses.map((e) => [
    e.date,
    e.amount.toFixed(2),
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses_${format(new Date(), "yyyy-MM-dd")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
