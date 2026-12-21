"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryItem {
  title: string;
  role: string;
  image: string;
}

interface StudioLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: GalleryItem[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
}

export default function StudioLightbox({
  isOpen,
  onClose,
  items,
  currentIndex,
  onSelectIndex,
}: StudioLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onSelectIndex((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onSelectIndex((currentIndex + 1) % items.length);
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, currentIndex, items.length, onSelectIndex]);

  if (!isOpen || !items[currentIndex]) return null;

  const current = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0C0A07]/95 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Studio Facility Lightbox"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D4AF6A] text-[#FBF6EE] hover:text-[#0C0A07] flex items-center justify-center transition-all border border-[rgba(212,175,106,0.3)] shadow-glow"
        aria-label="Close Lightbox"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelectIndex((currentIndex - 1 + items.length) % items.length);
        }}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D4AF6A] text-[#FBF6EE] hover:text-[#0C0A07] flex items-center justify-center transition-all border border-[rgba(212,175,106,0.3)] hidden sm:flex shadow-glow"
        aria-label="Previous Facility"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelectIndex((currentIndex + 1) % items.length);
        }}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D4AF6A] text-[#FBF6EE] hover:text-[#0C0A07] flex items-center justify-center transition-all border border-[rgba(212,175,106,0.3)] hidden sm:flex shadow-glow"
        aria-label="Next Facility"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div
        className="relative max-w-4xl w-full bg-[#140F0A] rounded-2xl overflow-hidden border border-[rgba(212,175,106,0.3)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full">
          <Image
            src={current.image}
            alt={current.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="p-6 bg-[#1E1710]/95 border-t border-[rgba(212,175,106,0.2)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF6A]">
              {current.role}
            </span>
            <h3 className="font-display text-2xl text-[#FBF6EE] font-medium">
              {current.title}
            </h3>
          </div>
          <span className="font-mono text-xs text-[#9E8D7F]">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
