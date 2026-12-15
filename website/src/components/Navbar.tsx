import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { REPO_META } from '../data/guardragData';

const NAV_LINKS = [
  { label: 'Overview', href: '#showcase' },
  { label: 'How It Works', href: '#story' },
  { label: 'Applications', href: '#applications' },
  { label: 'Comparison', href: '#comparison' },
];

interface NavbarProps {
  isDocs?: boolean;
  onOpenDocs: () => void;
  onGoHome: (anchor?: string) => void;
}

<<<<<<< HEAD
export const Navbar: React.FC<NavbarProps> = ({ isDocs = false, onOpenDocs, onGoHome }) => {
  const [scrolled, setScrolled] = useState(false);
=======
export const Navbar: React.FC<NavbarProps> = ({
  isDocs = false,
  theme,
  onToggleTheme,
  onOpenDocs,
  onGoHome,
}) => {
>>>>>>> 12e13420b706e0c7203b43e04821e2bc698b3129
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  return (
    <header
<<<<<<< HEAD
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || isDocs
          ? 'border-white/[0.1] bg-[#060709]/95 backdrop-blur-2xl'
          : 'border-white/[0.07] bg-[#060709]/80 backdrop-blur-xl'
      }`}
=======
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.1] bg-black transition-colors duration-300"
>>>>>>> 12e13420b706e0c7203b43e04821e2bc698b3129
    >
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#00b91e]"
      />

      <div className="mx-auto flex h-14 w-full max-w-[1840px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <img
            src="./assets/logo.png"
            alt=""
            className="h-6 w-6 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <img
            src="./assets/wordmark.png"
            alt="GuardRAG"
            className="h-5 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-7 lg:flex shrink-0" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (isDocs) {
                  e.preventDefault();
                  onGoHome(link.href);
                }
              }}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenDocs}
            className={`text-sm font-medium transition-colors whitespace-nowrap ${
              isDocs ? 'text-[#00b91e] font-semibold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Documentation
          </button>
        </nav>

        <div className="hidden items-center gap-3 lg:flex shrink-0">
          <a
            href={REPO_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 border border-white/[0.12] bg-white/[0.03] px-3.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
          >
            <svg className="h-3.5 w-3.5 fill-current text-zinc-300" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            href="#quickstart"
            onClick={(e) => {
              if (isDocs) {
                e.preventDefault();
                onGoHome('#quickstart');
              }
            }}
            className="inline-flex h-9 items-center bg-[#00b91e] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#060709] transition-colors hover:bg-[#14cf32] whitespace-nowrap"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-white/[0.04] text-zinc-200 lg:hidden"
        >
          <span className="font-mono text-sm">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {mobileOpen && (
<<<<<<< HEAD
        <div className="border-t border-white/[0.08] bg-[#060709]/98 px-6 py-4 backdrop-blur-2xl lg:hidden">
=======
        <div className="border-t border-white/[0.08] bg-black px-6 py-4 lg:hidden">
>>>>>>> 12e13420b706e0c7203b43e04821e2bc698b3129
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (isDocs) {
                    e.preventDefault();
                    onGoHome(link.href);
                  }
                }}
                className="py-2 text-sm font-medium text-zinc-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDocs();
              }}
              className={`py-2 text-left text-sm font-medium ${
                isDocs ? 'text-[#00b91e]' : 'text-zinc-300 hover:text-white'
              }`}
            >
              Documentation
            </button>
            <div className="flex items-center gap-3 pt-3 border-t border-white/[0.08]">
              <a
                href={REPO_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-white/[0.12] py-2.5 text-center text-xs font-semibold text-white"
              >
                GitHub
              </a>
              <a
                href="#quickstart"
                onClick={() => setMobileOpen(false)}
                className="flex-1 bg-[#00b91e] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#060709]"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
