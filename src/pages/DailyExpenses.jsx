
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  "Food",
  "Petrol",
  "Salary",
  "Shopping",
  "Travel",
  "Bills",
  "Health",
  "Entertainment",
  "Education",
  "Other",
];

function DailyExpenses() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");

  const handleAddExpense = (e) => {
    e.preventDefault();
    setError("");

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid expense amount.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter an expense description.");
      return;
    }

    if (!category) {
      setError("Please select an expense category.");
      return;
    }

    const newExpense = {
      id: crypto.randomUUID(),
      amount: Number(amount),
      description: description.trim(),
      category,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setExpenses((prev) => [newExpense, ...prev]);

    // Clear the form after adding
    setAmount("");
    setDescription("");
    setCategory("");
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const getCategoryStyle = (selectedCategory) => {
    const styles = {
      Food: "bg-orange-50 text-orange-700",
      Petrol: "bg-purple-50 text-purple-700",
      Salary: "bg-green-50 text-green-700",
      Shopping: "bg-pink-50 text-pink-700",
      Travel: "bg-cyan-50 text-cyan-700",
      Bills: "bg-yellow-50 text-yellow-700",
      Health: "bg-red-50 text-red-700",
      Entertainment: "bg-indigo-50 text-indigo-700",
      Education: "bg-blue-50 text-blue-700",
      Other: "bg-slate-100 text-slate-700",
    };

    return styles[selectedCategory] || styles.Other;
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <Link to="/welcome" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              M
            </div>

            <span className="text-xl font-bold text-slate-800">
              MyWebLink
            </span>
          </Link>

          <Link
            to="/welcome"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
          >
            ← Back to Dashboard
          </Link>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10">

        {/* PAGE TITLE */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            Expense Tracker
          </p>

          <h1 className="text-3xl font-bold text-slate-800">
            Daily Expenses
          </h1>

          <p className="text-slate-500 mt-2">
            Keep track of where your money goes.
          </p>
        </div>

        {/* TOTAL EXPENSE CARD */}
        <div className="bg-blue-600 rounded-2xl p-6 sm:p-8 text-white mb-8 shadow-lg shadow-blue-200">

          <p className="text-sm text-blue-100 font-medium">
            Total Expenses Added
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            {formatCurrency(totalExpenses)}
          </h2>

          <p className="text-sm text-blue-100 mt-3">
            {expenses.length} {expenses.length === 1 ? "expense" : "expenses"} recorded in this session
          </p>

        </div>

        {/* ADD EXPENSE FORM */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">

          <div className="px-6 sm:px-8 py-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800">
              Add New Expense
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter the details of your spending below.
            </p>
          </div>

          <form
            onSubmit={handleAddExpense}
            className="p-6 sm:p-8"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* AMOUNT */}
              <div>
                <label
                  htmlFor="amount"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Amount (₹)
                </label>

                <input
                  id="amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount spent"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* CATEGORY */}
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
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select a category</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Expense Description
                </label>

                <input
                  id="description"
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Example: Lunch with friends, monthly fuel..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="mt-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* ADD BUTTON */}
            <div className="mt-7 flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-sm shadow-blue-200"
              >
                + Add Expense
              </button>
            </div>

          </form>
        </div>

        {/* EXPENSE LIST */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Recent Expenses
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Your added expenses appear here.
              </p>
            </div>

            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
              {expenses.length} entries
            </span>
          </div>

          {expenses.length === 0 ? (

            /* EMPTY STATE */
            <div className="px-6 py-14 text-center">

              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                ₹
              </div>

              <h3 className="text-slate-800 font-semibold">
                No expenses added yet
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Add your first expense using the form above.
              </p>

            </div>

          ) : (

            <div className="divide-y divide-slate-100">

              {expenses.map((expense) => (

                <div
                  key={expense.id}
                  className="px-6 sm:px-8 py-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                >

                  <div className="flex items-start gap-4 min-w-0">

                    <div className="w-11 h-11 shrink-0 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                      ₹
                    </div>

                    <div className="min-w-0">

                      <h3 className="font-semibold text-slate-800 truncate">
                        {expense.description}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 mt-2">

                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full ${getCategoryStyle(expense.category)}`}
                        >
                          {expense.category}
                        </span>

                        <span className="text-xs text-slate-400">
                          {expense.date}
                        </span>

                      </div>

                    </div>
                  </div>

                  <p className="font-bold text-slate-800 whitespace-nowrap">
                    - {formatCurrency(expense.amount)}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-400 py-6">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default DailyExpenses;
