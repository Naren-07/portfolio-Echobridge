"use client";

import { useState } from "react";
import { Globe, Sparkles, MapPin, Radio, ShieldCheck, Volume2 } from "lucide-react";

interface GlobalHub {
  id: string;
  name: string;
  region: "americas" | "europe_mena" | "asia_bharat" | "apac";
  regionLabel: string;
  languages: string;
  nativeScript: string;
  cx: number;
  cy: number;
  artists: string;
  specialty: string;
  isHQ?: boolean;
}

export default function GoldenWorldMap() {
  const [activeHub, setActiveHub] = useState<GlobalHub | null>(null);
  const [regionFilter, setRegionFilter] = useState<string>("all");

  const hubs: GlobalHub[] = [
    {
      id: "mumbai-delhi",
      name: "Mumbai & Delhi HQ",
      region: "asia_bharat",
      regionLabel: "National HQ · Bharat Corridor",
      languages: "Hindi, Tamil, Telugu, Bengali, Marathi, Punjabi, Gujarati, Kannada, Malayalam",
      nativeScript: "हिन्दी · தமிழ் · తెలుగు · বাংলা",
      cx: 670,
      cy: 220,
      artists: "100+ Master Artists",
      specialty: "Core TPN Sound Stage, 9 Indian Dialects, OTT Dubbing & AI Micro-Dramas",
      isHQ: true,
    },
    {
      id: "los-angeles",
      name: "Los Angeles & New York",
      region: "americas",
      regionLabel: "North America Hub",
      languages: "US Neutral English, African American Vernacular, LatAm Neutral Spanish",
      nativeScript: "English · Español",
      cx: 210,
      cy: 155,
      artists: "40+ SAG-Eligible Artists",
      specialty: "Hollywood Streaming Series, Creator Channels & Commercial Voice-Overs",
    },
    {
      id: "london",
      name: "London",
      region: "europe_mena",
      regionLabel: "United Kingdom & Europe",
      languages: "British RP, Cockney, Scottish, Irish, Neutral Mid-Atlantic",
      nativeScript: "British English · Gaelic",
      cx: 485,
      cy: 125,
      artists: "25+ Master Actors",
      specialty: "BBC-Spec Documentaries, Prestige Period Drama, Audiobooks & Narration",
    },
    {
      id: "paris-berlin",
      name: "Paris & Berlin",
      region: "europe_mena",
      regionLabel: "Continental Europe",
      languages: "French (Parisian & Canadian), German (Standard Hochdeutsch), Italian",
      nativeScript: "Français · Deutsch · Italiano",
      cx: 515,
      cy: 135,
      artists: "30+ Voice Directors",
      specialty: "European Theatrical Dubbing, Lip-Sync Transcreation & Subtitling",
    },
    {
      id: "dubai",
      name: "Dubai & Riyadh",
      region: "europe_mena",
      regionLabel: "Middle East & Gulf",
      languages: "Modern Standard Arabic (MSA), Egyptian, Levantine, Khaleeji",
      nativeScript: "العربية الفصحى · لهجات خليجية",
      cx: 585,
      cy: 205,
      artists: "20+ Dialect Masters",
      specialty: "MENA Streaming Platforms, Vernacular Audio Drama & Brand Campaigns",
    },
    {
      id: "tokyo",
      name: "Tokyo",
      region: "asia_bharat",
      regionLabel: "East Asia",
      languages: "Japanese (Standard Kanto, Kansai), Anime & Character Voice",
      nativeScript: "日本語 (標準語 · 関西弁)",
      cx: 815,
      cy: 165,
      artists: "22+ Character Seiyuu",
      specialty: "Anime Localization, Gaming Audio Stems & Vertical Webtoon Adaptations",
    },
    {
      id: "seoul",
      name: "Seoul",
      region: "asia_bharat",
      regionLabel: "East Asia",
      languages: "Korean (Standard Seoul Dialect), K-Drama Voice-Over",
      nativeScript: "한국어 (표준어)",
      cx: 785,
      cy: 165,
      artists: "18+ Voice Stars",
      specialty: "K-Drama Lip-Sync Dubbing, Webtoon Audio Series & OTT Distribution",
    },
    {
      id: "sao-paulo",
      name: "São Paulo & Mexico City",
      region: "americas",
      regionLabel: "Latin America",
      languages: "Brazilian Portuguese (Paulista & Carioca), Latin American Neutral Spanish",
      nativeScript: "Português do Brasil · Español",
      cx: 325,
      cy: 310,
      artists: "35+ Voice Artists",
      specialty: "Telenovela Voice Adaptation, Telenovela Dubbing & Mobile Drama",
    },
    {
      id: "singapore",
      name: "Singapore & Jakarta",
      region: "apac",
      regionLabel: "Southeast Asia",
      languages: "Bahasa Indonesia, Malay, Vietnamese, Thai, Tagalog",
      nativeScript: "Bahasa · Tiếng Việt · ไทย",
      cx: 740,
      cy: 260,
      artists: "28+ Multi-Dialect Talents",
      specialty: "APAC Mobile Streaming, Vernacular Short-Form & Regional Social OTT",
    },
    {
      id: "sydney",
      name: "Sydney & Melbourne",
      region: "apac",
      regionLabel: "Oceania",
      languages: "Australian English, New Zealand English (Kiwi)",
      nativeScript: "Australian English",
      cx: 855,
      cy: 345,
      artists: "16+ Commercial Artists",
      specialty: "Commercial Broadcast, Wildlife Documentary & Global Advertising",
    },
  ];

  const defaultHub = hubs.find((h) => h.isHQ) || hubs[0];
  const selectedHub = activeHub || defaultHub;

  const filteredHubs = hubs.filter((h) => {
    if (regionFilter === "all") return true;
    return h.region === regionFilter;
  });

  return (
    <div className="w-full rounded-3xl bg-[#140F0A]/95 border border-[rgba(212,175,106,0.25)] shadow-[0_0_60px_rgba(212,175,106,0.14)] p-6 sm:p-10 relative overflow-hidden select-none">
      {/* Background ambient golden aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#D4AF6A]/15 via-[#F8E3B6]/10 to-transparent blur-[120px] pointer-events-none" />

      {/* Top Header Row with Status & Region Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[rgba(212,175,106,0.18)] relative z-10 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E1710] border border-[rgba(212,175,106,0.3)] mb-2 shadow-glow">
            <span className="w-2 h-2 rounded-full bg-[#D4AF6A] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#D4AF6A]">
              GLOBAL ACOUSTIC CORRIDORS · 20+ DIALECTS
            </span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-[#FBF6EE] font-medium">
            Worldwide Studio Network & Language Hubs
          </h3>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Hubs (10)" },
            { id: "asia_bharat", label: "Bharat & Asia" },
            { id: "europe_mena", label: "Europe & MENA" },
            { id: "americas", label: "Americas" },
            { id: "apac", label: "APAC" },
          ].map((rf) => (
            <button
              key={rf.id}
              onClick={() => setRegionFilter(rf.id)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all border ${
                regionFilter === rf.id
                  ? "bg-gradient-to-r from-[#F8E3B6] to-[#D4AF6A] text-[#0C0A07] font-semibold border-[#D4AF6A] shadow-glow"
                  : "bg-[#1E1710]/80 text-[#D9CBBF] border-[rgba(212,175,106,0.2)] hover:border-[#D4AF6A] hover:text-[#FBF6EE]"
              }`}
            >
              {rf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Interactive Spotlight Details Card */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            {/* Active Hub Spotlight Card */}
            <div className="p-6 rounded-2xl bg-[#1E1710]/95 border border-[#D4AF6A]/50 shadow-glow mb-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF6A] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>{selectedHub.regionLabel}</span>
                </span>
                <span className="text-xs font-mono text-[#D4AF6A] px-2.5 py-0.5 rounded-full bg-[#0C0A07] border border-[#D4AF6A]/30">
                  {selectedHub.artists}
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-2">
                <h4 className="font-display text-2xl sm:text-3xl text-[#FBF6EE] font-semibold">
                  {selectedHub.name}
                </h4>
              </div>

              <div className="font-serif text-sm text-[#F8E3B6] mb-4 bg-[#140F0A] px-3 py-1.5 rounded-lg border border-[rgba(212,175,106,0.2)]">
                {selectedHub.nativeScript}
              </div>

              <div className="space-y-3 text-xs font-sans">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#9E8D7F] tracking-wider block mb-0.5">
                    Primary Dialects & Territory Coverage:
                  </span>
                  <p className="text-[#FBF6EE] leading-relaxed">
                    {selectedHub.languages}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#9E8D7F] tracking-wider block mb-0.5">
                    Studio Infrastructure & Deliverable Scope:
                  </span>
                  <p className="text-[#D9CBBF] leading-relaxed">
                    {selectedHub.specialty}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Hub Selector Chips */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#9E8D7F] block mb-2">
                Select a Studio Hub:
              </span>
              <div className="flex flex-wrap gap-2">
                {filteredHubs.map((hub) => (
                  <button
                    key={hub.id}
                    onClick={() => setActiveHub(hub)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border flex items-center gap-1.5 ${
                      selectedHub.id === hub.id
                        ? "bg-[#D4AF6A] text-[#0C0A07] font-semibold border-[#D4AF6A] shadow-glow"
                        : "bg-[#1E1710] text-[#D9CBBF] border-[rgba(212,175,106,0.2)] hover:border-[#D4AF6A] hover:text-[#FBF6EE]"
                    }`}
                  >
                    {hub.isHQ && <span className="w-1.5 h-1.5 rounded-full bg-[#0C0A07]" />}
                    <span>{hub.name.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Security / QA Note */}
          <div className="pt-6 mt-6 border-t border-[rgba(212,175,106,0.15)] flex items-center gap-3 text-xs text-[#9E8D7F] font-mono">
            <ShieldCheck className="w-4 h-4 text-[#D4AF6A] shrink-0" />
            <span>All global bays operate under TPN-approved multi-track stems & 24-bit/48kHz mastering.</span>
          </div>
        </div>

        {/* Right Column: High-Fidelity Golden World Map SVG */}
        <div className="lg:col-span-7 relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#0C0A07] border border-[rgba(212,175,106,0.2)] p-4 flex items-center justify-center overflow-hidden">
          {/* Subtle Golden Coordinate Grid */}
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#d4af6a_1px,transparent_1px),linear-gradient(to_bottom,#d4af6a_1px,transparent_1px)] bg-[size:3rem_3rem]" />

          <svg
            viewBox="0 0 1000 480"
            className="w-full h-full relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="worldArcGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8E3B6" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#D4AF6A" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#B88E44" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="continentFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D4AF6A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#B88E44" stopOpacity="0.12" />
              </linearGradient>
              <filter id="goldGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Latitude / Equator guide line */}
            <line x1="50" y1="240" x2="950" y2="240" stroke="#D4AF6A" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.3" />
            <line x1="50" y1="120" x2="950" y2="120" stroke="#D4AF6A" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.15" />
            <line x1="50" y1="360" x2="950" y2="360" stroke="#D4AF6A" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.15" />

            {/* World Continent Silhouettes in Warm Gold Fill & Stroke */}
            <g stroke="#D4AF6A" strokeWidth="1" strokeOpacity="0.45" fill="url(#continentFill)">
              {/* North America */}
              <path d="M 120 70 Q 180 50 250 60 Q 280 80 270 120 Q 250 140 240 180 Q 210 200 190 190 Q 160 170 130 140 Q 110 100 120 70 Z" />
              <path d="M 230 180 Q 260 210 280 230 Q 270 245 250 235 Q 230 205 230 180 Z" />

              {/* South America */}
              <path d="M 270 240 Q 340 245 365 290 Q 360 350 330 410 Q 300 430 290 380 Q 275 320 260 270 Q 260 245 270 240 Z" />

              {/* Europe */}
              <path d="M 450 80 Q 520 75 540 100 Q 560 130 520 155 Q 480 160 460 135 Q 440 110 450 80 Z" />
              {/* UK & Ireland */}
              <circle cx="475" cy="115" r="10" />

              {/* Africa */}
              <path d="M 460 175 Q 545 170 575 220 Q 575 290 535 360 Q 495 350 475 290 Q 450 230 460 175 Z" />

              {/* Asia / Eurasia */}
              <path d="M 545 90 Q 640 70 780 80 Q 860 110 850 170 Q 790 190 750 210 Q 700 170 650 180 Q 575 160 545 90 Z" />

              {/* Indian Subcontinent (Prominent & Clear) */}
              <path
                d="M 640 185 Q 695 185 700 220 Q 685 270 668 285 Q 645 250 635 210 Z"
                stroke="#D4AF6A"
                strokeWidth="1.5"
                fill="#D4AF6A"
                fillOpacity="0.35"
              />

              {/* Southeast Asia & Archipelagos */}
              <circle cx="735" cy="255" r="9" />
              <circle cx="760" cy="265" r="11" />
              <circle cx="785" cy="285" r="8" />

              {/* Japan Archipelago */}
              <path d="M 825 140 Q 845 160 830 185 Q 815 175 825 140 Z" />

              {/* Australia & New Zealand */}
              <path d="M 800 310 Q 880 300 890 350 Q 860 395 810 380 Q 780 340 800 310 Z" />
              <circle cx="910" cy="385" r="8" />
            </g>

            {/* Acoustic Arcs Connecting Mumbai HQ to All Worldwide Studio Hubs */}
            {hubs
              .filter((h) => !h.isHQ)
              .map((hub) => {
                const midX = (670 + hub.cx) / 2;
                const midY = Math.min(220, hub.cy) - 45;
                const isSelected = selectedHub.id === hub.id;
                return (
                  <path
                    key={`arc-${hub.id}`}
                    d={`M 670 220 Q ${midX} ${midY} ${hub.cx} ${hub.cy}`}
                    stroke="url(#worldArcGold)"
                    strokeWidth={isSelected ? "2.5" : "1.2"}
                    strokeDasharray={isSelected ? "none" : "5 4"}
                    opacity={isSelected ? 1 : 0.65}
                    className="transition-all duration-300"
                  />
                );
              })}

            {/* Studio Hub Nodes */}
            {hubs.map((hub) => {
              const isSelected = selectedHub.id === hub.id;
              const isHQ = hub.isHQ;

              return (
                <g
                  key={hub.id}
                  onClick={() => setActiveHub(hub)}
                  className="cursor-pointer group"
                >
                  {/* Outer Pulsing Ring for Selected / HQ Hub */}
                  {(isSelected || isHQ) && (
                    <circle
                      cx={hub.cx}
                      cy={hub.cy}
                      r={isHQ ? 22 : 16}
                      fill="#D4AF6A"
                      fillOpacity={isHQ ? 0.22 : 0.18}
                      className="animate-ping"
                    />
                  )}

                  {/* Core Node Circle */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={isHQ ? 9 : isSelected ? 8 : 5}
                    fill={isHQ ? "#F8E3B6" : isSelected ? "#F8E3B6" : "#D4AF6A"}
                    stroke="#0C0A07"
                    strokeWidth="1.5"
                    filter="url(#goldGlowFilter)"
                    className="transition-transform group-hover:scale-125"
                  />

                  {/* Node Label */}
                  <text
                    x={hub.cx}
                    y={hub.cy + (hub.cy > 300 ? -12 : 18)}
                    textAnchor="middle"
                    fill={isSelected ? "#FFF6E5" : "#D9CBBF"}
                    fontSize={isHQ ? "10" : "8"}
                    fontFamily="monospace"
                    letterSpacing="1"
                    fontWeight={isHQ || isSelected ? "700" : "500"}
                    className="transition-colors pointer-events-none"
                  >
                    {hub.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}

            {/* India National HQ Landmark Badge */}
            <g pointerEvents="none">
              <rect x="625" y="242" width="90" height="18" rx="9" fill="#0C0A07" stroke="#D4AF6A" strokeWidth="1" />
              <text x="670" y="254" textAnchor="middle" fill="#F8E3B6" fontSize="8" fontFamily="monospace" letterSpacing="1" fontWeight="700">
                ★ BHARAT HQ
              </text>
            </g>
          </svg>

          {/* Floating Live Signal Badge */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-[#0C0A07]/90 px-3 py-1.5 rounded-full border border-[rgba(212,175,106,0.3)] shadow-glow">
            <Radio className="w-3.5 h-3.5 text-[#D4AF6A] animate-pulse" />
            <span className="font-mono text-[10px] text-[#D9CBBF] uppercase tracking-wider">
              10 Global Studio Nodes Live
            </span>
          </div>

          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 bg-[#0C0A07]/90 px-3 py-1 rounded-full border border-[rgba(212,175,106,0.2)] text-[10px] font-mono text-[#9E8D7F]">
            <span>Click any node to inspect coverage</span>
          </div>
        </div>
      </div>
    </div>
  );
}
