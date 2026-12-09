
import "./login.css";
import { useState } from "react";
import { signIn, signOut } from "../lib/auth";
import { isActiveSuperAdmin } from "../lib/profile";

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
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
          // Preserve the original authentication error.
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

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <h1>MONIXA</h1>
          <p>Technologies</p>
        </div>

        <h2>Super Admin Login</h2>

        <p className="login-subtitle">
          Sign in to manage your MONIXA platform.
        </p>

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
        </form>

        <p className="login-footer">
          MONIXA POS · Smart Retail. Simplified Business.
        </p>
      </section>
    </main>
  );
}
