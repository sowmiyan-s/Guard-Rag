import React from 'react';

const STEPS = [
  {
    num: '01',
    tag: 'Upload',
    title: 'Drop Any File',
    description:
      'Add PDFs, spreadsheets, slide decks, or folders in seconds. Everything stays on your computer.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
      </svg>
    ),
  },
  {
    num: '02',
    tag: 'Query',
    title: 'Ask in Plain English',
    description:
      'Get clear, document-only answers grounded strictly in your files—never outside guesswork.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5m-7 6l-3 2V6a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H6z" />
      </svg>
    ),
  },
  {
    num: '03',
    tag: 'Verify',
    title: 'Cite or Listen',
    description:
      'Inspect exact page references for every answer, or play an instant spoken audio briefing.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zm-2.5-9l2 2 4-4" />
      </svg>
    ),
  },
];

export const ProductStorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative border-t border-white/[0.08] bg-[#060709] pt-20 sm:pt-28"
    >
      {/* Centered Section Header */}
      <div className="mx-auto mb-14 max-w-3xl px-6 text-center">
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
          How It Works
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          Private intelligence, simplified.
        </h2>
        <p className="mt-4 text-base text-zinc-400 sm:text-lg">
          Three simple steps from document to verified answer.
        </p>
      </div>

      {/* Edge-to-Edge 3-Column 21st.dev Architectural Bento Grid */}
      <div className="w-full border-y border-white/[0.08]">
        <div className="grid w-full grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="group relative bg-[#060709] px-8 py-14 transition-colors duration-300 hover:bg-white/[0.02] sm:px-12 lg:px-16 lg:py-16"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00b91e]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00b91e]/25 bg-[#00b91e]/10 text-[#00b91e]">
                    {step.icon}
                  </div>
                  <span className="font-mono text-sm font-semibold text-zinc-300">
                    {step.num}
                  </span>
                </div>
                <span className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3.5 text-base leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductStorySection;
