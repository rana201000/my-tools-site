"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { TOOLS_LIST } from "@/lib/tools";
import ToolRunner from "@/components/ToolRunner";
import AdSlot from "@/components/AdSlot";

export default function SingleToolPage() {
  const params = useParams();
  const slug = params.slug as string;
  const tool = TOOLS_LIST.find((t) => t.slug === slug);

  if (!tool) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Tool Not Found</h1>
        <Link href="/" className="text-blue-600 underline">Back to All Tools</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
        ← Back to All Tools
      </Link>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 text-blue-600">
          {tool.category}
        </span>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">{tool.name}</h1>
        <p className="text-slate-500 text-sm mb-6">{tool.description}</p>

        <AdSlot slotName="toolAd" />

        <div className="mt-6">
          <ToolRunner slug={tool.slug} />
        </div>
      </div>
    </div>
  );
}
