
import "./login.css";
import { useState } from "react";
import {
  signIn,
  signOut,
  requestPasswordReset
} from "../lib/auth";
import { isActiveSuperAdmin } from "../lib/profile";

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [forgotMode, setForgotMode] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    let signedIn = false;

    try {
      await signIn(email.trim(), password);
      signedIn = true;

      const allowed = await isActiveSuperAdmin();

      if (!allowed) {
        throw new Error("Super Admin access denied.");
      }

      onLoginSuccess();
    } catch (err) {
      if (signedIn) {
        try {
          await signOut();
        } catch {
          // Preserve original error.
        }
      }

      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await requestPasswordReset(email);
      setMessage(
        "If this email is registered, a password reset link has been sent. Please check your inbox."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send reset email."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <h1>MONIXA</h1>
          <p>Technologies</p>
        </div>

        <h2>
          {forgotMode ? "Reset Password" : "Super Admin Login"}
        </h2>

        <p className="login-subtitle">
          {forgotMode
            ? "Enter your admin email to receive a password reset link."
            : "Sign in to manage your MONIXA platform."}
        </p>

        {forgotMode ? (
          <form onSubmit={handleForgotPassword}>
            <label htmlFor="admin-email">Email Address</label>

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            {message && (
              <p role="status" style={{ color: "#16a34a", fontSize: "13px" }}>
                {message}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setError("");
                setMessage("");
              }}
              style={{
                marginTop: "12px",
                background: "transparent",
                color: "#e8bd48",
                border: "1px solid #e8bd48"
              }}
            >
              Back to Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <label htmlFor="admin-email">Email Address</label>

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="admin-password">Password</label>

            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForgotMode(true);
                setError("");
                setMessage("");
              }}
              style={{
                marginTop: "14px",
                background: "transparent",
                color: "#e8bd48",
                border: "none",
                cursor: "pointer"
              }}
            >
              Forgot Password?
            </button>
          </form>
        )}

        <p className="login-footer">
          MONIXA POS · Smart Retail. Simplified Business.
        </p>
      </section>
    </main>
  );
}
