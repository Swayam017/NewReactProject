
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  addExpense,
  getExpenses,
  deleteExpense,
  updateExpense,
} from "../services/expenseService";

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

const initialForm = {
  amount: "",
  description: "",
  category: "",
};

function DailyExpenses() {
  const { user } = useAuth();

  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch expenses when page loads
  useEffect(() => {
    let mounted = true;

    const fetchExpenses = async () => {
      try {
        const data = await getExpenses(user.uid);

        if (mounted) {
          setExpenses(data);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Unable to load expenses.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    if (user?.uid) {
      fetchExpenses();
    }

    return () => {
      mounted = false;
    };
  }, [user]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add new expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!form.amount || Number(form.amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!form.description.trim() || !form.category) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);

      const savedExpense = await addExpense(user.uid, form);

      // Add to UI only after successful database write
      setExpenses((prev) => [savedExpense, ...prev]);

      setForm(initialForm);
      setMessage("Expense added successfully!");
    } catch (err) {
      setError(err.message || "Unable to add expense.");
    } finally {
      setSaving(false);
    }
  };

  // Delete expense
  const handleDelete = async (expenseId) => {
    setMessage("");
    setError("");

    try {
      await deleteExpense(user.uid, expenseId);

      // Remove from UI after successful database deletion
      setExpenses((prev) =>
        prev.filter((expense) => expense.id !== expenseId)
      );

      setMessage("Expense deleted successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete expense.");
    }
  };

  // Start editing an expense
  const handleEdit = (expense) => {
    setEditingId(expense.id);

    setForm({
      amount: String(expense.amount),
      description: expense.description,
      category: expense.category,
    });

    setMessage("");
    setError("");
  };

  // Submit updated expense
  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!form.amount || Number(form.amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!form.description.trim() || !form.category) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);

      await updateExpense(user.uid, editingId, form);

      // Update UI after successful database update
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === editingId
            ? {
                ...expense,
                amount: Number(form.amount),
                description: form.description.trim(),
                category: form.category,
              }
            : expense
        )
      );

      setEditingId(null);
      setForm(initialForm);

      setMessage("Expense updated successfully!");
    } catch (err) {
      setError(err.message || "Unable to update expense.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setMessage("");
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">

      <div className="max-w-3xl mx-auto">

        <Link
          to="/welcome"
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back to Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-5">

          <h1 className="text-2xl font-bold text-slate-800">
            Daily Expenses
          </h1>

          <p className="text-slate-500 mt-1">
            Track and manage your daily expenses.
          </p>

          {/* Expense Form */}
          <form
            onSubmit={editingId ? handleUpdate : handleAddExpense}
            className="mt-6 space-y-4"
          >

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Amount Spent (₹)
              </label>

              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description
              </label>

              <input
                type="text"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter expense description"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
              >
                {saving
                  ? "Please wait..."
                  : editingId
                    ? "Submit Update"
                    : "Add Expense"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

          {/* Messages */}
          {message && (
            <p className="mt-4 text-green-600 font-medium">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-4 text-red-600 font-medium">
              {error}
            </p>
          )}

        </div>

        {/* Expense List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-6">

          <div className="flex justify-between items-center flex-wrap gap-3">

            <h2 className="text-xl font-bold text-slate-800">
              Your Expenses
            </h2>

            <p className="font-bold text-blue-600">
              Total: ₹{totalExpenses.toFixed(2)}
            </p>

          </div>

          {loading ? (
            <p className="text-slate-500 mt-6">
              Loading expenses...
            </p>
          ) : expenses.length === 0 ? (
            <p className="text-slate-500 mt-6">
              No expenses added yet.
            </p>
          ) : (

            <div className="mt-5 space-y-4">

              {expenses.map((expense) => (

                <div
                  key={expense.id}
                  className="border border-slate-200 rounded-xl p-4"
                >

                  <div className="flex justify-between items-start gap-4 flex-wrap">

                    <div>
                      <p className="font-bold text-slate-800">
                        ₹{Number(expense.amount).toFixed(2)}
                      </p>

                      <p className="text-slate-600 mt-1">
                        {expense.description}
                      </p>

                      <span className="inline-block mt-2 text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                        {expense.category}
                      </span>

                      <p className="text-xs text-slate-400 mt-2">
                        {expense.createdAt?.toDate
                          ? expense.createdAt.toDate().toLocaleDateString()
                          : "Recently added"}
                      </p>
                    </div>

                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={() => handleEdit(expense)}
                        disabled={saving}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(expense.id)}
                        disabled={saving}
                        className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default DailyExpenses;
