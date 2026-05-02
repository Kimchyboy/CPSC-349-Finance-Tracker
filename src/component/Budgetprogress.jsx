import { useState } from "react";

function BudgetProgress({ income, categories, transactions }) {
  const [selectedMonth, setSelectedMonth] = useState("");

  const incomeNumber = Number(income || 0);

  const filteredTransactions = selectedMonth
    ? transactions.filter((t) => t.date.startsWith(selectedMonth))
    : transactions;

  const spentByCategory = filteredTransactions.reduce((acc, t) => {
    if (t.amount < 0) {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    }
    return acc;
  }, {});

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 w-full h-full shadow-sm">
      <div className="grid grid-cols-3 mb-4">
        <h2 className="font-semibold text-gray-700 col-span-2">
          Budget Progress
        </h2>

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="font-semibold w-full px-3 rounded-lg border-gray-300 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-200 transition-all duration-200 hover:cursor-pointer"
        />
      </div>

      {Object.entries(categories).map(([category, data]) => {
        const budgetAmount = (incomeNumber * data.percent) / 100;
        const spentAmount = spentByCategory[category] || 0;

        const percentUsed =
          budgetAmount > 0
            ? Math.min((spentAmount / budgetAmount) * 100, 100)
            : 0;

        const overBudget = spentAmount > budgetAmount;

        return (
          <div key={category} className="mb-5">
            <div className="flex justify-between mb-1">
              <p className="text-sm font-semibold text-slate-500">
                {category}
              </p>

              <p
                className={`text-sm font-semibold ${
                  overBudget ? "text-red-500" : "text-slate-500"
                }`}
              >
                ${spentAmount.toFixed(2)} / ${budgetAmount.toFixed(2)}
              </p>
            </div>

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${percentUsed}%`,
                  backgroundColor: overBudget ? "#ef4444" : data.color,
                }}
              ></div>
            </div>

            {overBudget && (
              <p className="text-xs text-red-500 mt-1">
                Over budget by ${(spentAmount - budgetAmount).toFixed(2)}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default BudgetProgress;