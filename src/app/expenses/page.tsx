"use client";

import { useExpenses } from "@/hooks/useExpenses";
import Navbar from "@/components/Navbar";
import ExpenseList from "@/components/ExpenseList";
import { exportToCSV } from "@/lib/utils";
import { Download, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function ExpensesPage() {
  const { expenses, isLoaded, updateExpense, deleteExpense, deleteMultiple } = useExpenses();

  if (!isLoaded) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Expenses</h1>
            <p className="text-sm text-gray-500 mt-1">
              {expenses.length} total expense{expenses.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {expenses.length > 0 && (
              <button onClick={() => exportToCSV(expenses)} className="btn-secondary">
                <Download size={15} />
                Export All
              </button>
            )}
            <Link href="/add" className="btn-primary">
              <PlusCircle size={15} />
              Add Expense
            </Link>
          </div>
        </div>

        {/* List */}
        <ExpenseList
          expenses={expenses}
          onUpdate={updateExpense}
          onDelete={deleteExpense}
          onDeleteMultiple={deleteMultiple}
        />
      </main>
    </div>
  );
}
