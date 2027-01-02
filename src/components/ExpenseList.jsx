
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeExpense,
  editExpense,
} from "../redux/expensesSlice";

const categories = [
  "Food",
  "Petrol",
  "Salary",
  "Shopping",
  "Travel",
  "Other",
];

const categoryStyles = {
  Food: "bg-orange-100 text-orange-700",
  Petrol: "bg-yellow-100 text-yellow-700",
  Salary: "bg-green-100 text-green-700",
  Shopping: "bg-purple-100 text-purple-700",
  Travel: "bg-blue-100 text-blue-700",
  Other: "bg-slate-100 text-slate-700",
};

function ExpenseList() {
  const dispatch = useDispatch();

  const expenses = useSelector(
    (state) => state.expenses.expenses
  );

  const userId = useSelector((state) => state.auth.userId);

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    amount: "",
    description: "",
    category: "Food",
  });

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const startEditing = (expense) => {
    setEditingId(expense.id);

    setEditData({
      amount: String(expense.amount),
      description: expense.description,
      category: expense.category,
    });
  };

  const handleUpdate = async (expenseId) => {
    if (
      !editData.amount ||
      Number(editData.amount) <= 0 ||
      !editData.description.trim()
    ) {
      alert("Please enter valid details.");
      return;
    }

    try {
      setSaving(true);

      await dispatch(
        editExpense({
          uid: userId,
          expenseId,
          expenseData: {
            ...editData,
            amount: Number(editData.amount),
            description: editData.description.trim(),
          },
        })
      ).unwrap();

      setEditingId(null);
    } catch (error) {
      alert(error || "Unable to update expense.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (expenseId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(expenseId);

      await dispatch(
        removeExpense({
          uid: userId,
          expenseId,
        })
      ).unwrap();
    } catch (error) {
      alert(error || "Unable to delete expense.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="w-full max-w-5xl mx-auto mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Your Expenses
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            View and manage your spending history.
          </p>
        </div>

        <span className="text-sm font-semibold bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
          {expenses.length} {expenses.length === 1 ? "Expense" : "Expenses"}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <div className="text-4xl mb-3">₹</div>
          <h3 className="text-lg font-semibold text-slate-700">
            No expenses yet
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            Add your first expense using the form above.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              {editingId === expense.id ? (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg text-slate-800">
                    Edit Expense
                  </h3>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Amount (₹)
                    </label>

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={editData.amount}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          amount: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Description
                    </label>

                    <input
                      type="text"
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          description: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Category
                    </label>

                    <select
                      value={editData.category}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleUpdate(expense.id)}
                      disabled={saving}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-5 py-2.5 rounded-lg font-semibold transition"
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      disabled={saving}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-lg font-semibold transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl font-bold">
                      ₹
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">
                        {expense.description}
                      </h3>

                      <span
                        className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                          categoryStyles[expense.category] ||
                          categoryStyles.Other
                        }`}
                      >
                        {expense.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-3">
                    <p className="text-xl font-bold text-slate-800">
                      ₹{Number(expense.amount).toFixed(2)}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(expense)}
                        className="px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(expense.id)}
                        disabled={deletingId === expense.id}
                        className="px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 disabled:opacity-50 rounded-lg transition"
                      >
                        {deletingId === expense.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
