"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { TOOLS_LIST } from "@/lib/tools";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [disabledTools, setDisabledTools] = useState<string[]>([]);
  const [siteTitle, setSiteTitle] = useState("30 Free Online Web Tools");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("smarttools_settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.disabledTools) setDisabledTools(parsed.disabledTools);
        if (parsed.siteTitle) setSiteTitle(parsed.siteTitle);
      }
    } catch {}
  }, []);

  const categories = ["All", "Text", "Calculator", "SEO", "Developer", "Converter", "Utility", "Security"];

  const activeTools = TOOLS_LIST.filter(
    (t) =>
      !disabledTools.includes(t.slug) &&
      (category === "All" || t.category === category) &&
      (t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">{siteTitle}</h1>
        <p className="text-slate-600 mb-6">Fast, free, and easy-to-use online tools right in your browser.</p>
        <input
          type="text"
          placeholder="Search among 30 tools..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              category === cat ? "bg-blue-600 text-white" : "bg-white text-slate-600 border hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="bg-white p-5 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 text-blue-600 mb-2">
                {tool.category}
              </span>
              <h2 className="text-lg font-bold text-slate-800 mb-1">{tool.name}</h2>
              <p className="text-sm text-slate-500">{tool.description}</p>
            </div>
            <div className="mt-4 text-sm font-semibold text-blue-600">Open Tool →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
