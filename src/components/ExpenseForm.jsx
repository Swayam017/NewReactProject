
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createExpense } from "../redux/expensesSlice";

function ExpenseForm() {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth.userId);

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Food");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0 || !description.trim()) {
      alert("Please enter valid expense details.");
      return;
    }

    if (!userId) {
      alert("Please login again.");
      return;
    }

    try {
      setSubmitting(true);

      await dispatch(
        createExpense({
          uid: userId,
          expenseData: {
            amount: Number(amount),
            description: description.trim(),
            category,
          },
        })
      ).unwrap();

      setAmount("");
      setDescription("");
      setCategory("Food");
    } catch (error) {
      alert(error || "Unable to add expense.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
          Expense management
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-1">
          Add Daily Expense
        </h2>

        <p className="text-sm text-slate-500 mt-2">
          Record your spending and keep track of your daily expenses.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Amount */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-semibold text-slate-700 mb-2"
          >
            Amount (₹)
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
              ₹
            </span>

            <input
              id="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-semibold text-slate-700 mb-2"
          >
            Description
          </label>

          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What did you spend on?"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-slate-700 mb-2"
          >
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="Food">Food</option>
            <option value="Petrol">Petrol</option>
            <option value="Salary">Salary</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg shadow-md transition duration-200"
        >
          {submitting ? "Adding Expense..." : "+ Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
