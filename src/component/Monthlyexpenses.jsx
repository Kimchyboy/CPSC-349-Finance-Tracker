import { useState } from "react";


function Monthlyexpense({ transactions }) {
    const [selectedMonth, setSelectedMonth] = useState("")

  const colors = {
    Food: "bg-orange-500",
    Transportation: "bg-blue-500",
    Housing: "bg-purple-500",
    Entertainment: "bg-pink-500",
    Subscription: "bg-yellow-500",
    Other: "bg-gray-500",
  };

  const ALL_CATEGORIES = [
    "Food",
    "Transportation",
    "Housing",
    "Entertainment",
    "Subscription",
    "Other",
  ];


  const filteredTransactions = selectedMonth
  ? transactions.filter((t) => t.date.startsWith(selectedMonth))
  : transactions;

  const expenses = filteredTransactions.filter((t) => t.amount < 0);

  const totalExpense = expenses.reduce(
    (acc, t) => acc + Math.abs(t.amount),
    0
  );

  const categoryTotals = ALL_CATEGORIES.reduce((acc, category) => {
    acc[category] = 0;
    return acc;
  }, {});

  expenses.forEach((t) => {
    if (categoryTotals[t.category] !== undefined) {
      categoryTotals[t.category] += Math.abs(t.amount);
    }
  });


  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 w-full shadow-sm">

      <div className="grid grid-cols-3">
        <h2 className="font-semibold text-grey-700 pb-2 col-span-2">
            Monthly Expenses Breakdown
        </h2>
            <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="font-semibold w-full mb-2 px-5 rounded-lg border-gray-300 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-200 focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)] transition-all duration-200 hover:cursor-pointer"
            />
      </div>  
      <div className="flex h-2 rounded-full overflow-hidden mb-1 bg-gray-200">
        {ALL_CATEGORIES.map((category) => {
          const amount = categoryTotals[category];
          const width = totalExpense ? (amount / totalExpense) * 100 : 0;

          return (
            <div
              key={category}
              className={colors[category] || "bg-gray-300"}
              style={{ width: `${width}%` }}
            />
          );
        })}
      </div>

      <div>
        {ALL_CATEGORIES.map((category) => {
          const amount = categoryTotals[category];

          const percent = totalExpense
            ? ((amount / totalExpense) * 100).toFixed(0)
            : 0;

          return (
            <div
              key={category}
              className="flex items-center justify-between border-b border-gray-200 py-3"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-full ${
                    colors[category] || "bg-gray-300"
                  }`}
                ></span>

                <p className="text-sm font-semibold text-slate-500">
                  {category}
                </p>
              </div>

              <div className="flex gap-3">
                <p className="text-sm text-slate-500 font-semibold">
                  ${amount.toFixed(2)}
                </p>

                <p className="text-sm font-bold text-blue-900">
                  {percent}%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Monthlyexpense;