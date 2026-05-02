import { useState } from "react";
import CurrencyInput from "react-currency-input-field";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";

function Transinput({ addTransaction, resetTransactions }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("Transportation");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!description || !amount || !date) {
      setError("Please fill in all required fields.");
      return;
    }

    setError("");

    const finalAmount =
      type === "Expense"
        ? -Math.abs(Number(amount))
        : Math.abs(Number(amount));

    const newTransaction = {
      id: Date.now(),
      description,
      category,
      date,
      amount: finalAmount,
    };

    addTransaction(newTransaction);

    // reset fields
    setDescription("");
    setAmount("");
    setCategory("Transportation");
    setDate("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 border border-gray-200 shadow-sm rounded-2xl"
    >
      <div className="mb-3">
        <h2 className="font-semibold text-gray-700 mb-3">
          Add transaction
        </h2>
      </div>

      <input
        maxLength="25"
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={`w-full p-1 rounded-lg border ${
          error && !description ? "border-red-400" : "border-gray-300"
        } outline-none
        focus:border-blue-400
        focus:ring-1 focus:ring-blue-200
        focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)]
        transition-all duration-200 mb-3`}
      />

      <CurrencyInput
        prefix="$"
        decimalsLimit={2}
        decimalScale={2}
        fixedDecimalLength={2}
        allowNegativeValue={false}
        value={amount}
        onValueChange={(value) => setAmount(value || "")}
        placeholder="$0.00"
        className={`w-full p-1 rounded-lg border ${
          error && !amount ? "border-red-400" : "border-gray-300"
        } outline-none
        focus:border-blue-400
        focus:ring-1 focus:ring-blue-200
        focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)]
        transition-all duration-200 mb-3`}
      />

      <div className="grid grid-cols-2 gap-3 mb-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="hover:cursor-pointer w-full p-1 rounded-lg border border-gray-300 outline-none
          focus:border-blue-400
          focus:ring-1 focus:ring-blue-200
          focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)]
          transition-all duration-200"
        >
          <option value="Transportation">Transportation</option>
          <option value="Food">Food</option>
          <option value="Housing">Housing</option>
          <option value="Salary">Salary</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Subscription">Subscription</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setError("");
          }}
          className={`hover:cursor-pointer w-full p-1 rounded-lg border ${
            error && !date ? "border-red-400" : "border-gray-300"
          } outline-none
          focus:border-blue-400
          focus:ring-1 focus:ring-blue-200
          focus:shadow-[0_0_0_2px_rgba(96,165,250,0.25)]
          transition-all duration-200`}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        {/* Expense */}
        <button
          type="button"
          onClick={() => setType("Expense")}
          className={`border w-full p-1 rounded-lg transition-all duration-150 hover:cursor-pointer
          ${
            type === "Expense"
              ? "bg-red-100 border-red-400 text-red-700"
              : "border-gray-300 hover:bg-[#F6F6F6]"
          }
          active:scale-[0.97]`}
        >
          <ReceiptOutlinedIcon /> Expense
        </button>

        {/* Income */}
        <button
          type="button"
          onClick={() => setType("Income")}
          className={`border w-full p-1 rounded-lg transition-all duration-150 hover:cursor-pointer
          ${
            type === "Income"
              ? "bg-green-100 border-green-400 text-green-700"
              : "border-gray-300 hover:bg-[#F6F6F6]"
          }
          active:scale-[0.97]`}
        >
          <PaymentsOutlinedIcon /> Income
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="submit"
          className="hover:cursor-pointer border w-full p-1 border-gray-300 rounded-lg
          hover:bg-[#F6F6F6] transition-all duration-150
          active:scale-[0.97] active:bg-gray-100 active:border-gray-300"
        >
          Add transaction
        </button>

        <button
          onClick={resetTransactions}
          type="button"
          className="hover:cursor-pointer border w-full p-1 border-gray-300 rounded-lg
          hover:bg-[#F6F6F6] transition-all duration-150
          active:scale-[0.97] active:bg-gray-100 active:border-gray-300"
        >
          Reset
        </button>
      </div>

      <div className="mt-2">
        {error && (
          <p className="text-[#D32F2F] text-sm mb-2">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

export default Transinput;