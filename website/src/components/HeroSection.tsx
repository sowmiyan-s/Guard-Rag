import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { REPO_META } from '../data/guardragData';
import { BeamsBackground } from './BeamsBackground';

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<{ onOpenDocs?: () => void }> = ({ onOpenDocs }) => {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText('pip install guard-rag');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <BeamsBackground className="absolute inset-0 z-0" />

      {/* Gentle ambient radial blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 z-0 h-[600px] w-full max-w-5xl -translate-x-1/2 rounded-full bg-[#00b91e]/[0.05] blur-[160px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1840px] px-6 sm:px-12 lg:px-16 2xl:px-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Announcement Pill */}
          <motion.a
            href={REPO_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#0a0b10]/80 px-4 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all hover:border-[#00b91e]/45 hover:text-white"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#00b91e] shadow-[0_0_8px_#00b91e]" />
            <span>100% Offline</span>
            <span className="text-zinc-600">·</span>
            <span className="font-semibold text-[#4ade80]">Free &amp; Open Source ↗</span>
          </motion.a>

          {/* Grand 2-Line Keynote Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[78px]"
          >
            <span className="text-linear-metallic">Chat with your private files.</span>
            <br />
            <span
              className="mt-1.5 inline-block"
              style={{
                WebkitTextFillColor: 'transparent',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                backgroundImage: 'linear-gradient(135deg, #22c55e 0%, #00b91e 55%, #10b981 100%)',
              }}
            >
              Completely offline.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-xl"
          >
            Turn contracts, spreadsheets, and research into an instant local assistant.
            Zero cloud uploads, verifiable citations, and built-in privacy guardrails.
          </motion.p>

          {/* Flagship SaaS Call to Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            <a
              href="#quickstart"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#18df39] to-[#00a81b] px-7 text-sm font-semibold text-[#040905] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_28px_rgba(0,185,30,0.3)] transition-all hover:brightness-110 sm:w-auto"
            >
              <span>Get Started Free</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={onOpenDocs}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-7 text-sm font-semibold text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all hover:border-white/[0.24] hover:bg-white/[0.07] sm:w-auto"
            >
              <span>Documentation</span>
              <span aria-hidden="true" className="text-zinc-400">↗</span>
            </button>
          </motion.div>

          {/* Compact Terminal Install Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            className="mt-6 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.1] bg-[#0a0b10]/90 px-4 py-1.5 font-mono text-xs backdrop-blur-md">
              <span className="text-[#00b91e]">$</span>
              <span className="text-zinc-300">pip install guard-rag</span>
              <button
                type="button"
                onClick={copyCommand}
                className="rounded-full border border-white/[0.1] bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-[#00b91e]/50 hover:text-white"
              >
                {copied ? <span className="text-[#4ade80]">Copied</span> : 'Copy'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section Breaker + Edge-to-Edge Architectural Key Value Strip */}
      <div className="relative z-10 mt-20 w-full border-y border-white/[0.08] bg-[#060709]/95 backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00b91e]/40 to-transparent"
        />
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl whitespace-nowrap">0 Bytes</div>
            <div className="mt-2 text-base font-semibold text-emerald-400">Never Uploaded</div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Files stay strictly on your local drive.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl whitespace-nowrap">100% Local</div>
            <div className="mt-2 text-base font-semibold text-emerald-400">Fast Execution</div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Runs on free Ollama models on your CPU.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl whitespace-nowrap">Universal</div>
            <div className="mt-2 text-base font-semibold text-emerald-400">9+ Formats</div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              PDFs, Excel, Word, slides, and whole folders.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl whitespace-nowrap">Free</div>
            <div className="mt-2 text-base font-semibold text-emerald-400">Open Source MIT</div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Self-hosted with zero accounts or fees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
