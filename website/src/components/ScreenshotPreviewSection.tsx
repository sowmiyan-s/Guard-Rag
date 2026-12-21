import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCT_SCREENSHOTS } from '../data/guardragData';
import { BorderBeam } from './BorderBeam';

export const ScreenshotPreviewSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PRODUCT_SCREENSHOTS[0].id);
  const activeTab =
    PRODUCT_SCREENSHOTS.find((t) => t.id === activeId) ?? PRODUCT_SCREENSHOTS[0];

  return (
    <section
      id="previews"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#060709] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="bg-arch-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_25%,transparent_100%)]"
      />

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
              Interface Previews
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Explore every screen.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Inspect the workspace, privacy policy controls, citation-backed chat, and LAN sharing interface.
          </p>
        </motion.div>

        {/* Clean Underline Tab Switcher */}
        <div className="mb-8 flex flex-wrap items-center gap-6 border-b border-white/[0.08]">
          {PRODUCT_SCREENSHOTS.map((tab) => {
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
                    layoutId="screenshotTabUnderline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#00b91e]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Full-Frame Screenshot Stage with BorderBeam */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090a0e] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
        >
          <BorderBeam size={260} duration={12} colorFrom="#00b91e" colorTo="#10b981" />
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060709] p-2 sm:p-4">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeTab.id}
                src={activeTab.src}
                alt={activeTab.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full rounded-lg object-contain"
              />
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/[0.08] bg-[#090a0e] px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-base font-semibold text-white">{activeTab.title}</div>
              <p className="mt-0.5 text-sm text-zinc-400">{activeTab.caption}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ScreenshotPreviewSection;
