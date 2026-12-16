import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { PRODUCT_SCREENSHOTS } from '../data/guardragData';
import { BorderBeam } from './BorderBeam';
import { GuardRAGMotionDemo } from './GuardRAGMotionDemo';

const MOTION_TAB = {
  id: 'motion',
  label: 'Product Film (30s)',
  badge: '30s Interactive Film',
  title: 'GuardRAG 30-Second Product Walkthrough',
  caption:
    'Logo reveal, local document indexing, live 4-tier security switching, grounded Q&A citations, and LAN team sharing.',
};

export const ProductShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('motion');
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [3, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.9, 1]);

  const isMotion = activeId === 'motion';
  const activeTab = isMotion
    ? MOTION_TAB
    : PRODUCT_SCREENSHOTS.find((t) => t.id === activeId) ?? PRODUCT_SCREENSHOTS[0];
  const allTabs = [MOTION_TAB, ...PRODUCT_SCREENSHOTS];

  return (
    <section id="showcase" ref={stageRef} className="relative pb-24 pt-20 sm:pt-28">
      <div className="mx-auto w-full max-w-[1840px] px-6 sm:px-12 lg:px-16 2xl:px-20">
        {/* Centered Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Interactive Interface
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            A private document workspace built for everyday clarity.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Stream answers, inspect verified source citations, protect sensitive information, and
            listen to spoken audio summaries—right in your browser with zero cloud roundtrips.
          </p>
        </div>

        {/* Clean Architectural Underline Tab Switcher */}
        <div className="mx-auto mb-10 flex max-w-4xl flex-wrap items-center justify-center gap-6 border-b border-white/[0.08]">
          {allTabs.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative inline-flex items-center gap-2 pb-3.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-[#00b91e]' : 'bg-zinc-700'
                  }`}
                />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="showcaseTabUnderline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#00b91e]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Architectural Product Stage */}
        <div className="relative" style={{ perspective: 1400 }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00b91e]/[0.06] blur-[140px]"
          />
          <motion.div
            style={{ rotateX, scale, opacity }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060709] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <BorderBeam size={280} duration={14} colorFrom="#00b91e" colorTo="#10b981" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#00b91e]/45 to-transparent"
            />

            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#111115] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 rounded border border-white/[0.07] bg-black/40 px-3 py-0.5 text-xs text-zinc-300">
                  guardrag.local · Private Session
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00b91e]/30 bg-[#00b91e]/10 px-3 py-0.5 text-xs font-medium text-[#00b91e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00b91e]" />
                {activeTab.badge}
              </span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060709]">
              {isMotion ? (
                <div className="h-full w-full">
                  <GuardRAGMotionDemo />
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTab.id}
                    src={(activeTab as (typeof PRODUCT_SCREENSHOTS)[number]).src}
                    alt={activeTab.title}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] bg-[#0e0e12] px-7 py-5 sm:flex-row sm:items-center">
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">{activeTab.title}</div>
                <p className="mt-1 text-sm sm:text-base leading-relaxed text-zinc-300">{activeTab.caption}</p>
              </div>
              <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
                <img src="/assets/logo.png" alt="" className="h-5 w-5 object-contain" />
                <img src="/assets/wordmark.png" alt="GuardRAG" className="h-4 w-auto object-contain" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
