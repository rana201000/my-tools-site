"use client";
import { useEffect, useState } from "react";
import { TOOLS_LIST } from "@/lib/tools";

export default function AdminPanelPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [siteTitle, setSiteTitle] = useState("30 Free Online Web Tools");
  const [headerAd, setHeaderAd] = useState("");
  const [toolAd, setToolAd] = useState("");
  const [footerAd, setFooterAd] = useState("");
  const [globalScript, setGlobalScript] = useState("");
  const [disabledTools, setDisabledTools] = useState<string[]>([]);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    const auth = sessionStorage.getItem("smarttools_admin_auth");
    if (auth === "true") setLoggedIn(true);

    try {
      const saved = localStorage.getItem("smarttools_settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.siteTitle) setSiteTitle(parsed.siteTitle);
        if (parsed.headerAd) setHeaderAd(parsed.headerAd);
        if (parsed.toolAd) setToolAd(parsed.toolAd);
        if (parsed.footerAd) setFooterAd(parsed.footerAd);
        if (parsed.globalScript) setGlobalScript(parsed.globalScript);
        if (parsed.disabledTools) setDisabledTools(parsed.disabledTools);
      }
    } catch {}
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "WEB+2026+2027+RANA") {
      setLoggedIn(true);
      sessionStorage.setItem("smarttools_admin_auth", "true");
      setError("");
    } else {
      setError("Invalid access password!");
    }
  };

  const toggleTool = (slug: string) => {
    setDisabledTools((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const saveAllSettings = () => {
    const payload = { siteTitle, headerAd, toolAd, footerAd, globalScript, disabledTools };
    localStorage.setItem("smarttools_settings", JSON.stringify(payload));
    setSavedMsg("Settings saved successfully!");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl border shadow-sm mt-10">
        <h1 className="text-2xl font-bold mb-2">System Control Access</h1>
        <p className="text-sm text-slate-500 mb-6">Enter secret access password to continue.</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
            Unlock Control Panel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between bg-white p-5 rounded-xl border">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Control Panel Dashboard</h1>
          <p className="text-sm text-slate-500">Manage your 30 tools, site title, and ad network codes.</p>
        </div>
        <button
          onClick={saveAllSettings}
          className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
        >
          Save Changes
        </button>
      </div>

      {savedMsg && (
        <div className="p-4 bg-green-100 text-green-800 font-semibold rounded-lg border border-green-300">
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border">
          <div className="text-sm text-slate-500">Total Tools</div>
          <div className="text-3xl font-bold text-blue-600">{TOOLS_LIST.length}</div>
        </div>
        <div className="bg-white p-5 rounded-xl border">
          <div className="text-sm text-slate-500">Active Tools</div>
          <div className="text-3xl font-bold text-green-600">{TOOLS_LIST.length - disabledTools.length}</div>
        </div>
        <div className="bg-white p-5 rounded-xl border">
          <div className="text-sm text-slate-500">Disabled Tools</div>
          <div className="text-3xl font-bold text-red-500">{disabledTools.length}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border space-y-4">
        <h2 className="text-lg font-bold">1. General & Ad Network Settings (Adsterra / Monetag / AdSense)</h2>
        <div>
          <label className="block text-sm font-medium mb-1">Website Hero Title</label>
          <input className="w-full p-2.5 border rounded" value={siteTitle} onChange={(e) => setSiteTitle(e.target.value)} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Header Banner Ad Code</label>
            <textarea rows={3} className="w-full p-2.5 border rounded font-mono text-xs" placeholder="Paste banner HTML/JS code..." value={headerAd} onChange={(e) => setHeaderAd(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Inside Tool Page Ad Code</label>
            <textarea rows={3} className="w-full p-2.5 border rounded font-mono text-xs" placeholder="Paste tool page ad code..." value={toolAd} onChange={(e) => setToolAd(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Footer Banner Ad Code</label>
            <textarea rows={3} className="w-full p-2.5 border rounded font-mono text-xs" placeholder="Paste footer ad code..." value={footerAd} onChange={(e) => setFooterAd(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Popunder / Social Bar Global Script</label>
            <textarea rows={3} className="w-full p-2.5 border rounded font-mono text-xs" placeholder="Paste Adsterra/Monetag script..." value={globalScript} onChange={(e) => setGlobalScript(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border">
        <h2 className="text-lg font-bold mb-4">2. Enable / Disable Tools ({TOOLS_LIST.length} Tools)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOOLS_LIST.map((tool) => {
            const isEnabled = !disabledTools.includes(tool.slug);
            return (
              <div key={tool.slug} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-semibold text-sm">{tool.name}</div>
                  <div className="text-xs text-slate-400">{tool.category}</div>
                </div>
                <button
                  onClick={() => toggleTool(tool.slug)}
                  className={`px-3 py-1 rounded text-xs font-bold ${
                    isEnabled ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {isEnabled ? "ON" : "OFF"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
