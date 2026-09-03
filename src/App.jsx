import React, { useEffect, useState } from "react";
import { onAuthStateChanged, isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { auth, firebaseConfigured } from "./lib/firebase";
import Auth, { EMAIL_STORAGE_KEY } from "./components/Auth";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [needsEmailPrompt, setNeedsEmailPrompt] = useState(false);
  const [promptEmail, setPromptEmail] = useState("");
  const [completingError, setCompletingError] = useState("");

  useEffect(() => {
    if (!firebaseConfigured) {
      setChecking(false);
      return;
    }

    async function completeSignInIfNeeded() {
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let storedEmail = window.localStorage.getItem(EMAIL_STORAGE_KEY);
        if (!storedEmail) {
          setNeedsEmailPrompt(true);
          return;
        }
        try {
          await signInWithEmailLink(auth, storedEmail, window.location.href);
          window.localStorage.removeItem(EMAIL_STORAGE_KEY);
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (err) {
          setCompletingError(err.message);
        }
      }
    }

    completeSignInIfNeeded();

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setChecking(false);
    });
    return () => unsubscribe();
  }, []);

  async function handleConfirmEmail(e) {
    e.preventDefault();
    try {
      await signInWithEmailLink(auth, promptEmail, window.location.href);
      window.history.replaceState({}, document.title, window.location.pathname);
      setNeedsEmailPrompt(false);
    } catch (err) {
      setCompletingError(err.message);
    }
  }

  if (!firebaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-6">
        <div className="max-w-md rounded-2xl p-6 bg-surface border border-border font-sans text-sm text-ink">
          <div className="font-display text-lg mb-3">Firebase isn't configured yet</div>
          <p className="text-dim mb-3">
            Copy <code className="text-amber">.env.example</code> to <code className="text-amber">.env</code>, add
            your Firebase web app config, then restart the dev server (or set the same variables in your
            host's environment settings for a deployed build).
          </p>
          <p className="text-dim">See README.md for the full setup steps, including Firestore rules.</p>
        </div>
      </div>
    );
  }

  if (needsEmailPrompt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-6">
        <form
          onSubmit={handleConfirmEmail}
          className="max-w-sm w-full rounded-2xl p-6 bg-surface border border-border font-sans text-sm"
        >
          <div className="font-display text-lg text-ink mb-2">Confirm your email</div>
          <p className="text-dim mb-4">
            Please confirm the email you used to request this sign-in link.
          </p>
          <input
            type="email"
            required
            value={promptEmail}
            onChange={(e) => setPromptEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg p-2.5 mb-3 bg-surface2 border border-border text-ink outline-none"
          />
          <button type="submit" className="w-full py-2.5 rounded-lg font-medium bg-amber text-bg">
            Confirm & sign in
          </button>
          {completingError && <div className="text-coral text-xs mt-3">{completingError}</div>}
        </form>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg text-dim font-sans text-sm">
        Loading…
      </div>
    );
  }

  return user ? <Dashboard user={user} /> : <Auth />;
}
