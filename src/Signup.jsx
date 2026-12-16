
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import "./index.css";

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
    <div className="signup-page">
      <div className="blue-shape"></div>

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

      <main className="signup-content">
        <div className="signup-intro">
          <span className="welcome-tag">GET STARTED TODAY</span>

          <h1>
            Join us and
            <br />
            <span>create your account.</span>
          </h1>

          <p>
            Create your account to get started.
            Sign up today and enjoy a simple and
            seamless experience.
          </p>
        </div>

        <div className="signup-wrapper">
          <form className="signup-form" onSubmit={handleSignup}>
            <div className="form-heading">
              <h2>Sign Up</h2>
              <p>Create your new account</p>
            </div>

            <div className="form-group">
              <label>Email</label>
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

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            {success && (
              <div className="success-message">{success}</div>
            )}

            <button
              type="submit"
              disabled={!isFormFilled || loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

          </form>

          <div className="login-box">
            Have an account?
            <a href="/login"> Login</a>
          </div>
        </div>
      </main>

      <footer className="signup-footer">
        © 2026 MyWebLink. All rights reserved.
      </footer>
    </div>
  );
}

export default Signup;
