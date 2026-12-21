"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "bg-[#1E1710]/95 border-[#D4AF6A]/50 shadow-glow"
                : "bg-[#140F0A]/75 border-[rgba(212,175,106,0.2)] hover:border-[rgba(212,175,106,0.4)]"
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg sm:text-xl text-[#FBF6EE] font-medium">
                {item.question}
              </span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-transform duration-300 shrink-0 ${
                  isOpen
                    ? "rotate-180 bg-[#D4AF6A] text-[#0C0A07] border-[#D4AF6A]"
                    : "bg-transparent text-[#D9CBBF] border-[rgba(212,175,106,0.25)]"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-sm text-[#D9CBBF] leading-relaxed animate-in fade-in duration-200 border-t border-[rgba(212,175,106,0.12)] pt-4">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
