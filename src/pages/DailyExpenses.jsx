
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

import {
  fetchExpenses,
  selectTotalExpenses,
} from "../redux/expensesSlice";

import { auth } from "../firebase";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import PremiumButton from "../components/PremiumButton";

function DailyExpenses() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userId = useSelector((state) => state.auth.userId);

  const loading = useSelector(
    (state) => state.expenses.loading
  );

  const error = useSelector(
    (state) => state.expenses.error
  );

  const totalExpenses = useSelector(selectTotalExpenses);

  useEffect(() => {
    if (userId) {
      dispatch(fetchExpenses(userId));
    }
  }, [dispatch, userId]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* SINGLE HEADER */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex justify-between items-center">

          <h1 className="text-xl font-bold text-slate-800">
            Daily Expense Tracker
          </h1>

          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
          >
            Logout
          </button>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        <div className="max-w-5xl mx-auto">

          {/* ADD EXPENSE */}
          <ExpenseForm />

          {/* TOTAL EXPENSES */}
          <div className="max-w-2xl mx-auto mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
              Total Expenses
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-3">
              ₹{totalExpenses.toFixed(2)}
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Total amount recorded in your expense tracker.
            </p>

          </div>

          {/* PREMIUM SECTION */}
          <PremiumButton />

          {/* LOADING */}
          {loading && (
            <p className="text-center text-blue-600 font-medium mt-8">
              Loading expenses...
            </p>
          )}

          {/* ERROR */}
          {error && (
            <div className="max-w-2xl mx-auto mt-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
              {error}
            </div>
          )}

          {/* EXPENSE LIST */}
          {!loading && <ExpenseList />}

        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-sm text-slate-400 py-6 border-t border-slate-200 bg-white mt-10">
        © 2027 Daily Expense Tracker. All rights reserved.
      </footer>

    </div>
  );
}

export default DailyExpenses;
