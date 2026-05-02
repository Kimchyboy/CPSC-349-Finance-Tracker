import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function SpendingPieChart({ transactions }) {
  const [selectedMonth, setSelectedMonth] = useState("");

  const COLORS = {
    Food: "#f97316",
    Transportation: "#3b82f6",
    Housing: "#a855f7",
    Entertainment: "#ec4899",
    Subscription: "#f4b400",
    Other: "#6b7280",
  };

  const ALL_CATEGORIES = Object.keys(COLORS);

  const filteredTransactions = selectedMonth
    ? transactions.filter((t) => t.date.startsWith(selectedMonth))
    : transactions;

  const data = ALL_CATEGORIES.map((category) => {
    const total = filteredTransactions
      .filter((t) => t.category === category && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    return {
      name: category,
      value: total,
      color: COLORS[category],
    };
  }).filter((item) => item.value > 0);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 w-full shadow-sm">
      <div className="grid grid-cols-3">
        <h2 className="font-semibold text-gray-700 pb-2 col-span-2">
          Spending Distribution
        </h2>

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="font-semibold w-full mb-2 px-5 rounded-lg border-gray-300 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-200 focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)] transition-all duration-200 hover:cursor-pointer"
        />
      </div>

      {data.length === 0 ? (
        <p className="text-sm text-gray-500 mt-4">No spending data yet.</p>
      ) : (
        <div className="w-full h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default SpendingPieChart;