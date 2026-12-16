
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import "./index.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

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

  const isFormFilled =
    email.trim() !== "" && password !== "";

  return (
    <div className="login-page">

      <div className="blue-shape"></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">A</span>
          <span>MyWebLink</span>
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#features">Products</a>
          <a href="#about">About Us</a>
        </div>
      </nav>

      {/* Login Content */}
      <main className="login-content">

        <div className="login-intro">
          <span className="welcome-tag">
            WELCOME BACK
          </span>

          <h1>
            Good to see
            <br />
            <span>you again!</span>
          </h1>

          <p>
            Log in to your account and continue
            where you left off. We're happy
            to have you back.
          </p>
        </div>

        <div className="login-wrapper">

          <form className="login-form" onSubmit={handleLogin}>

            <div className="form-heading">
              <h2>Login</h2>
              <p>Enter your credentials to continue</p>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {success && (
              <div className="success-message">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={!isFormFilled || loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="signup-box">
            Don't have an account?
            <a href="/signup"> Sign Up</a>
          </div>

        </div>
      </main>

      <footer className="login-footer">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default Login;
