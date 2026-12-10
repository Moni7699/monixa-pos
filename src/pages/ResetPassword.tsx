
import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./login.css";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update password."
      );
    } finally {
      setLoading(false);
    }
  }

  async function goToLogin() {
    if (supabase) {
      await supabase.auth.signOut();
    }

    window.location.href = "/";
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <h1>MONIXA</h1>
          <p>Technologies</p>
        </div>

        {success ? (
          <>
            <h2>Password Updated</h2>
            <p className="login-subtitle">
              Your password has been changed successfully.
            </p>
            <button type="button" onClick={goToLogin}>
              Go to Login
            </button>
          </>
        ) : (
          <>
            <h2>Create New Password</h2>

            <p className="login-subtitle">
              Enter and confirm your new password.
            </p>

            <form onSubmit={handleReset}>
              <label htmlFor="new-password">
                New Password
              </label>

              <input
                id="new-password"
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <label htmlFor="confirm-password">
                Confirm New Password
              </label>

              <input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                autoComplete="new-password"
                required
              />

              {error && (
                <p className="login-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </>
        )}

        <p className="login-footer">
          MONIXA POS · Smart Retail. Simplified Business.
        </p>
      </section>
    </main>
  );
}
