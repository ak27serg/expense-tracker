"use client";

import { Expense } from "@/types/expense";
import {
  formatCurrency,
  getTotalAmount,
  getMonthlyTotal,
  getTopCategory,
  getCategoryTotals,
} from "@/lib/utils";
import { TrendingUp, Calendar, Tag, Receipt } from "lucide-react";
import { CATEGORY_ICONS } from "@/types/expense";

interface Props {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: Props) {
  const total = getTotalAmount(expenses);
  const monthly = getMonthlyTotal(expenses);
  const topCat = getTopCategory(expenses);
  const avgExpense = expenses.length > 0 ? total / expenses.length : 0;

  const cards = [
    {
      title: "Total Spending",
      value: formatCurrency(total),
      subtitle: `${expenses.length} expense${expenses.length !== 1 ? "s" : ""} total`,
      icon: TrendingUp,
      color: "blue",
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      valueColor: "text-blue-700",
    },
    {
      title: "This Month",
      value: formatCurrency(monthly),
      subtitle: "Current month spending",
      icon: Calendar,
      color: "emerald",
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      valueColor: "text-emerald-700",
    },
    {
      title: "Top Category",
      value: topCat ? `${CATEGORY_ICONS[topCat.category]} ${topCat.category}` : "—",
      subtitle: topCat ? formatCurrency(topCat.amount) : "No expenses yet",
      icon: Tag,
      color: "purple",
      bg: "bg-purple-50",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      valueColor: "text-purple-700",
    },
    {
      title: "Average Expense",
      value: formatCurrency(avgExpense),
      subtitle: "Per transaction",
      icon: Receipt,
      color: "orange",
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      valueColor: "text-orange-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.title} className={`card p-5 ${card.bg} border-0`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                {card.title}
              </p>
              <p className={`text-2xl font-bold mt-1 ${card.valueColor}`}>{card.value}</p>
              <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
            </div>
            <div className={`${card.iconBg} p-2.5 rounded-lg`}>
              <card.icon className={`${card.iconColor}`} size={20} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
