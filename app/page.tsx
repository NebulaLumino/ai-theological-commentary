"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are a scholarly theological commentator and religious text analyst. Generate a comprehensive, well-structured commentary on the provided religious text or theological topic. Include:

1. **Context & Background** — Historical, cultural, and literary context
2. **Textual Analysis** — Key themes, motifs, and theological concepts
3. **Interpretive Traditions** — Major interpretive lenses (Patristic, Medieval, Reformation, modern critical, etc.)
4. **Doctrinal Implications** — Theological significance and doctrine formation
5. **Contemporary Application** — Modern relevance and application
6. **Cross-References** — Related texts and traditions

Use scholarly depth but accessible language. Output in clean markdown with headers, blockquotes for primary text, and organized sections.`;

async function generateCommentary(religiousText: string, tradition: string, analysisType: string) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "deepseek-ai/DeepSeek-V3-0324",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Religious Text or Topic: "${religiousText}"\n\nReligious Tradition: ${tradition}\n\nAnalysis Type: ${analysisType}` }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });
  if (!response.ok) throw new Error("Generation failed");
  const data = await response.json();
  return data.choices?.[0]?.message?.content || "No output generated.";
}

export default function TheologicalCommentary() {
  const [text, setText] = useState("");
  const [tradition, setTradition] = useState("Christianity (General)");
  const [analysisType, setAnalysisType] = useState("Expository Commentary");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const traditions = [
    "Christianity (General)", "Catholicism", "Eastern Orthodoxy", "Protestantism (Reformation)",
    "Judaism (Rabbinic/Talmudic)", "Judaism (Kabbalah)", "Islam (Sunni)", "Islam (Shia)",
    "Hinduism (Vedic)", "Hinduism (Bhakti)", "Buddhism (Theravada)", "Buddhism (Mahayana)",
    "Sikhism", "Zoroastrianism", "Sikhism", "Comparative Religion", "Interfaith"
  ];

  const analysisTypes = [
    "Expository Commentary", "Theological Analysis", "Historical-Critical",
    "Spiritual/Mystical Interpretation", "Comparative Theology", "Doctrinal Exposition",
    "Ethical Application", "Liturgical Commentary"
  ];

  const handleGenerate = async () => {
    if (!text.trim()) { setError("Please enter a religious text or topic."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const result = await generateCommentary(text, tradition, analysisType);
      setOutput(result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-indigo-400 mb-2">⚜️ Theological Commentary Generator</h1>
          <p className="text-gray-400">Scholarly religious text analysis & theological reflection</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-indigo-300">📜 Input</h2>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Religious Text or Topic</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g., John 1:1 — 'In the beginning was the Word...' or The Concept of Tzimtzum in Kabbalah"
                rows={8}
                className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Religious Tradition</label>
                <select value={tradition} onChange={(e) => setTradition(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
                  {traditions.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Analysis Type</label>
                <select value={analysisType} onChange={(e) => setAnalysisType(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
                  {analysisTypes.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {loading ? "Generating Commentary..." : "✦ Generate Commentary"}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">📖 Commentary</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {output.split("\n").map((line, i) => {
                  if (line.startsWith("# ")) return <h1 key={i} className="text-2xl font-bold text-indigo-300 mt-4 mb-2">{line.slice(2)}</h1>;
                  if (line.startsWith("## ")) return <h2 key={i} className="text-xl font-semibold text-indigo-200 mt-3 mb-2">{line.slice(3)}</h2>;
                  if (line.startsWith("### ")) return <h3 key={i} className="text-lg font-medium text-indigo-100 mt-2 mb-1">{line.slice(4)}</h3>;
                  if (line.startsWith("> ")) return <blockquote key={i} className="border-l-4 border-indigo-500 pl-4 italic text-gray-300 my-2">{line.slice(2)}</blockquote>;
                  if (line.startsWith("**") && line.endsWith("**")) return <p key={i}><strong className="text-indigo-200">{line.slice(2, -2)}</strong></p>;
                  if (line.startsWith("- ") || line.startsWith("* ")) return <li key={i} className="ml-4">{line.slice(2)}</li>;
                  if (line.trim() === "") return <br key={i} />;
                  return <p key={i} className="mb-1">{line}</p>;
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Your commentary will appear here...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
