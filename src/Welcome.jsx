
import "./index.css";

function Welcome() {
  return (
    <div className="welcome-page">
      <div className="welcome-card">
        <div className="welcome-icon">✓</div>

        <h1>Welcome!</h1>

        <p>
          You have successfully logged in.
          We're glad to have you here!
        </p>

        <button onClick={() => window.location.href = "/login"}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Welcome;
