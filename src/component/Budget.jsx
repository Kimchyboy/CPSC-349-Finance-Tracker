
import CurrencyInput from "react-currency-input-field";

function Budget({ income, setIncome, categories, setCategories }) {
  const incomeNumber = Number(income || 0);

  const totalPercent = Object.values(categories).reduce(
    (sum, cat) => sum + cat.percent,
    0
  );

  function handleSliderChange(category, value) {
    const newValue = Number(value);
  
    const currentTotal = Object.entries(categories).reduce((sum, [key, cat]) => {
      if (key === category) return sum; // exclude current slider
      return sum + cat.percent;
    }, 0);
  
    // max allowed for this slider
    const maxAllowed = 100 - currentTotal;
  
    // cap the value instead of blocking
    const finalValue = Math.min(newValue, maxAllowed);
  
    setCategories({
      ...categories,
      [category]: {
        ...categories[category],
        percent: finalValue,
      },
    });
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm w-full h-full">
      <h2 className=" font-semibold pb-4 text-gray-700 ">Monthly Budget</h2>

      {/* Income Input */}
      <CurrencyInput
        prefix="$"
        decimalsLimit={2}
        allowNegativeValue={false}
        value={income}
        onValueChange={(value) => setIncome(value || "")}
        placeholder="$0.00"
        className="w-full p-1 rounded-lg border border-gray-300 outline-none"
      />

      {/* Total % */}
      <p
        className={`mb-4 text-gray-400${
          totalPercent > 100 ? "text-red-500" : "text-gray-600 font-semibold"
        }`}
      >
        Total Allocation: {totalPercent}%
      </p>

      {/* Sliders */}
      {Object.entries(categories).map(([category, data]) => {
        const amount = (incomeNumber * data.percent) / 100;

        return (
          <div key={category} className="mb-1">
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: data.color }}
                ></span>
                <p className="text-gray-600 font-medium">{category}</p>
              </div>

              <p className="text-gray-500 text-sm font-semibold">
                {data.percent}% / ${amount.toFixed(2)}
              </p>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={data.percent}
              onChange={(e) =>
                handleSliderChange(category, e.target.value)
              }
              className="w-full "
              style={{
                background: `linear-gradient(to right, #6366f1 ${data.percent}%, #e5e7eb ${data.percent}%)`
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default Budget;