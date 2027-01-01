import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      console.log("User has successfully logged in.");
      console.log("Logged in user:", userCredential.user);

      navigate("/welcome");

    } catch (err) {
      console.error("Login error:", err);

      switch (err.code) {
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/user-not-found":
          setError("No account found with this email.");
          break;

        case "auth/wrong-password":
        case "auth/invalid-credential":
          setError("Incorrect email or password.");
          break;

        case "auth/user-disabled":
          setError("This account has been disabled.");
          break;

        case "auth/network-request-failed":
          setError("Network error. Please try again.");
          break;

        default:
          setError("Login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  const isFormFilled = email.trim() !== "" && password !== "";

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
          to="/signup"
          className="text-blue-600 font-semibold hover:text-blue-700"
        >
          Sign Up
        </Link>

      </nav>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">

          {/* Left Section */}
          <div className="space-y-6">

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest">
              WELCOME BACK
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
              Good to see
              <br />
              <span className="text-blue-600">
                you again!
              </span>
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed max-w-md">
              Log in to your account and continue
              where you left off. We're happy
              to have you back.
            </p>

          </div>

          {/* Login Form */}
          <div className="w-full max-w-md mx-auto">

            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-7 md:p-9">

              <div className="mb-7">
                <h2 className="text-3xl font-bold text-slate-800">
                  Login
                </h2>

                <p className="text-slate-500 mt-2">
                  Enter your credentials to continue
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">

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
                </div>

                <div className="flex justify-end mt-2">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
                >
                  Forgot Password?
                </Link>
              </div>

                {/* Error */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
                    {error}
                  </div>
                )}

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={!isFormFilled || loading}
                  className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-lg transition hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-md shadow-blue-200"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

              </form>

              {/* Signup Link */}
              <div className="text-center text-sm text-slate-500 mt-7">
                Don't have an account?

                <Link
                  to="/signup"
                  className="text-blue-600 font-semibold ml-1 hover:underline"
                >
                  Sign Up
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

export default Login;
