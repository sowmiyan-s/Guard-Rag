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
    title: 'Run any local Ollama model.',
    description:
      'Switch between fast lightweight models for quick summaries and larger models for legal or financial analysis—all running locally on your machine.',
    image: '/assets/feature-ollama.jpg',
    alt: 'Modular local Ollama AI model cartridges',
  },
  {
    title: 'Control privacy per document.',
    description:
      'Set the right protection level for every file, from baseline prompt filtering to strict PII, credential, and compliance redaction.',
    image: '/assets/feature-confidentiality.jpg',
    alt: 'Precision multi-tier confidentiality control dial',
  },
  {
    title: 'Share across your office Wi-Fi.',
    description:
      'Open a private link on your local network so teammates can ask questions in their browser—with zero internet uploads.',
    image: '/assets/feature-lan.jpg',
    alt: 'Private local network workstation nodes inside protective dome',
  },
  {
    title: 'Share with strict access control.',
    description:
      'Choose read-only or interactive chat, hide past history if needed, and keep uploads and host settings locked down.',
    image: '/assets/feature-access.jpg',
    alt: 'Cryptographic glass shield and hardware key for session access control',
  },
  {
    title: 'Works completely offline.',
    description:
      'Built for air-gapped environments. Parsing, vector search, reasoning, and voice briefings never leave your device.',
    image: '/assets/feature-offline.jpg',
    alt: 'Air-gapped offline carbon-titanium cube inside emerald ring',
  },
];

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="relative border-t border-white/[0.08] bg-[#060709] pt-16 sm:pt-20"
    >
      {/* Left-Aligned Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-10 max-w-6xl px-6 sm:px-10"
      >
        <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
          Applications &amp; Control
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          Built for real-world control.
        </h2>
      </motion.div>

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
                className={`relative aspect-video w-full overflow-hidden bg-[#050608] ${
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
