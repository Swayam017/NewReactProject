
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { useAuth } from "../context/AuthContext";
import { auth, db } from "../firebase";
import { sendEmailVerificationLink } from "../services/profileService";

function Welcome() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Email verification states
  const [emailVerified, setEmailVerified] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState("");
  const [verificationError, setVerificationError] = useState("");

  // Check profile status from Firestore
  
useEffect(() => {
  let isMounted = true;

  const checkProfile = async () => {
    if (!user) return;

    try {
      setError("");

      const profileRef = doc(db, "users", user.uid);
      const profileSnap = await getDoc(profileRef);

      if (!isMounted) return;

      if (profileSnap.exists()) {
        setProfileComplete(
          profileSnap.data().profileComplete === true
        );
      } else {
        setProfileComplete(false);
      }
    } catch (err) {
      console.error("Profile check error:", err);

      if (isMounted) {
        setError("Unable to load your profile. Please try again.");
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  checkProfile();

  return () => {
    isMounted = false;
  };
}, [user]);

  // Refresh email verification status from Firebase
  const refreshEmailVerification = useCallback(async () => {
    try {
      if (!auth.currentUser) return;

      await auth.currentUser.reload();

      const verified = auth.currentUser.emailVerified;
      setEmailVerified(verified);

      if (verified) {
        setVerificationMessage(
          "Your email address has been successfully verified!"
        );
        setVerificationError("");
      }

      return verified;
    } catch (err) {
      console.error("Verification status error:", err);
      setVerificationError(
        "Unable to check verification status. Please try again."
      );
    }
  }, []);

  // Check verification status when dashboard loads

useEffect(() => {
  let isMounted = true;

  const checkVerification = async () => {
    if (!user) return;

    try {
      await auth.currentUser?.reload();

      if (!isMounted || !auth.currentUser) return;

      setEmailVerified(auth.currentUser.emailVerified);
    } catch (err) {
      console.error("Initial verification check error:", err);
    }
  };

  checkVerification();

  return () => {
    isMounted = false;
  };
}, [user]);


  // Automatically refresh when user returns to this tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refreshEmailVerification();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [refreshEmailVerification]);

  // Send verification email
  const handleVerifyEmail = async () => {
    setSendingVerification(true);
    setVerificationMessage("");
    setVerificationError("");

    try {
      const email = await sendEmailVerificationLink();

      setVerificationMessage(
        `A verification link has been sent to ${email}. Please check your email and click the link to verify your account.`
      );
    } catch (err) {
      console.error("Email verification error:", err);

      setVerificationError(
        err.message || "Unable to send verification email. Please try again."
      );
    } finally {
      setSendingVerification(false);
    }
  };

  // Manually check verification status
  const checkEmailVerification = async () => {
    setVerificationMessage("");
    setVerificationError("");

    const verified = await refreshEmailVerification();

    if (verified === false) {
      setVerificationError(
        "Your email is not verified yet. Please check your inbox and click the verification link."
      );
    }
  };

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
                Your profile is incomplete.{" "}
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

            {/* Logged-in account */}
            <div className="mt-8 w-full max-w-md bg-gray-50 border border-gray-200 rounded-xl p-5">

              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">
                Logged in account
              </p>

              <p className="text-gray-700 font-medium break-all">
                {user?.email}
              </p>

            </div>

            {/* EMAIL VERIFICATION SECTION */}
            <div className="mt-6 w-full max-w-md border border-gray-200 rounded-xl p-6 text-left">

              {emailVerified ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-green-600">✓</span>

                    <div>
                      <h3 className="font-semibold text-green-800">
                        Email verified!
                      </h3>

                      <p className="text-sm text-green-700 mt-1">
                        Your email address has been successfully verified.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-gray-800">
                    Verify your email address
                  </h3>

                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    Your email address is not verified yet.
                    Click the button below to receive a verification link.
                  </p>

                  <button
                    onClick={handleVerifyEmail}
                    disabled={sendingVerification}
                    className="mt-5 w-full bg-[#b87979] hover:bg-[#a76565] disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-lg transition"
                  >
                    {sendingVerification
                      ? "Sending verification email..."
                      : "Verify Email"}
                  </button>

                  <button
                    onClick={checkEmailVerification}
                    className="mt-3 w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-6 py-3 rounded-lg transition"
                  >
                    I've verified my email — Check status
                  </button>
                </>
              )}

              {/* Success message */}
              {verificationMessage && (
                <div className="mt-4 bg-green-50 border border-green-200 text-green-700 text-sm p-4 rounded-lg">
                  {verificationMessage}
                </div>
              )}

              {/* Error message */}
              {verificationError && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-sm p-4 rounded-lg">
                  {verificationError}
                </div>
              )}

            </div>

            {/* INCOMPLETE PROFILE */}
            {!profileComplete && (
              <div className="mt-8 w-full max-w-md bg-[#fbf3f3] border border-[#ead4d4] rounded-xl p-6 text-left">

                <h3 className="text-lg font-bold text-gray-800">
                  Complete your profile
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  Your profile information is incomplete.
                  Please provide the required details to complete your account.
                </p>

                <button
                  onClick={() => navigate("/complete-profile")}
                  className="mt-5 bg-[#b87979] hover:bg-[#a76565] text-white font-semibold px-6 py-3 rounded-lg transition"
                >
                  Complete Profile →
                </button>

              </div>
            )}

            {/* COMPLETED PROFILE */}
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

            {/* LOGOUT */}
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
