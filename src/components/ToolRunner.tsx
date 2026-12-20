"use client";
import { useState } from "react";

export default function ToolRunner({ slug }: { slug: string }) {
  const [input, setInput] = useState("");
  const [input2, setInput2] = useState("");
  const [input3, setInput3] = useState("");
  const [output, setOutput] = useState("");

  const copyOut = () => {
    if (output) navigator.clipboard.writeText(output);
  };

  if (slug === "word-counter") {
    const words = input.trim() ? input.trim().split(/\s+/).length : 0;
    const chars = input.length;
    const lines = input ? input.split(/\n/).length : 0;
    return (
      <div className="space-y-4">
        <textarea rows={6} className="w-full p-3 border rounded-lg" placeholder="Type or paste your text here..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-blue-50 rounded-lg"><div className="text-2xl font-bold text-blue-600">{words}</div><div className="text-xs text-slate-600">Words</div></div>
          <div className="p-4 bg-green-50 rounded-lg"><div className="text-2xl font-bold text-green-600">{chars}</div><div className="text-xs text-slate-600">Characters</div></div>
          <div className="p-4 bg-purple-50 rounded-lg"><div className="text-2xl font-bold text-purple-600">{lines}</div><div className="text-xs text-slate-600">Lines</div></div>
        </div>
      </div>
    );
  }

  if (slug === "case-converter") {
    return (
      <div className="space-y-4">
        <textarea rows={5} className="w-full p-3 border rounded-lg" placeholder="Enter text..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setInput(input.toUpperCase())} className="px-4 py-2 bg-blue-600 text-white rounded">UPPERCASE</button>
          <button onClick={() => setInput(input.toLowerCase())} className="px-4 py-2 bg-blue-600 text-white rounded">lowercase</button>
          <button onClick={() => setInput(input.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()))} className="px-4 py-2 bg-blue-600 text-white rounded">Title Case</button>
          <button onClick={() => navigator.clipboard.writeText(input)} className="px-4 py-2 bg-slate-700 text-white rounded">Copy</button>
        </div>
      </div>
    );
  }

  if (slug === "remove-extra-spaces") {
    return (
      <div className="space-y-4">
        <textarea rows={5} className="w-full p-3 border rounded-lg" placeholder="Paste messy text..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => setInput(input.replace(/\s+/g, " ").trim())} className="px-4 py-2 bg-blue-600 text-white rounded">Clean Spaces</button>
      </div>
    );
  }

  if (slug === "reverse-text") {
    return (
      <div className="space-y-4">
        <textarea rows={4} className="w-full p-3 border rounded-lg" placeholder="Enter text to reverse..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => setOutput(input.split("").reverse().join(""))} className="px-4 py-2 bg-blue-600 text-white rounded">Reverse Text</button>
        {output && <div className="p-3 bg-slate-100 rounded border font-mono">{output}</div>}
      </div>
    );
  }

  if (slug === "lorem-ipsum") {
    const sample = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
    const count = Math.max(1, Math.min(20, Number(input) || 3));
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium">Paragraphs:</label>
          <input type="number" min={1} max={20} value={input || "3"} onChange={(e) => setInput(e.target.value)} className="border p-2 rounded w-24" />
          <button onClick={() => setOutput(Array(count).fill(sample).join("\n\n"))} className="px-4 py-2 bg-blue-600 text-white rounded">Generate</button>
        </div>
        {output && <textarea rows={6} readOnly value={output} className="w-full p-3 border rounded bg-slate-50" />}
      </div>
    );
  }

  if (slug === "text-repeater") {
    return (
      <div className="space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Text to repeat..." value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="How many times (e.g. 10)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        <button onClick={() => setOutput(Array(Math.min(500, Number(input2) || 5)).fill(input).join(" "))} className="px-4 py-2 bg-blue-600 text-white rounded">Repeat</button>
        {output && <textarea rows={5} readOnly value={output} className="w-full p-3 border rounded bg-slate-50" />}
      </div>
    );
  }

  if (slug === "slug-generator") {
    const generated = input.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
    return (
      <div className="space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Enter article title..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="p-3 bg-slate-100 rounded font-mono text-sm">{generated || "your-url-slug"}</div>
      </div>
    );
  }

  if (slug === "meta-tag-generator") {
    const tags = `<title>${input}</title>\n<meta name="description" content="${input2}" />\n<meta name="keywords" content="${input3}" />`;
    return (
      <div className="space-y-3">
        <input className="w-full p-2.5 border rounded" placeholder="Site / Page Title" value={input} onChange={(e) => setInput(e.target.value)} />
        <textarea className="w-full p-2.5 border rounded" placeholder="Meta Description" value={input2} onChange={(e) => setInput2(e.target.value)} />
        <input className="w-full p-2.5 border rounded" placeholder="Keywords (comma separated)" value={input3} onChange={(e) => setInput3(e.target.value)} />
        <pre className="p-3 bg-slate-900 text-green-400 rounded text-xs overflow-x-auto">{tags}</pre>
      </div>
    );
  }

  if (slug === "keyword-density") {
    const words = input.toLowerCase().match(/\b\w+\b/g) || [];
    const kw = input2.toLowerCase().trim();
    const matches = kw ? words.filter((w) => w === kw).length : 0;
    const density = words.length ? ((matches / words.length) * 100).toFixed(2) : "0";
    return (
      <div className="space-y-3">
        <textarea rows={5} className="w-full p-3 border rounded" placeholder="Paste article text..." value={input} onChange={(e) => setInput(e.target.value)} />
        <input className="w-full p-3 border rounded" placeholder="Target keyword..." value={input2} onChange={(e) => setInput2(e.target.value)} />
        <div className="p-4 bg-blue-50 rounded font-semibold">Found {matches} times out of {words.length} words ({density}%)</div>
      </div>
    );
  }

  if (slug === "age-calculator") {
    const calcAge = () => {
      if (!input) return;
      const dob = new Date(input);
      const now = new Date();
      let years = now.getFullYear() - dob.getFullYear();
      let months = now.getMonth() - dob.getMonth();
      let days = now.getDate() - dob.getDate();
      if (days < 0) { months--; days += 30; }
      if (months < 0) { years--; months += 12; }
      setOutput(`${years} Years, ${months} Months, ${days} Days`);
    };
    return (
      <div className="space-y-4">
        <input type="date" className="p-3 border rounded w-full" value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={calcAge} className="px-4 py-2 bg-blue-600 text-white rounded">Calculate Age</button>
        {output && <div className="p-4 bg-green-50 text-green-800 font-bold rounded text-lg">{output}</div>}
      </div>
    );
  }

  if (slug === "bmi-calculator") {
    const w = parseFloat(input);
    const h = parseFloat(input2) / 100;
    const bmi = w && h ? (w / (h * h)).toFixed(1) : "";
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Weight (kg)" value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Height (cm)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        {bmi && <div className="p-4 bg-blue-50 font-bold text-lg rounded">Your BMI: {bmi}</div>}
      </div>
    );
  }

  if (slug === "percentage-calculator") {
    const res = input && input2 ? ((parseFloat(input) / 100) * parseFloat(input2)).toFixed(2) : "";
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span>What is</span>
          <input type="number" className="p-2 border rounded w-28" placeholder="%" value={input} onChange={(e) => setInput(e.target.value)} />
          <span>% of</span>
          <input type="number" className="p-2 border rounded w-36" placeholder="Number" value={input2} onChange={(e) => setInput2(e.target.value)} />
        </div>
        {res && <div className="p-4 bg-green-50 font-bold text-lg rounded">Result: {res}</div>}
      </div>
    );
  }

  if (slug === "emi-calculator") {
    const P = parseFloat(input);
    const r = parseFloat(input2) / 12 / 100;
    const n = parseFloat(input3);
    const emi = P && r && n ? ((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)).toFixed(2) : "";
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Loan Amount" value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Annual Interest Rate (%)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Tenure (Months)" value={input3} onChange={(e) => setInput3(e.target.value)} />
        {emi && <div className="p-4 bg-blue-50 font-bold text-lg rounded">Monthly EMI: {emi}</div>}
      </div>
    );
  }

  if (slug === "discount-calculator") {
    const price = parseFloat(input);
    const disc = parseFloat(input2);
    const finalP = price && disc >= 0 ? (price - (price * disc) / 100).toFixed(2) : "";
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Original Price" value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Discount (%)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        {finalP && <div className="p-4 bg-green-50 font-bold text-lg rounded">Final Price: {finalP}</div>}
      </div>
    );
  }

  if (slug === "gst-vat-calculator") {
    const amt = parseFloat(input);
    const rate = parseFloat(input2);
    const total = amt && rate >= 0 ? (amt + (amt * rate) / 100).toFixed(2) : "";
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Net Amount" value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="VAT / Tax Rate (%)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        {total && <div className="p-4 bg-blue-50 font-bold text-lg rounded">Total with Tax: {total}</div>}
      </div>
    );
  }

  if (slug === "tip-calculator") {
    const bill = parseFloat(input);
    const tip = parseFloat(input2) || 0;
    const people = Math.max(1, parseInt(input3) || 1);
    const perPerson = bill ? ((bill + (bill * tip) / 100) / people).toFixed(2) : "";
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Total Bill" value={input} onChange={(e) => setInput(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Tip (%)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        <input type="number" className="w-full p-3 border rounded" placeholder="Number of People" value={input3} onChange={(e) => setInput3(e.target.value)} />
        {perPerson && <div className="p-4 bg-green-50 font-bold text-lg rounded">Each Person Pays: {perPerson}</div>}
      </div>
    );
  }

  if (slug === "password-generator") {
    const genPass = () => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
      const len = Math.max(6, Math.min(64, parseInt(input) || 16));
      let pass = "";
      for (let i = 0; i < len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
      setOutput(pass);
    };
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <input type="number" className="p-2.5 border rounded w-28" placeholder="Length" value={input || "16"} onChange={(e) => setInput(e.target.value)} />
          <button onClick={genPass} className="px-4 py-2 bg-blue-600 text-white rounded">Generate Password</button>
        </div>
        {output && (
          <div className="flex items-center justify-between p-3 bg-slate-100 rounded font-mono">
            <span>{output}</span>
            <button onClick={copyOut} className="text-xs bg-slate-800 text-white px-2.5 py-1 rounded">Copy</button>
          </div>
        )}
      </div>
    );
  }

  if (slug === "base64-encode-decode") {
    return (
      <div className="space-y-3">
        <textarea rows={4} className="w-full p-3 border rounded" placeholder="Enter text or Base64..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={() => { try { setOutput(btoa(input)); } catch { setOutput("Invalid input"); } }} className="px-4 py-2 bg-blue-600 text-white rounded">Encode</button>
          <button onClick={() => { try { setOutput(atob(input)); } catch { setOutput("Invalid Base64"); } }} className="px-4 py-2 bg-slate-700 text-white rounded">Decode</button>
        </div>
        {output && <textarea rows={4} readOnly value={output} className="w-full p-3 border rounded bg-slate-50 font-mono" />}
      </div>
    );
  }

  if (slug === "url-encode-decode") {
    return (
      <div className="space-y-3">
        <textarea rows={3} className="w-full p-3 border rounded" placeholder="Enter URL..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={() => setOutput(encodeURIComponent(input))} className="px-4 py-2 bg-blue-600 text-white rounded">Encode URL</button>
          <button onClick={() => { try { setOutput(decodeURIComponent(input)); } catch { setOutput("Invalid URL"); } }} className="px-4 py-2 bg-slate-700 text-white rounded">Decode URL</button>
        </div>
        {output && <div className="p-3 bg-slate-100 rounded font-mono text-sm break-all">{output}</div>}
      </div>
    );
  }

  if (slug === "json-formatter") {
    return (
      <div className="space-y-3">
        <textarea rows={6} className="w-full p-3 border rounded font-mono text-sm" placeholder='{"name":"John"}' value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => { try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); } catch (e: any) { setOutput("Invalid JSON: " + e.message); } }} className="px-4 py-2 bg-blue-600 text-white rounded">Format JSON</button>
        {output && <pre className="p-3 bg-slate-900 text-green-400 rounded text-xs overflow-x-auto">{output}</pre>}
      </div>
    );
  }

  if (slug === "html-minifier" || slug === "css-minifier") {
    return (
      <div className="space-y-3">
        <textarea rows={6} className="w-full p-3 border rounded font-mono text-sm" placeholder="Paste code here..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => setOutput(input.replace(/\s+/g, " ").replace(/> </g, "><").trim())} className="px-4 py-2 bg-blue-600 text-white rounded">Minify</button>
        {output && <textarea rows={4} readOnly value={output} className="w-full p-3 border rounded bg-slate-50 font-mono text-xs" />}
      </div>
    );
  }

  if (slug === "uuid-generator") {
    return (
      <div className="space-y-4">
        <button onClick={() => setOutput(crypto.randomUUID())} className="px-4 py-2 bg-blue-600 text-white rounded">Generate UUID v4</button>
        {output && <div className="p-3 bg-slate-100 rounded font-mono">{output}</div>}
      </div>
    );
  }

  if (slug === "qr-code-generator") {
    const qrUrl = input ? `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(input)}` : "";
    return (
      <div className="space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Enter URL or text for QR Code..." value={input} onChange={(e) => setInput(e.target.value)} />
        {qrUrl && (
          <div className="flex flex-col items-center gap-3 p-4 border rounded bg-slate-50">
            <img src={qrUrl} alt="QR Code" className="w-48 h-48" />
            <a href={qrUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-green-600 text-white rounded text-sm">Open / Download QR</a>
          </div>
        )}
      </div>
    );
  }

  if (slug === "whatsapp-link-generator") {
    const phone = input.replace(/[^0-9]/g, "");
    const link = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(input2)}` : "";
    return (
      <div className="space-y-3">
        <input className="w-full p-3 border rounded" placeholder="Phone with country code (e.g. 8801700000000)" value={input} onChange={(e) => setInput(e.target.value)} />
        <input className="w-full p-3 border rounded" placeholder="Pre-filled message (optional)" value={input2} onChange={(e) => setInput2(e.target.value)} />
        {link && <div className="p-3 bg-green-50 rounded text-sm break-all font-mono">{link}</div>}
      </div>
    );
  }

  if (slug === "youtube-thumbnail") {
    const match = input.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    const vid = match ? match[1] : "";
    return (
      <div className="space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Paste YouTube Video URL..." value={input} onChange={(e) => setInput(e.target.value)} />
        {vid && (
          <div className="space-y-2">
            <img src={`https://img.youtube.com/vi/${vid}/maxresdefault.jpg`} alt="Thumbnail" className="w-full rounded border" />
          </div>
        )}
      </div>
    );
  }

  if (slug === "unit-converter") {
    const val = parseFloat(input) || 0;
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Enter value..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="p-3 bg-slate-100 rounded">{val} Meters = <b>{(val * 3.28084).toFixed(2)} Feet</b></div>
          <div className="p-3 bg-slate-100 rounded">{val} Feet = <b>{(val * 0.3048).toFixed(2)} Meters</b></div>
          <div className="p-3 bg-slate-100 rounded">{val} KG = <b>{(val * 2.20462).toFixed(2)} Pounds</b></div>
          <div className="p-3 bg-slate-100 rounded">{val} Pounds = <b>{(val * 0.453592).toFixed(2)} KG</b></div>
        </div>
      </div>
    );
  }

  if (slug === "temperature-converter") {
    const c = parseFloat(input);
    return (
      <div className="space-y-3">
        <input type="number" className="w-full p-3 border rounded" placeholder="Enter Celsius (°C)..." value={input} onChange={(e) => setInput(e.target.value)} />
        {!isNaN(c) && (
          <div className="p-4 bg-blue-50 rounded font-semibold">
            Fahrenheit: {((c * 9) / 5 + 32).toFixed(2)} °F | Kelvin: {(c + 273.15).toFixed(2)} K
          </div>
        )}
      </div>
    );
  }

  if (slug === "binary-text-converter") {
    const toBin = () => setOutput(input.split("").map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" "));
    const toTxt = () => {
      try {
        setOutput(input.trim().split(/\s+/).map((b) => String.fromCharCode(parseInt(b, 2))).join(""));
      } catch { setOutput("Invalid binary"); }
    };
    return (
      <div className="space-y-3">
        <textarea rows={4} className="w-full p-3 border rounded" placeholder="Enter text or binary..." value={input} onChange={(e) => setInput(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={toBin} className="px-4 py-2 bg-blue-600 text-white rounded">Text to Binary</button>
          <button onClick={toTxt} className="px-4 py-2 bg-slate-700 text-white rounded">Binary to Text</button>
        </div>
        {output && <textarea rows={4} readOnly value={output} className="w-full p-3 border rounded bg-slate-50 font-mono" />}
      </div>
    );
  }

  if (slug === "random-number") {
    const gen = () => {
      const min = parseInt(input) || 1;
      const max = parseInt(input2) || 100;
      setOutput(String(Math.floor(Math.random() * (max - min + 1)) + min));
    };
    return (
      <div className="space-y-3">
        <div className="flex gap-3">
          <input type="number" className="p-2.5 border rounded w-32" placeholder="Min (1)" value={input} onChange={(e) => setInput(e.target.value)} />
          <input type="number" className="p-2.5 border rounded w-32" placeholder="Max (100)" value={input2} onChange={(e) => setInput2(e.target.value)} />
          <button onClick={gen} className="px-4 py-2 bg-blue-600 text-white rounded">Generate</button>
        </div>
        {output && <div className="p-6 bg-blue-50 text-center text-4xl font-extrabold text-blue-600 rounded">{output}</div>}
      </div>
    );
  }

  return <div>Tool interface loading...</div>;
}
