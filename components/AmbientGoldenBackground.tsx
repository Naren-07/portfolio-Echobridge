"use client";

import { useEffect, useState } from "react";

export default function AmbientGoldenBackground() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      // Convert to percentage with subtle dampening
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Static Base Warm Vignette */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80" />

      {/* Floating Animated Golden Blur Orb 1 - Top Center / Left */}
      <div
        className="absolute top-[-10%] left-[15%] w-[580px] h-[580px] rounded-full blur-[110px] sm:blur-[130px] opacity-25 mix-blend-screen animate-golden-drift-1"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 211, 138, 0.85) 0%, rgba(212, 175, 106, 0.45) 50%, transparent 75%)",
          willChange: "transform",
        }}
      />

      {/* Floating Animated Golden Blur Orb 2 - Top Right */}
      <div
        className="absolute top-[10%] right-[-5%] w-[640px] h-[640px] rounded-full blur-[120px] sm:blur-[140px] opacity-20 mix-blend-screen animate-golden-drift-2"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 175, 106, 0.75) 0%, rgba(169, 118, 47, 0.4) 55%, transparent 80%)",
          willChange: "transform",
        }}
      />

      {/* Floating Animated Golden Blur Orb 3 - Middle / Bottom Left */}
      <div
        className="absolute top-[48%] left-[-10%] w-[680px] h-[680px] rounded-full blur-[130px] sm:blur-[150px] opacity-18 mix-blend-screen animate-golden-drift-3"
        style={{
          background:
            "radial-gradient(circle, rgba(248, 227, 182, 0.7) 0%, rgba(184, 142, 68, 0.35) 55%, transparent 75%)",
          willChange: "transform",
        }}
      />

      {/* Floating Animated Golden Blur Orb 4 - Bottom Right / Center */}
      <div
        className="absolute bottom-[-10%] right-[10%] w-[620px] h-[620px] rounded-full blur-[120px] sm:blur-[140px] opacity-20 mix-blend-screen animate-golden-drift-4"
        style={{
          background:
            "radial-gradient(circle, rgba(242, 213, 142, 0.8) 0%, rgba(169, 118, 47, 0.35) 55%, transparent 75%)",
          willChange: "transform",
        }}
      />

      {/* Floating Animated Golden Blur Orb 5 - Core Center Subtle Pulse */}
      <div
        className="absolute top-[35%] left-[35%] w-[480px] h-[480px] rounded-full blur-[100px] sm:blur-[120px] opacity-15 mix-blend-screen animate-golden-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 243, 219, 0.8) 0%, rgba(212, 175, 106, 0.3) 60%, transparent 80%)",
          willChange: "transform",
        }}
      />

      {/* Interactive Cursor Follow Glow - Ultra Subtle Ambient Shift */}
      {mounted && (
        <div
          className="absolute w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-12 mix-blend-screen pointer-events-none transition-transform duration-1000 ease-out hidden md:block"
          style={{
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            background:
              "radial-gradient(circle, rgba(255, 235, 175, 0.9) 0%, rgba(212, 175, 106, 0.3) 50%, transparent 70%)",
            willChange: "transform",
          }}
        />
      )}

      {/* Subtle Golden Horizon Beam Line across Hero & Header */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] opacity-35"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(212, 175, 106, 0.8) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
