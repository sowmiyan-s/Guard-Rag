import React from 'react';
import { motion } from 'framer-motion';
import { COMPARISON_ROWS } from '../data/guardragData';

const StatusCell: React.FC<{ text: string; status: 'yes' | 'warn' | 'no'; highlight?: boolean }> = ({
  text,
  status,
  highlight = false,
}) => {
  if (status === 'yes') {
    return (
      <div className="flex items-center gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            highlight
              ? 'bg-[#00b91e]/20 text-[#00b91e] ring-1 ring-[#00b91e]/40'
              : 'bg-white/[0.06] text-zinc-300'
          }`}
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span
          className={`text-sm sm:text-base leading-snug ${
            highlight ? 'font-semibold text-white' : 'font-medium text-zinc-200'
          }`}
        >
          {text}
        </span>
      </div>
    );
  }

  if (status === 'warn') {
    return (
      <div className="flex items-center gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400/85 ring-1 ring-amber-500/25">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/90" />
        </span>
        <span className="text-sm sm:text-base leading-snug text-zinc-400">{text}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.03] text-zinc-600 ring-1 ring-white/[0.08]">
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </span>
      <span className="text-sm sm:text-base leading-snug text-zinc-500">{text}</span>
    </div>
  );
};

export const ComparisonMatrix: React.FC = () => {
  return (
    <section
      id="comparison"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#060709] pt-16 sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-dots opacity-40"
      />

      {/* Left-Aligned Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto mb-10 max-w-6xl px-6 sm:px-10"
      >
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
          Private Alternative to Cloud AI
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            How GuardRAG compares.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-zinc-400">
            Built for complete ownership, privacy control, and zero cloud dependency.
          </p>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto mb-3 max-w-6xl px-6 text-right font-mono text-[11px] text-zinc-500 sm:hidden">
        Swipe to compare →
      </div>

      {/* Edge-to-Edge Architectural Comparison Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full overflow-x-auto border-y border-white/[0.08] bg-[#060709]"
      >
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.08] bg-[#08090d]">
              <th className="w-[26%] px-8 py-6 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 sm:px-12 lg:px-16">
                Feature
              </th>
              <th className="relative w-[26%] border-x border-[#00b91e]/30 bg-gradient-to-b from-[#00b91e]/[0.12] to-[#00b91e]/[0.03] px-8 py-6 sm:px-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00b91e] to-transparent"
                />
                <div className="flex items-center gap-3">
                  <img src="/assets/logo.png" alt="" className="h-6 w-6 object-contain" />
                  <div>
                    <img
                      src="/assets/wordmark.png"
                      alt="GuardRAG"
                      className="h-4 w-auto object-contain"
                    />
                    <div className="mt-0.5 font-mono text-[11px] font-medium text-[#00b91e]">
                      100% Offline Engine
                    </div>
                  </div>
                </div>
              </th>
              <th className="w-[24%] border-r border-white/[0.06] px-8 py-6 sm:px-10">
                <div className="text-base font-semibold text-zinc-200">
                  Cloud AI Assistants
                </div>
                <div className="font-mono text-[11px] text-zinc-500">NotebookLM · Claude · ChatGPT</div>
              </th>
              <th className="w-[24%] px-8 py-6 sm:px-10">
                <div className="text-base font-semibold text-zinc-200">
                  DIY / Self-Hosted
                </div>
                <div className="font-mono text-[11px] text-zinc-500">Custom LangChain · Scripts</div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.08]">
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.capability}
                className="group transition-colors hover:bg-white/[0.015]"
              >
                <td className="px-8 py-6 text-base font-semibold text-white sm:px-12 lg:px-16">
                  {row.capability}
                </td>
                <td className="border-x border-[#00b91e]/25 bg-[#00b91e]/[0.035] px-8 py-6 sm:px-10 transition-colors group-hover:bg-[#00b91e]/[0.06]">
                  <StatusCell text={row.guardrag.text} status={row.guardrag.status} highlight />
                </td>
                <td className="border-r border-white/[0.06] px-8 py-6 sm:px-10">
                  <StatusCell text={row.cloud.text} status={row.cloud.status} />
                </td>
                <td className="px-8 py-6 sm:px-10">
                  <StatusCell text={row.diy.text} status={row.diy.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
};

export default ComparisonMatrix;
