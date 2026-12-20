"use client";
import { useEffect, useState } from "react";

export default function AdSlot({ slotName, isScript = false }: { slotName: "headerAd" | "footerAd" | "toolAd" | "globalScript"; isScript?: boolean }) {
  const [code, setCode] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("smarttools_settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed[slotName]) {
          setCode(parsed[slotName]);
        }
      }
    } catch {}
  }, [slotName]);

  if (!code) {
    return null;
  }

  return <div dangerouslySetInnerHTML={{ __html: code }} className="my-2 overflow-hidden flex justify-center" />;
}
