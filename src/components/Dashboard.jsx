import React, { useEffect, useMemo, useState } from "react";
import { Anchor, Settings as SettingsIcon, LogOut } from "lucide-react";
import { doc, getDoc, setDoc, collection, getDocs, addDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../lib/firebase";
import { daysSince, toDateKey, MILESTONES } from "../lib/dates";
import MilestoneTrail from "./MilestoneTrail";
import Metrics from "./Metrics";
import CheckIn from "./CheckIn";
import History from "./History";
import Notes from "./Notes";
import Settings from "./Settings";

const DEFAULT_PROFILE = {
  start_date: toDateKey(new Date()),
  currency: "KES",
  cost_per_day: 0,
  minutes_per_day: 0,
};

export default function Dashboard({ user }) {
  const userId = user.uid;
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [entriesByDate, setEntriesByDate] = useState({});
  const [notes, setNotes] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadData() {
    setLoading(true);

    const profileRef = doc(db, "profiles", userId);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {
      setProfile(profileSnap.data());
    } else {
      await setDoc(profileRef, DEFAULT_PROFILE);
      setProfile(DEFAULT_PROFILE);
    }

    const checkinsRef = collection(db, "users", userId, "checkins");
    const checkinsSnap = await getDocs(checkinsRef);
    const map = {};
    checkinsSnap.forEach((d) => {
      map[d.id] = d.data();
    });
    setEntriesByDate(map);

    const notesRef = collection(db, "users", userId, "notes");
    const notesSnap = await getDocs(notesRef);
    const notesList = [];
    notesSnap.forEach((d) => {
      notesList.push({ id: d.id, ...d.data() });
    });
    setNotes(notesList);

    setLoading(false);
  }

  async function saveProfile(updated) {
    const profileRef = doc(db, "profiles", userId);
    await setDoc(profileRef, updated);
    setProfile(updated);
    setShowSettings(false);
  }

  async function saveCheckIn({ mood, urge, note }) {
    const dateKey = toDateKey(new Date());
    const payload = { mood, urge, note };
    const checkinRef = doc(db, "users", userId, "checkins", dateKey);
    await setDoc(checkinRef, payload);
    setEntriesByDate((prev) => ({ ...prev, [dateKey]: payload }));
  }

  async function saveNote(text) {
    const notesRef = collection(db, "users", userId, "notes");
    const payload = { text, createdAt: Date.now() };
    const docRef = await addDoc(notesRef, payload);
    setNotes((prev) => [...prev, { id: docRef.id, ...payload }]);
  }

  const days = useMemo(() => daysSince(profile.start_date), [profile.start_date]);
  const nextMilestone = MILESTONES.find((m) => m.days > days) || null;
  const moneySaved = Math.max(0, days * (Number(profile.cost_per_day) || 0));
  const minutesSaved = Math.max(0, days * (Number(profile.minutes_per_day) || 0));
  const hoursSaved = Math.floor(minutesSaved / 60);
  const todayKey = toDateKey(new Date());

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg text-dim font-sans text-sm">
        Loading your progress…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-ink font-sans">
      <div className="max-w-3xl mx-auto px-5 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Anchor size={20} className="text-teal" />
            <span className="font-mono text-xs tracking-widest uppercase text-dim">Steady</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-full bg-surface border border-border"
            >
              <SettingsIcon size={16} className="text-dim" />
            </button>
            <button
              onClick={() => signOut(auth)}
              className="p-2 rounded-full bg-surface border border-border"
            >
              <LogOut size={16} className="text-dim" />
            </button>
          </div>
        </div>

        <div className="mb-10">
          <div className="font-mono text-xs uppercase tracking-widest mb-2 text-dim">
            Steady since{" "}
            {new Date(profile.start_date + "T00:00:00").toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-display font-semibold text-ink" style={{ fontSize: "88px", lineHeight: 1 }}>
              {days}
            </span>
            <span className="font-display text-2xl text-teal">{days === 1 ? "day" : "days"}</span>
          </div>
          {nextMilestone && (
            <div className="font-sans text-sm mt-2 text-dim">
              {nextMilestone.days - days} {nextMilestone.days - days === 1 ? "day" : "days"} to{" "}
              <span className="text-amber">{nextMilestone.label}</span>
            </div>
          )}
        </div>

        <div className="mb-10">
          <MilestoneTrail days={days} />
        </div>

        <Metrics days={days} moneySaved={moneySaved} hoursSaved={hoursSaved} currency={profile.currency} />

        <CheckIn todayEntry={entriesByDate[todayKey]} onSave={saveCheckIn} />

        <Notes notes={notes} onAdd={saveNote} />

        <History entriesByDate={entriesByDate} />
      </div>

      {showSettings && (
        <Settings profile={profile} onSave={saveProfile} onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}
