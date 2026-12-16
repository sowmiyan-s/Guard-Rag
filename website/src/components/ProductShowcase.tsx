import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCT_SCREENSHOTS } from '../data/guardragData';
import { GuardRAGMotionDemo } from './GuardRAGMotionDemo';

const MOTION_TAB = {
  id: 'motion',
  label: 'Live Walkthrough',
  badge: 'Interactive',
  title: 'Real-Time Local Workflow',
  caption:
    'Watch document indexing, 4-tier privacy switching, citation-backed Q&A, and LAN sharing happen locally.',
};

export const ProductShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('motion');

  const isMotion = activeId === 'motion';
  const activeTab = isMotion
    ? MOTION_TAB
    : PRODUCT_SCREENSHOTS.find((t) => t.id === activeId) ?? PRODUCT_SCREENSHOTS[0];
  const allTabs = [MOTION_TAB, ...PRODUCT_SCREENSHOTS];

  return (
    <section id="showcase" className="relative pb-24 pt-20 sm:pt-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Left-Aligned Split Section Header (breaks centered AI formula) */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
              Product Walkthrough
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Built for everyday clarity.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Stream grounded answers, inspect exact citations, enforce privacy policies, and share across your office Wi-Fi.
          </p>
        </div>

        {/* Clean Underline Tab Switcher (no dot spam) */}
        <div className="mb-8 flex flex-wrap items-center gap-6 border-b border-white/[0.08]">
          {allTabs.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative pb-3.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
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

        {/* Clean Frameless Product Stage (no fake macOS dots, no BorderBeam) */}
        <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#090a0e]">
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
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            )}
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/[0.08] bg-[#090a0e] px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-base font-semibold text-white">{activeTab.title}</div>
              <p className="mt-0.5 text-sm text-zinc-400">{activeTab.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
