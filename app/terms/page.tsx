export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-4xl mx-auto">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF6A] block mb-3">
        ✦ Studio Operations
      </span>
      <h1 className="font-display text-4xl sm:text-6xl text-[#FBF6EE] font-normal mb-8">
        Terms of Engagement & Production Standards
      </h1>
      <div className="space-y-6 text-sm text-[#D9CBBF] leading-relaxed font-sans glass-card p-8 sm:p-12 rounded-3xl border border-[rgba(212,175,106,0.2)] shadow-glow">
        <p>
          These Terms govern production engagements, localization deliverables, and voice-over commissions executed by <strong>EchoBridge Studio</strong>.
        </p>
        <h2 className="font-display text-2xl text-[#FBF6EE] font-medium pt-4">
          1. Deliverable Formats & Quality Assurance
        </h2>
        <p>
          All audio deliverables are mastered to broadcast standards (typically 24-bit / 48kHz WAV multi-track stems, stereo deliverables, and 5.1 / binaural configurations where specified in the project scope). All dialogue is reviewed by native language supervisors prior to client delivery.
        </p>
        <h2 className="font-display text-2xl text-[#FBF6EE] font-medium pt-4">
          2. Revisions & Pickup Sessions
        </h2>
        <p>
          Every standard engagement includes pickup recording sessions to correct mispronunciations or technical discrepancies against approved scripts. Creative script alterations post-recording are accommodated at standard hourly studio rates.
        </p>
        <h2 className="font-display text-2xl text-[#FBF6EE] font-medium pt-4">
          3. Intellectual Property & Commercial Buyouts
        </h2>
        <p>
          Upon receipt of full contractual settlement, all agreed broadcast, streaming, and synchronization rights for the commissioned localization deliverables transfer to the client according to the project agreement.
        </p>
      </div>
    </div>
  );
}
