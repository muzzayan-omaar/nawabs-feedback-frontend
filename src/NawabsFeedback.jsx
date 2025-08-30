import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Phone, Send, Star, User } from "lucide-react";

// Single-file feedback page for Nawabs Group (Uganda)
// - TailwindCSS styling
// - Reads query params: a (agent), n (phone), t (ticket / txn)
// - Posts JSON to /api/feedback
// - Shows success/failed state
//
// Usage: Mount this component at /feedback and visit
//   /feedback?a=LAUREEN&n=755929456&t=79984
// Tailwind is expected to be configured globally.

const RATINGS = [
  { key: 5, label: "Awesome", sub: "Felt like talking to a friend", icon: "😍" },
  { key: 4, label: "Good", sub: "Addressed all my concerns", icon: "😊" },
  { key: 3, label: "Satisfied", sub: "The experience was fine", icon: "🙂" },
  { key: 2, label: "Poor", sub: "Some parts were unclear", icon: "😕" },
  { key: 1, label: "Very Poor", sub: "The experience was frustrating", icon: "😣" },
];

const TAGS = [
  "Food Quality",
  "Service Speed",
  "Staff Courtesy",
  "Cleanliness",
  "Order Accuracy",
  "Value for Money",
];

export default function NawabsFeedback() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const [form, setForm] = useState({
    rating: 0,
    tags: [],
    comments: "",
    name: "",
    phone: params.get("n") || "",
    consent: true,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(""); // "success" | "error" | ""

  const meta = useMemo(
    () => ({
      agent: params.get("a") || "",
      ticket: params.get("t") || "",
    }),
    [params]
  );

  const toggleTag = (tag) => {
    setForm((f) => {
      const exists = f.tags.includes(tag);
      const tags = exists ? f.tags.filter((x) => x !== tag) : [...f.tags, tag];
      return { ...f, tags };
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!form.rating) return alert("Please select a rating.");
  
  setSubmitting(true);
  setStatus("");

  try {
    const payload = {
      rating: form.rating,
      tags: form.tags,
      comments: form.comments?.trim(),
      name: form.name?.trim(),
      phone: form.phone?.trim(),
      consent: !!form.consent,
      agent: meta.agent,
      ticket: meta.ticket,
      submittedAt: new Date().toISOString(),
      source: "nawabs-feedback",
    };

    // 🚀 Simulate submission
    console.log("Feedback payload (simulated):", payload);

    // simulate success after 1s
    await new Promise((res) => setTimeout(res, 1000));
    setStatus("success");
  } catch (err) {
    console.error(err);
    setStatus("error");
  } finally {
    setSubmitting(false);
  }
};


  if (status === "success") {
    return (
      <div className="min-h-screen bg-neutral-50 text-neutral-900 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
            <Check className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-semibold">Thank you for your feedback! 🙏</h1>
          <p className="mt-2 text-neutral-600">
            We appreciate you taking a moment to help Nawabs Group improve.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href="/"
              className="rounded-2xl border px-4 py-3 text-sm hover:bg-neutral-50"
            >
              Back to Home
            </a>
            <a
              href="/feedback"
              className="rounded-2xl bg-black text-white px-4 py-3 text-sm"
            >
              Submit Another
            </a>
          </div>
          <p className="mt-6 text-xs text-neutral-400">Ref: {meta.ticket || "—"} • Agent: {meta.agent || "—"}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="max-w-2xl mx-auto pt-10 px-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-white shadow flex items-center justify-center text-xl">🍽️</div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Feedback</p>
            <h1 className="text-2xl sm:text-3xl font-semibold">Overall Experience</h1>
            <p className="text-sm text-neutral-600">How was your interaction with our team?</p>
          </div>
        </div>
        <div className="mt-3 text-xs text-neutral-500">Agent: <span className="font-medium text-neutral-700">{meta.agent || "—"}</span> • Ref: <span className="font-medium text-neutral-700">{meta.ticket || "—"}</span></div>
      </header>

      {/* Card */}
      <main className="max-w-2xl mx-auto p-6">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {/* Rating */}
          <div>
            <h2 className="text-sm font-medium text-neutral-700">Rate your experience</h2>
            <p className="text-xs text-neutral-500">Choose one that best describes it</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RATINGS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, rating: r.key }))}
                  className={`rounded-2xl border p-4 text-left transition shadow-sm hover:shadow ${
                    form.rating === r.key
                      ? "border-black ring-2 ring-black"
                      : "border-neutral-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden>{r.icon}</span>
                    <div>
                      <div className="font-medium">{r.label}</div>
                      <div className="text-xs text-neutral-500">{r.sub}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-neutral-700">What stood out?</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full border text-sm ${
                    form.tags.includes(tag)
                      ? "border-black bg-black text-white"
                      : "border-neutral-300 hover:border-neutral-400"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="mt-8">
            <label className="text-sm font-medium text-neutral-700">Any comments?</label>
            <textarea
              value={form.comments}
              onChange={(e) => setForm((f) => ({ ...f, comments: e.target.value }))}
              placeholder="Tell us what we did well or could do better…"
              className="mt-2 w-full rounded-2xl border border-neutral-300 p-3 min-h-[110px] focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Contact */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-neutral-700 flex items-center gap-2"><User className="h-4 w-4"/> Name (optional)</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-2 w-full rounded-2xl border border-neutral-300 p-3 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700 flex items-center gap-2"><Phone className="h-4 w-4"/> Phone (optional)</label>
              <input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="mt-2 w-full rounded-2xl border border-neutral-300 p-3 focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="07xx xxx xxx"
                inputMode="tel"
              />
            </div>
          </div>

          <label className="mt-5 flex items-center gap-2 text-sm text-neutral-600">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
              className="h-4 w-4 rounded border-neutral-300"
            />
            I agree to be contacted by Nawabs Group about my feedback if needed.
          </label>

          {/* Submit */}
          <div className="mt-8 flex items-center justify-end gap-3">
            <a
              href="/"
              className="rounded-2xl border px-4 py-3 text-sm hover:bg-neutral-50"
            >
              Cancel
            </a>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-2xl bg-black text-white px-5 py-3 text-sm flex items-center gap-2 disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4"/>}
              {submitting ? "Submitting…" : "Send Feedback"}
            </button>
          </div>

          {/* Error */}
          <AnimatePresence>
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm text-red-600"
              >
                Something went wrong. Please try again.
              </motion.p>
            )}
          </AnimatePresence>
        </form>

        {/* Footer */}
        <footer className="text-center text-xs text-neutral-500 mt-6">
          © {new Date().getFullYear()} Nawabs Group • Kampala, Uganda
        </footer>
      </main>
    </div>
  );
}
