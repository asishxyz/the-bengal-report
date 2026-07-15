"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type BreakingItem = { id: string; slug: string; title: string };

export default function BreakingTicker() {
  const [items, setItems] = useState<BreakingItem[]>([]);

  useEffect(() => {
    fetch("/api/breaking")
      .then((res) => res.json())
      .then((data) => setItems(data.items ?? []))
      .catch(() => setItems([]));
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="bg-ink text-white text-sm overflow-hidden">
      <div className="mx-auto max-w-7xl flex items-center">
        <span className="shrink-0 bg-brand text-white font-bold px-3 py-1.5 tracking-wide text-xs">
          BREAKING
        </span>
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-[marquee_28s_linear_infinite] py-1.5 pl-4">
            {items.map((item, i) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="mr-10 hover:underline"
              >
                {item.title}
                {i < items.length - 1 && <span className="mx-4 text-gray-500">•</span>}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
