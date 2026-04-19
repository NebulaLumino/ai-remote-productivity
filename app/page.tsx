"use client";
import { useState } from "react";

export default function Home() {
  const [focusHours, setFocusHours] = useState("");
  const [tasks, setTasks] = useState("");
  const [blockers, setBlockers] = useState("");
  const [energy, setEnergy] = useState("5");
  const [meetings, setMeetings] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Weekly productivity data:\nFocus Hours Logged: ${focusHours}\nTasks Completed: ${tasks}\nBlockers/Challenges: ${blockers}\nAverage Energy Level (1-10): ${energy}\nMeeting Hours This Week: ${meetings}`,
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setOutput(d.text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            AI Remote Productivity Tracker
          </h1>
          <p className="text-gray-400 text-lg">Track, analyze, and optimize your remote work patterns</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Total Focus Hours This Week</label>
                <input type="number" value={focusHours} onChange={e=>setFocusHours(e.target.value)} placeholder="e.g. 28" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Average Energy Level (1–10)</label>
                <select value={energy} onChange={e=>setEnergy(e.target.value)} className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500">
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n<=3?'😫':n<=6?'😐':n<=8?'🙂':'🚀'}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tasks Completed This Week</label>
              <textarea value={tasks} onChange={e=>setTasks(e.target.value)} rows={4} placeholder="List the main tasks you completed this week..." className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Blockers & Challenges</label>
              <textarea value={blockers} onChange={e=>setBlockers(e.target.value)} rows={3} placeholder="What slowed you down? (e.g. too many meetings, unclear requirements, motivation dips)" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Meeting Hours This Week</label>
              <input type="number" value={meetings} onChange={e=>setMeetings(e.target.value)} placeholder="e.g. 12" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"/>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
            {loading ? <><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Analyzing...</> : "Generate Weekly Report"}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm">{error}</div>}
        {output && <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold text-gray-200 mb-3">Weekly Productivity Report</h2><div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div></div>}
      </div>
    </main>
  );
}
