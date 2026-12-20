import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    num: '01',
    q: 'Does any file or text ever leave my computer?',
    a: 'No. GuardRAG is 100% offline and air-gapped. File extraction, vector search, AI reasoning, and audio generation happen exclusively on your local machine with zero cloud telemetry.',
  },
  {
    num: '02',
    q: 'Do I need an OpenAI key or monthly cloud subscription?',
    a: 'Never. GuardRAG connects directly to free local models running on your machine via Ollama (such as Llama 3.2, Gemma 3, or Mistral). There are zero subscriptions or API bills.',
  },
  {
    num: '03',
    q: 'What document types are supported?',
    a: 'Drop in PDFs, Word files (.docx), Excel spreadsheets (.xlsx), PowerPoint slides (.pptx), HTML pages, CSV, JSON, markdown, or entire folders at once.',
  },
  {
    num: '04',
    q: 'Can colleagues on my office Wi-Fi view the documents?',
    a: 'Yes. Broadcast a secure session link over your local Wi-Fi. Teammates can query your documents in their browser while host controls and uploads remain strictly locked.',
  },
];

export const QuickstartSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copyInstall = () => {
    navigator.clipboard.writeText('pip install guard-rag && guard-rag');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="quickstart"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#060709] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Compact Quick Install Command Bar (21st.dev Terminal Pill) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex flex-col items-start justify-between gap-6 border-b border-white/[0.08] pb-12 sm:flex-row sm:items-center"
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
              Quick Start
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
              Install &amp; launch in seconds.
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl border border-white/[0.1] bg-[#0b0c10] px-4 py-3 font-mono text-xs shadow-lg sm:text-sm">
            <span className="text-[#00b91e]">$</span>
            <span className="text-zinc-100">pip install guard-rag &amp;&amp; guard-rag</span>
            <button
              type="button"
              onClick={copyInstall}
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#00b91e]/45 hover:bg-white/[0.08] hover:text-white"
            >
              {copied ? <span className="text-[#00b91e]">Copied</span> : 'Copy'}
            </button>
          </div>
        </motion.div>

        {/* Numbered Hairline FAQ List */}
        <div className="border-t border-white/[0.08]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.num} className="border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors focus:outline-none sm:py-9"
                >
                  <div className="flex items-baseline gap-6 sm:gap-12">
                    <span className="font-mono text-sm font-medium text-zinc-500 transition-colors group-hover:text-[#00b91e]">
                      {faq.num}
                    </span>
                    <span className="text-xl font-medium tracking-[-0.02em] text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:text-[26px]">
                      {faq.q}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 text-zinc-500 transition-all duration-300 group-hover:text-[#00b91e] ${
                      isOpen ? 'rotate-45 text-[#00b91e]' : ''
                    }`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, y: -6 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-10 pr-10 text-base leading-relaxed text-zinc-400 sm:pl-16 sm:text-lg">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickstartSection;
