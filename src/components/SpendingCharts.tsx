"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { Expense } from "@/types/expense";
import { getCategoryTotals, getMonthlyTrends, formatCurrency } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/types/expense";

interface Props {
  expenses: Expense[];
}

export default function SpendingCharts({ expenses }: Props) {
  const categoryData = getCategoryTotals(expenses);
  const monthlyData = getMonthlyTrends(expenses);

  if (expenses.length === 0) {
    return (
      <div className="card p-12 text-center">
        <p className="text-4xl mb-3">📊</p>
        <p className="text-lg font-medium text-gray-700">No data to display</p>
        <p className="text-sm text-gray-400 mt-1">Add some expenses to see charts</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pie Chart */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={50}
              paddingAngle={3}
              label={({ category, percent }) =>
                `${category} ${(percent * 100).toFixed(0)}%`
              }
              labelLine={false}
            >
              {categoryData.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={CATEGORY_COLORS[entry.category]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [formatCurrency(value), "Amount"]}
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="mt-2 space-y-1.5">
          {categoryData.map((item) => (
            <div key={item.category} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[item.category] }}
                />
                <span className="text-gray-600">{item.category}</span>
                <span className="text-gray-400 text-xs">({item.count})</span>
              </div>
              <span className="font-medium text-gray-800">{formatCurrency(item.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bar Chart — Monthly Trends */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Spending Trend</h3>
        {monthlyData.length < 2 ? (
          <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
            Add expenses from multiple months to see trends
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#6b7280" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6b7280" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                formatter={(value: number) => [formatCurrency(value), "Spending"]}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
                cursor={{ fill: "#eff6ff" }}
              />
              <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
