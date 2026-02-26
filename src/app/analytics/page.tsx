"use client";

import { useExpenses } from "@/hooks/useExpenses";
import Navbar from "@/components/Navbar";
import SpendingCharts from "@/components/SpendingCharts";
import SummaryCards from "@/components/SummaryCards";
import {
  getCategoryTotals,
  formatCurrency,
  getMonthlyTrends,
  getTotalAmount,
} from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/types/expense";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function AnalyticsPage() {
  const { expenses, isLoaded } = useExpenses();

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

  const categoryTotals = getCategoryTotals(expenses);
  const monthlyTrends = getMonthlyTrends(expenses);
  const grandTotal = getTotalAmount(expenses);

  // Month-over-month change
  let monthTrend: "up" | "down" | "flat" | null = null;
  let monthChange = 0;
  if (monthlyTrends.length >= 2) {
    const last = monthlyTrends[monthlyTrends.length - 1].amount;
    const prev = monthlyTrends[monthlyTrends.length - 2].amount;
    if (last > prev) { monthTrend = "up"; monthChange = ((last - prev) / prev) * 100; }
    else if (last < prev) { monthTrend = "down"; monthChange = ((prev - last) / prev) * 100; }
    else monthTrend = "flat";
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Understand your spending patterns</p>
        </div>

        {/* Summary */}
        <SummaryCards expenses={expenses} />

        {/* Charts */}
        <SpendingCharts expenses={expenses} />

        {/* Category Breakdown Table */}
        {categoryTotals.length > 0 && (
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Category Breakdown</h3>
            <div className="space-y-3">
              {categoryTotals.map((item) => {
                const pct = grandTotal > 0 ? (item.amount / grandTotal) * 100 : 0;
                const color = CATEGORY_COLORS[item.category];
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span>{CATEGORY_ICONS[item.category]}</span>
                        <span className="text-sm font-medium text-gray-700">
                          {item.category}
                        </span>
                        <span className="text-xs text-gray-400">({item.count} items)</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-gray-800">
                          {formatCurrency(item.amount)}
                        </span>
                        <span className="text-xs text-gray-400 ml-2">
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Month-over-month insight */}
        {monthTrend && (
          <div
            className={`card p-5 border-l-4 ${
              monthTrend === "up"
                ? "border-red-400 bg-red-50"
                : monthTrend === "down"
                ? "border-green-400 bg-green-50"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-3">
              {monthTrend === "up" && <TrendingUp className="text-red-500" size={20} />}
              {monthTrend === "down" && <TrendingDown className="text-green-500" size={20} />}
              {monthTrend === "flat" && <Minus className="text-gray-400" size={20} />}
              <div>
                <p className="text-sm font-semibold text-gray-800">Month-over-Month</p>
                <p className="text-sm text-gray-600">
                  {monthTrend === "up" &&
                    `Spending increased by ${monthChange.toFixed(1)}% compared to last month`}
                  {monthTrend === "down" &&
                    `Great job! Spending decreased by ${monthChange.toFixed(1)}% compared to last month`}
                  {monthTrend === "flat" && "Spending is the same as last month"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Monthly Table */}
        {monthlyTrends.length > 0 && (
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Summary</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 pr-4 text-gray-500 font-medium">Month</th>
                    <th className="text-right py-2 text-gray-500 font-medium">Total Spent</th>
                    <th className="text-right py-2 pl-4 text-gray-500 font-medium">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {[...monthlyTrends].reverse().map((row, i, arr) => {
                    const prev = arr[i + 1];
                    const change = prev ? ((row.amount - prev.amount) / prev.amount) * 100 : null;
                    return (
                      <tr key={row.month} className="border-b border-gray-50 last:border-0">
                        <td className="py-2.5 pr-4 font-medium text-gray-800">{row.month}</td>
                        <td className="py-2.5 text-right text-gray-700">
                          {formatCurrency(row.amount)}
                        </td>
                        <td className="py-2.5 pl-4 text-right">
                          {change !== null ? (
                            <span
                              className={`text-xs font-medium ${
                                change > 0
                                  ? "text-red-500"
                                  : change < 0
                                  ? "text-green-500"
                                  : "text-gray-400"
                              }`}
                            >
                              {change > 0 ? "+" : ""}
                              {change.toFixed(1)}%
                            </span>
                          ) : (
                            <span className="text-xs text-gray-300">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
