
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { useAuth } from "../context/AuthContext";
import { auth, db } from "../firebase";

function Welcome() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check profile status from Firestore
  useEffect(() => {
    if (!user) return;

    const checkProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const profileRef = doc(db, "users", user.uid);

        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          setProfileComplete(
            profileSnap.data().profileComplete === true
          );
        } else {
          setProfileComplete(false);
        }

      } catch (err) {
        console.error("Profile check error:", err);
        setError("Unable to load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    checkProfile();
  }, [user]);

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
      setError("Unable to logout. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f7f7] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f7f7]">

      {/* HEADER */}
      <header className="bg-white border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">

          <h1 className="text-lg font-semibold text-gray-700">
            Welcome to Expense Tracker!!!
          </h1>

          {/* Profile status */}
          <div className="bg-[#f4e8e8] rounded-lg px-4 py-2 text-sm">

            {profileComplete ? (
              <span className="text-green-700 font-medium">
                ✓ Your profile is complete.
              </span>
            ) : (
              <span className="text-gray-700">
                Your profile is incomplete.
                {" "}
                <button
                  onClick={() => navigate("/complete-profile")}
                  className="text-rose-700 font-semibold underline underline-offset-2 hover:text-rose-900"
                >
                  Complete now
                </button>
              </span>
            )}

          </div>

        </div>

      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-12">

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 sm:p-12">

          <div className="flex flex-col items-center text-center">

            <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center text-4xl mb-6">
              ✓
            </div>

            <p className="text-sm uppercase tracking-widest text-rose-500 font-semibold mb-3">
              Dashboard
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Welcome back!
            </h2>

            <p className="text-gray-500 mt-3 max-w-md">
              You have successfully logged in.
              We're glad to have you here!
            </p>

            <div className="mt-8 w-full max-w-md bg-gray-50 border border-gray-200 rounded-xl p-5">

              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">
                Logged in account
              </p>

              <p className="text-gray-700 font-medium break-all">
                {user?.email}
              </p>

            </div>

            {!profileComplete && (
              <div className="mt-8 w-full max-w-md bg-[#fbf3f3] border border-[#ead4d4] rounded-xl p-6 text-left">

                <h3 className="text-lg font-bold text-gray-800">
                  Complete your profile
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  Your profile information is incomplete.
                  Please provide the required details to
                  complete your account.
                </p>

                <button
                  onClick={() => navigate("/complete-profile")}
                  className="mt-5 bg-[#b87979] hover:bg-[#a76565] text-white font-semibold px-6 py-3 rounded-lg transition"
                >
                  Complete Profile →
                </button>

              </div>
            )}

            {profileComplete && (
              <div className="mt-8 w-full max-w-md bg-green-50 border border-green-200 rounded-xl p-5 text-left">

                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✓</span>

                  <div>
                    <h3 className="font-semibold text-green-800">
                      Profile completed!
                    </h3>

                    <p className="text-sm text-green-700 mt-1">
                      Your profile information is saved successfully.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/complete-profile")}
                  className="mt-4 text-sm font-semibold text-green-700 underline"
                >
                  View or edit profile
                </button>

              </div>
            )}

            <button
              onClick={handleLogout}
              className="mt-8 border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Logout
            </button>

          </div>
        </div>

      </main>

      <footer className="text-center text-xs text-gray-400 py-6">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default Welcome;
