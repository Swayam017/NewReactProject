
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  addExpense,
  getExpenses,
} from "../services/expenseService";

function DailyExpenses() {
  const { user } = useAuth();

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [expenses, setExpenses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    "Food",
    "Petrol",
    "Salary",
    "Shopping",
    "Travel",
    "Medical",
    "Education",
    "Bills",
    "Entertainment",
    "Other",
  ];

  // Fetch previously saved expenses when page loads
  useEffect(() => {
    let isMounted = true;

    const fetchExpenses = async () => {
      if (!user?.uid) {
        setLoading(false);
        return;
      }

      try {
        setError("");

        const savedExpenses = await getExpenses(user.uid);

        if (isMounted) {
          setExpenses(savedExpenses);
        }
      } catch (err) {
        console.error("Fetch expenses error:", err);

        if (isMounted) {
          setError("Unable to load expenses. Please refresh and try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchExpenses();

    return () => {
      isMounted = false;
    };
  }, [user]);

  // Add new expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!amount || !description.trim() || !category) {
      setError("Please fill in all the fields.");
      return;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (!user?.uid) {
      setError("You must be logged in to add an expense.");
      return;
    }

    try {
      setSaving(true);

      const expenseData = {
        amount: Number(amount),
        description: description.trim(),
        category,
      };

      // Wait for Firebase to successfully save the expense
      const savedExpense = await addExpense(
        user.uid,
        expenseData
      );

      // Update the screen only after successful database write
      setExpenses((prevExpenses) => [
        savedExpense,
        ...prevExpenses,
      ]);

      setAmount("");
      setDescription("");
      setCategory("");

      setSuccess("Expense added successfully!");

    } catch (err) {
      console.error("Add expense error:", err);

      setError(
        "Unable to save your expense. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Daily Expenses
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Track and manage your daily spending.
            </p>
          </div>

          <Link
            to="/welcome"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← Back to Dashboard
          </Link>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10">

        {/* PAGE HEADING */}
        <div className="mb-8">

          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            Expense Tracker
          </p>

          <h2 className="text-3xl font-bold text-slate-800">
            Manage Your Expenses
          </h2>

          <p className="text-slate-500 mt-2">
            Add your expenses and keep track of where your money goes.
          </p>

        </div>

        {/* ADD EXPENSE FORM */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

          <h3 className="text-xl font-bold text-slate-800 mb-6">
            Add New Expense
          </h3>

          <form onSubmit={handleAddExpense}>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* AMOUNT */}
              <div>
                <label
                  htmlFor="amount"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Amount Spent (₹)
                </label>

                <input
                  id="amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={saving}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                />
              </div>

              {/* DESCRIPTION */}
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
                  placeholder="What did you spend on?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={saving}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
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
                  disabled={saving}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                >
                  <option value="">Select Category</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="mt-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="mt-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={saving}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-sm shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  Saving...
                </>
              ) : (
                "+ Add Expense"
              )}
            </button>

          </form>
        </div>

        {/* EXPENSE LIST */}
        <div className="mt-10">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">

            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Your Expenses
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                {expenses.length} expense(s) added
              </p>
            </div>

            {/* TOTAL */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-3">

              <p className="text-xs font-semibold text-slate-500 uppercase">
                Total Expenses
              </p>

              <p className="text-2xl font-bold text-blue-700 mt-1">
                ₹{totalExpenses.toFixed(2)}
              </p>

            </div>

          </div>

          {/* LOADING */}
          {loading ? (

            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">

              <div className="w-9 h-9 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>

              <p className="text-slate-500 font-medium">
                Loading your expenses...
              </p>

            </div>

          ) : expenses.length === 0 ? (

            /* EMPTY STATE */
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">

              <div className="text-4xl mb-3 text-blue-600">
                ₹
              </div>

              <h4 className="font-semibold text-slate-700">
                No expenses added yet
              </h4>

              <p className="text-sm text-slate-500 mt-2">
                Add your first expense using the form above.
              </p>

            </div>

          ) : (

            /* EXPENSE CARDS */
            <div className="space-y-4">

              {expenses.map((expense) => (

                <div
                  key={expense.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold">
                      ₹
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-800">
                        {expense.description}
                      </h4>

                      <div className="flex flex-wrap items-center gap-2 mt-2">

                        <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
                          {expense.category}
                        </span>

                        <span className="text-xs text-slate-400">
                          {expense.createdAt?.toDate
                            ? expense.createdAt.toDate().toLocaleDateString()
                            : "Recently added"}
                        </span>

                      </div>
                    </div>

                  </div>

                  <p className="text-lg font-bold text-slate-800">
                    ₹{Number(expense.amount).toFixed(2)}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

      {/* FOOTER */}
      <footer className="text-center text-sm text-slate-400 py-6 border-t border-slate-200 bg-white">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default DailyExpenses;
