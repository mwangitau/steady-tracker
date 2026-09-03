import React, { useState } from "react";
import { Anchor } from "lucide-react";
import { sendSignInLinkToEmail } from "firebase/auth";
import { auth } from "../lib/firebase";

export const EMAIL_STORAGE_KEY = "steady:emailForSignIn";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setErrorMsg("");
    try {
      await sendSignInLinkToEmail(auth, email, {
        url: window.location.origin,
        handleCodeInApp: true,
      });
      window.localStorage.setItem(EMAIL_STORAGE_KEY, email);
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-bg">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 justify-center mb-8">
          <Anchor size={22} className="text-teal" />
          <span className="font-mono text-xs tracking-widest uppercase text-dim">Steady</span>
        </div>

        <div className="rounded-2xl p-6 bg-surface border border-border">
          <div className="font-display text-xl text-ink mb-1">Welcome</div>
          <div className="font-sans text-sm text-dim mb-6">
            Sign in with your email. No password — we'll send you a one-time link.
          </div>

          {status === "sent" ? (
            <div className="font-sans text-sm text-teal">
              Check your inbox at <span className="text-ink">{email}</span> for a sign-in link.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg p-2.5 font-sans text-sm mb-3 bg-surface2 border border-border text-ink outline-none"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-2.5 rounded-lg font-sans text-sm font-medium bg-amber text-bg disabled:opacity-60"
              >
                {status === "sending" ? "Sending link…" : "Send sign-in link"}
              </button>
              {status === "error" && (
                <div className="font-sans text-xs text-coral mt-3">{errorMsg}</div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
