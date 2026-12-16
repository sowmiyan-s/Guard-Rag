import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { PRODUCT_SCREENSHOTS } from '../data/guardragData';
import { BorderBeam } from './BorderBeam';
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
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.85, 1]);

  const isMotion = activeId === 'motion';
  const activeTab = isMotion
    ? MOTION_TAB
    : PRODUCT_SCREENSHOTS.find((t) => t.id === activeId) ?? PRODUCT_SCREENSHOTS[0];
  const allTabs = [MOTION_TAB, ...PRODUCT_SCREENSHOTS];

  return (
    <section id="showcase" ref={stageRef} className="relative overflow-hidden pb-24 pt-20 sm:pt-28">
      <div aria-hidden="true" className="bg-arch-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_25%,transparent_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Left-Aligned Split Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
              Product Walkthrough
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Built for everyday clarity.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Stream grounded answers, inspect exact citations, enforce privacy policies, and share across your office Wi-Fi.
          </p>
        </motion.div>

        {/* Clean Underline Tab Switcher */}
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

        {/* 3D Perspective Product Stage with Emerald BorderBeam */}
        <div style={{ perspective: 1400 }}>
          <motion.div
            style={{ rotateX, scale, opacity }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090a0e] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <BorderBeam size={260} duration={12} colorFrom="#00b91e" colorTo="#10b981" />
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
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
