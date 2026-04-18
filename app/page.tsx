'use client';
import { useState } from "react";
export default function Home() {
  const [manuscript_draft, setManuscriptDraft] = useState("");
  const [reviewer_perspective, setReviewerPerspective] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(270, 65%, 55%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ manuscript_draft, reviewer_perspective }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Peer Review Critique</h1>
          <p className="text-gray-400 mb-8">Simulate peer review feedback and identify manuscript weaknesses before submission.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Manuscript Draft</label>
              <textarea value={manuscript_draft} onChange={e => setManuscriptDraft(e.target.value)} rows={8} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 resize-none" placeholder="Paste your full manuscript text: abstract, introduction, methods, results, discussion..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Reviewer Perspective / Expertise</label>
              <select value={reviewer_perspective} onChange={e => setReviewerPerspective(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-violet-400">
                <option value="">Select reviewer type...</option>
                <option value="statistical">Statistical/Methods Reviewer (focus on rigor)</option>
                <option value="clinical">Clinical Reviewer (translational relevance)</option>
                <option value="technical">Technical Reviewer (experimental design)</option>
                <option value="general">General Scientific Reviewer</option>
                <option value="patient">Patient Advocate / Public Health Reviewer</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Conducting Review..." : "Generate Peer Review"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}