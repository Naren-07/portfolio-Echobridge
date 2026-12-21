import { getLanguages } from "@/lib/data";
import GoldenWorldMap from "@/components/GoldenWorldMap";
import LanguageMap from "@/components/LanguageMap";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export default function LanguagesPage() {
  const languages = getLanguages();

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF6A] block mb-3 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
          <span>Global Acoustic Corridors & Dialect Studios</span>
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#FBF6EE] font-normal leading-[1.1] mb-6">
          20+ Languages. <br />
          <span className="gold-gradient-text italic font-serif">Infinite Cultural Resonance.</span>
        </h1>
        <p className="text-[#D9CBBF] text-base sm:text-lg leading-relaxed font-sans font-light">
          A great story deserves to be understood everywhere. From the heart of India&apos;s multilingual narrative traditions to Europe, the Americas, and Southeast Asia, our global studio hubs ensure your characters sound authentically native in every market.
        </p>
      </div>

      {/* Featured: Golden Interactive World Map */}
      <div className="mb-24">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF6A] block mb-1">
            ✦ Worldwide Network & Studio Nodes
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#FBF6EE] font-medium">
            Global Studio Infrastructure & International Dialect Network
          </h2>
        </div>
        <GoldenWorldMap />
      </div>

      {/* Interactive Global Dialect Catalog & Filter Matrix */}
      <div className="mb-20">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF6A] block mb-1">
            ✦ Dialect Roster & Native Accents
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#FBF6EE] font-medium">
            Explore All 20+ Regional & International Dialects
          </h2>
        </div>
        <LanguageMap languages={languages} />
      </div>

      {/* Cultural Nuance Quality Standards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 rounded-3xl bg-[#140F0A] border border-[rgba(212,175,106,0.22)] mb-20 shadow-glow">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF6A] block mb-2">
            01 · Colloquial Transcreation
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            We adapt idiomatic expressions, humor, and cultural references so dialogues sound natural, not machine-translated.
          </p>
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF6A] block mb-2">
            02 · Precision Lip-Sync Matching
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            Our dialogue adapters match mouth movements, labial consonants, and phrase duration with frame-perfect precision.
          </p>
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF6A] block mb-2">
            03 · 100+ Native Voice Artists
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            Every dialect is performed by vetted native voice talent directed by experienced regional language supervisors.
          </p>
        </div>
      </div>

      {/* CTA Band */}
      <div className="glass-card rounded-2xl p-8 sm:p-12 text-center border border-[rgba(212,175,106,0.3)] shadow-glow max-w-3xl mx-auto">
        <h3 className="font-display text-3xl sm:text-4xl text-[#FBF6EE] font-medium mb-3">
          Need a dialect not listed here?
        </h3>
        <p className="text-sm text-[#D9CBBF] mb-6 font-sans">
          Our international casting network auditions and sources bespoke native talent within 48 to 72 hours.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider text-[#0C0A07] bg-gradient-to-r from-[#F8E3B6] via-[#D4AF6A] to-[#B88E44] shadow-glow hover:scale-105 transition-all"
        >
          <span>Request Custom Language Cast</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
