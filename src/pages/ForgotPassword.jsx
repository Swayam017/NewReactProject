
import { useState } from "react";
import { Link } from "react-router-dom";

import { sendPasswordResetEmail } from "../services/profileService";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const sentEmail = await sendPasswordResetEmail(email);

      setSuccess(
        `A password reset link has been sent to ${sentEmail}. Please check your inbox and follow the instructions to reset your password.`
      );

    } catch (err) {
      console.error("Password reset error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <Link to="/login" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              M
            </div>

            <span className="text-xl font-bold text-slate-800">
              MyWebLink
            </span>
          </Link>

          <Link
            to="/login"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Back to Login
          </Link>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-md">

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50 p-7 sm:p-9">

            {/* ICON */}
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blue-600"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>

            {/* HEADING */}
            <div className="text-center mb-7">

              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
                Account Recovery
              </p>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                Forgot Password?
              </h1>

              <p className="text-slate-500 text-sm mt-3 leading-6">
                Don't worry! Enter the email address associated with your
                account and we'll send you a link to reset your password.
              </p>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit}>

              <div className="mb-5">

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                  disabled={loading || !!success}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:cursor-not-allowed"
                />

              </div>

              {/* ERROR */}
              {error && (
                <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* SUCCESS */}
              {success && (
                <div className="mb-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm leading-6">
                  <p className="font-semibold mb-1">
                    Password reset email sent!
                  </p>
                  {success}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              {!success && (
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition shadow-sm shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                      Sending...
                    </>
                  ) : (
                    "Send Reset Link"
                  )}
                </button>
              )}

              {/* SEND AGAIN */}
              {success && (
                <button
                  type="button"
                  onClick={() => {
                    setSuccess("");
                    setEmail("");
                  }}
                  className="w-full border border-blue-200 text-blue-600 hover:bg-blue-50 font-semibold py-3 rounded-lg transition"
                >
                  Send to Another Email
                </button>
              )}

            </form>

            {/* BACK TO LOGIN */}
            <div className="text-center mt-7 pt-6 border-t border-slate-100">

              <Link
                to="/login"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                ← Back to Login
              </Link>

            </div>

          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            © 2026 MyWebLink. All rights reserved.
          </p>

        </div>
      </main>
    </div>
  );
}

export default ForgotPassword;
