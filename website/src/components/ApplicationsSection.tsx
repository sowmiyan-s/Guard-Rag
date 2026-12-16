import React from 'react';
import { motion } from 'framer-motion';

interface ApplicationItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const APPLICATIONS: ApplicationItem[] = [
  {
    title: 'Use Any Ollama Model Based on Requirement',
    description:
      'Switch effortlessly between lightweight, fast models for everyday summaries and larger reasoning models for complex legal or financial analysis—all running locally via Ollama.',
    image: '/assets/feature-ollama.jpg',
    alt: 'Modular local Ollama AI model cartridges',
  },
  {
    title: 'Custom Controlling Confidentiality Level',
    description:
      'Adjust privacy enforcement dynamically to match your document sensitivity. Choose from baseline filtering up to strict PII, credential, and regulated compliance masking.',
    image: '/assets/feature-confidentiality.jpg',
    alt: 'Precision multi-tier confidentiality control dial',
  },
  {
    title: 'Shared Across the Local Network',
    description:
      'Broadcast your private workspace over your office Wi-Fi or local LAN. Teammates can query indexed documents directly from their browser with zero external internet uploads.',
    image: '/assets/feature-lan.jpg',
    alt: 'Private local network workstation nodes inside protective dome',
  },
  {
    title: 'Share With Access Control of the Chat Session',
    description:
      'Stay in full command of every shared session. Grant read-only query access to guests while keeping document uploads, system settings, and host controls strictly locked.',
    image: '/assets/feature-access.jpg',
    alt: 'Cryptographic glass shield and hardware key for session access control',
  },
  {
    title: 'Completely Offline, No Internet Required',
    description:
      'Operates in 100% air-gapped environments. From document parsing and vector indexing to AI reasoning and voice synthesis, nothing ever leaves your machine.',
    image: '/assets/feature-offline.jpg',
    alt: 'Air-gapped offline carbon-titanium cube inside emerald ring',
  },
];

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="relative border-t border-white/[0.08] bg-[#060709] pt-20 sm:pt-28"
    >
      {/* Left-Aligned Section Header */}
      <div className="mx-auto mb-14 max-w-6xl px-6 sm:px-10">
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
          Applications &amp; Control
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          Built for real-world control.
        </h2>
      </div>

      {/* Edge-to-Edge Alternating Split Rows with Scroll Reveals */}
      <div className="w-full border-y border-white/[0.08] divide-y divide-white/[0.08]">
        {APPLICATIONS.map((item, idx) => {
          const imageFirst = idx % 2 === 0;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group grid w-full grid-cols-1 lg:grid-cols-2"
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-[#050608] ${
                  imageFirst
                    ? 'lg:order-1 lg:border-r lg:border-white/[0.08]'
                    : 'lg:order-2 lg:border-l lg:border-white/[0.08]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div
                className={`relative flex flex-col justify-center bg-[#060709] px-8 py-14 sm:px-14 lg:px-20 xl:px-28 lg:py-20 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="mb-4 font-mono text-xs font-semibold tracking-wider text-[#00b91e]">
                  0{idx + 1}
                </div>
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ApplicationsSection;
