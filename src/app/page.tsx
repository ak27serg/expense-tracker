"use client";

import { useExpenses } from "@/hooks/useExpenses";
import Navbar from "@/components/Navbar";
import SummaryCards from "@/components/SummaryCards";
import SpendingCharts from "@/components/SpendingCharts";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/types/expense";
import { ArrowRight, PlusCircle } from "lucide-react";

export default function DashboardPage() {
  const { expenses, isLoaded } = useExpenses();

  const recentExpenses = expenses.slice(0, 5);

  if (!isLoaded) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto" />
            <p className="mt-3 text-sm text-gray-500">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Your financial overview</p>
          </div>
          <Link href="/add" className="btn-primary">
            <PlusCircle size={16} />
            Add Expense
          </Link>
        </div>

        {/* Summary Cards */}
        <SummaryCards expenses={expenses} />

        {/* Charts */}
        <SpendingCharts expenses={expenses} />

        {/* Recent Expenses */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700">Recent Expenses</h2>
            <Link
              href="/expenses"
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              View all
              <ArrowRight size={12} />
            </Link>
          </div>

          {recentExpenses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-3xl mb-2">📋</p>
              <p className="text-sm text-gray-500">No expenses yet.</p>
              <Link href="/add" className="mt-3 inline-block text-sm text-blue-600 hover:underline">
                Add your first expense →
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {recentExpenses.map((expense) => {
                const color = CATEGORY_COLORS[expense.category];
                const icon = CATEGORY_ICONS[expense.category];
                return (
                  <div
                    key={expense.id}
                    className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      {icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {expense.description}
                      </p>
                      <p className="text-xs text-gray-400">{formatDate(expense.date)}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-gray-800">
                        {formatCurrency(expense.amount)}
                      </p>
                      <p className="text-xs" style={{ color }}>
                        {expense.category}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
