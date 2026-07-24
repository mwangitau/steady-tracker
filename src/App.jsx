import React, { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "./lib/supabase";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!supabaseConfigured) {
      setChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-6">
        <div className="max-w-md rounded-2xl p-6 bg-surface border border-border font-sans text-sm text-ink">
          <div className="font-display text-lg mb-3">Supabase isn't configured yet</div>
          <p className="text-dim mb-3">
            Copy <code className="text-amber">.env.example</code> to <code className="text-amber">.env</code>, add
            your Supabase project URL and anon key, then restart the dev server (or set the same
            variables in your host's environment settings for a deployed build).
          </p>
          <p className="text-dim">See README.md for the full setup steps, including the database schema.</p>
        </div>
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

  return session ? <Dashboard session={session} /> : <Auth />;
}
