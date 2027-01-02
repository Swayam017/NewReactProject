
import { useSelector, useDispatch } from "react-redux";

import {
  selectTotalExpenses,
  selectIsPremiumEligible,
} from "../redux/expensesSlice";

import {
  activatePremium,
  toggleTheme,
} from "../redux/themeSlice";

import { downloadExpensesCSV } from "../utils/downloadExpensesCSV";

function PremiumButton() {
  const dispatch = useDispatch();

  const totalExpenses = useSelector(selectTotalExpenses);
  const isEligible = useSelector(selectIsPremiumEligible);

  const isPremium = useSelector(
    (state) => state.theme.isPremium
  );

  const isDark = useSelector(
    (state) => state.theme.isDark
  );

  // Get all expenses from Redux
  const expenses = useSelector(
    (state) => state.expenses.expenses
  );

  const handleActivatePremium = () => {
    dispatch(activatePremium());
  };

  // Keep Premium features available after activation
  if (!isEligible && !isPremium) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto mt-8">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 p-6 sm:p-8 text-white shadow-lg">

        {!isPremium ? (
          <>
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-4">
              PREMIUM ELIGIBLE
            </span>

            <h3 className="text-2xl font-bold">
              Congratulations! 🎉
            </h3>

            <p className="text-indigo-100 mt-2">
              Your total expenses have exceeded ₹10,000.
              You are eligible to activate Premium.
            </p>

            <h2 className="text-3xl font-bold mt-5">
              ₹{totalExpenses.toFixed(2)}
            </h2>

            <button
              onClick={handleActivatePremium}
              className="mt-6 bg-white text-indigo-700 hover:bg-indigo-50 px-6 py-3 rounded-lg font-bold shadow transition"
            >
              Activate Premium →
            </button>
          </>
        ) : (
          <>
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-4">
              PREMIUM ACTIVE
            </span>

            <h3 className="text-2xl font-bold">
              Welcome to Premium! 🎉
            </h3>

            <p className="text-indigo-100 mt-2">
              You now have access to dark mode and expense downloads.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">

              <button
                onClick={() => dispatch(toggleTheme())}
                className="bg-white text-indigo-700 hover:bg-indigo-50 px-5 py-3 rounded-lg font-bold transition"
              >
                {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>

              <button
                onClick={() => downloadExpensesCSV(expenses)}
                className="bg-indigo-950 hover:bg-indigo-900 text-white px-5 py-3 rounded-lg font-bold transition"
              >
                ↓ Download Expenses CSV
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PremiumButton;
