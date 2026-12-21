import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BorderBeam } from './BorderBeam';
import { GuardRAGMotionDemo } from './GuardRAGMotionDemo';

export const ProductShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.85, 1]);

  return (
    <section id="showcase" ref={stageRef} className="relative overflow-hidden pb-16 pt-16 sm:pb-20 sm:pt-20">
      <div
        aria-hidden="true"
        className="bg-arch-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Centered Bold Keynote Header (No Description) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ade80]">
            Product Film
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[54px]">
            See private AI{' '}
            <span
              style={{
                WebkitTextFillColor: 'transparent',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                backgroundImage: 'linear-gradient(135deg, #4ade80 0%, #00b91e 70%)',
              }}
            >
              in motion.
            </span>
          </h2>
        </motion.div>

        {/* Larger 3D Perspective Live Video Stage with Emerald BorderBeam */}
        <div style={{ perspective: 1400 }}>
          <motion.div
            style={{ rotateX, scale, opacity }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090a0e] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95),0_0_80px_-30px_rgba(0,185,30,0.22)]"
          >
            <BorderBeam size={320} duration={12} colorFrom="#00b91e" colorTo="#10b981" />
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060709]">
              <GuardRAGMotionDemo />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
