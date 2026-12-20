"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function SecretAdminTrigger() {
  const [clicks, setClicks] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const handleSecretClick = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    const nextCount = clicks + 1;
    if (nextCount >= 9) {
      setClicks(0);
      router.push("/admin");
    } else {
      setClicks(nextCount);
      timerRef.current = setTimeout(() => {
        setClicks(0);
      }, 4000);
    }
  };

  return (
    <span
      onClick={handleSecretClick}
      className="select-none cursor-default"
    >
      © {new Date().getFullYear()} SmartTools30. All Rights Reserved.
    </span>
  );
}
