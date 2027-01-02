
import { useSelector } from "react-redux";

import {
  selectTotalExpenses,
  selectIsPremiumEligible,
} from "../redux/expensesSlice";

function PremiumButton() {
  const totalExpenses = useSelector(selectTotalExpenses);
  const isEligible = useSelector(selectIsPremiumEligible);

  if (!isEligible) return null;

  return (
    <div className="max-w-5xl mx-auto mt-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 p-6 sm:p-8 text-white shadow-lg">
        <div className="relative z-10">
          <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide mb-4">
            PREMIUM ELIGIBLE
          </span>

          <h3 className="text-2xl font-bold">
            Congratulations! 🎉
          </h3>

          <p className="text-indigo-100 mt-2 max-w-lg">
            Your total expenses have exceeded ₹10,000.
            You are now eligible to activate Premium.
          </p>

          <p className="text-3xl font-bold mt-5">
            ₹{totalExpenses.toFixed(2)}
          </p>

          <button
            onClick={() => alert("Premium activated!")}
            className="mt-6 bg-white text-indigo-700 hover:bg-indigo-50 px-6 py-3 rounded-lg font-bold shadow transition"
          >
            Activate Premium →
          </button>
        </div>

        <div className="absolute -right-10 -bottom-16 w-64 h-64 rounded-full bg-white/10" />
        <div className="absolute right-20 -top-20 w-40 h-40 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

export default PremiumButton;
