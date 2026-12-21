
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      console.log("User has successfully signed up.");

      setSuccess("Account created successfully!");

      setEmail("");
      setPassword("");
      setConfirmPassword("");

    } catch (err) {
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("Email is already registered. Please login.");
          break;

        case "auth/invalid-email":
          setError("Please enter a valid email.");
          break;

        case "auth/weak-password":
          setError("Please choose a stronger password.");
          break;

        case "auth/network-request-failed":
          setError("Network error. Please try again.");
          break;

        default:
          setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormFilled =
    email.trim() !== "" &&
    password !== "" &&
    confirmPassword !== "";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* Navbar */}
      <nav className="w-full px-6 md:px-12 py-5 flex items-center justify-between bg-white shadow-sm">

        <Link to="/" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
            A
          </span>

          <span className="text-xl font-bold text-slate-800">
            MyWebLink
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <a href="#features" className="hover:text-blue-600">Products</a>
          <a href="#about" className="hover:text-blue-600">About Us</a>
        </div>

        <Link
          to="/login"
          className="text-blue-600 font-semibold hover:text-blue-700"
        >
          Login
        </Link>

      </nav>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">

          {/* Left Section */}
          <div className="space-y-6">

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest">
              GET STARTED TODAY
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
              Join us and
              <br />
              <span className="text-blue-600">
                create your account.
              </span>
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed max-w-md">
              Create your account to get started.
              Sign up today and enjoy a simple and
              seamless experience.
            </p>

            <div className="flex items-center gap-3 pt-4">

              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center">
                  👤
                </div>

                <div className="w-10 h-10 rounded-full bg-purple-200 border-2 border-white flex items-center justify-center">
                  👤
                </div>

                <div className="w-10 h-10 rounded-full bg-orange-200 border-2 border-white flex items-center justify-center">
                  👤
                </div>
              </div>

              <p className="text-sm text-slate-500">
                Join our community today
              </p>

            </div>

          </div>

          {/* Signup Form */}
          <div className="w-full max-w-md mx-auto">

            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-7 md:p-9">

              <div className="mb-7">
                <h2 className="text-3xl font-bold text-slate-800">
                  Sign Up
                </h2>

                <p className="text-slate-500 mt-2">
                  Create your new account
                </p>
              </div>

              <form onSubmit={handleSignup} className="space-y-5">

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Minimum 6 characters
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
                    {error}
                  </div>
                )}

                {/* Success Message */}
                {success && (
                  <div className="bg-green-50 border border-green-200 text-green-600 text-sm p-3 rounded-lg">
                    {success}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!isFormFilled || loading}
                  className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-lg transition hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-md shadow-blue-200"
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>

              </form>

              {/* Login Link */}
              <div className="text-center text-sm text-slate-500 mt-7">
                Already have an account?

                <Link
                  to="/login"
                  className="text-blue-600 font-semibold ml-1 hover:underline"
                >
                  Login
                </Link>
              </div>

            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-slate-400 py-6 border-t border-slate-200 bg-white">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default Signup;
