"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useExpenses } from "@/hooks/useExpenses";
import Navbar from "@/components/Navbar";
import ExpenseForm from "@/components/ExpenseForm";
import { ExpenseFormData } from "@/types/expense";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddExpensePage() {
  const router = useRouter();
  const { addExpense } = useExpenses();
  const [lastAdded, setLastAdded] = useState<{ description: string; amount: number } | null>(null);

  function handleSubmit(data: ExpenseFormData) {
    const expense = addExpense(data);
    setLastAdded({ description: expense.description, amount: expense.amount });
    setTimeout(() => setLastAdded(null), 3000);
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/" className="btn-ghost p-1.5">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add Expense</h1>
            <p className="text-sm text-gray-500">Record a new expense</p>
          </div>
        </div>

        {/* Success notification */}
        {lastAdded && (
          <div className="mb-4 flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-green-800 text-sm animate-pulse">
            <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
            <span>
              Added <strong>{lastAdded.description}</strong> for{" "}
              <strong>{formatCurrency(lastAdded.amount)}</strong>
            </span>
          </div>
        )}

        {/* Form Card */}
        <div className="card p-6">
          <ExpenseForm onSubmit={handleSubmit} />
        </div>

        {/* Quick links */}
        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
          <Link href="/expenses" className="hover:text-blue-600 hover:underline">
            View all expenses →
          </Link>
        </div>
      </main>
    </div>
  );
}
