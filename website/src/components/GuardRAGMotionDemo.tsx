import React, { useEffect, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { GuardRAGPromo, PROMO_DURATION, PROMO_FPS } from './GuardRAGPromo';

export const GuardRAGMotionDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!paused) playerRef.current?.play();
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !paused) {
            playerRef.current?.play();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [paused]);

  const togglePlayback = () => {
    if (paused) {
      playerRef.current?.play();
      setPaused(false);
    } else {
      playerRef.current?.pause();
      setPaused(true);
    }
  };

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-[#060709] select-none">
      <div className="h-full w-full pointer-events-none">
        <Player
          ref={playerRef}
          component={GuardRAGPromo}
          durationInFrames={PROMO_DURATION}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={PROMO_FPS}
          autoPlay
          loop
          initiallyMuted
          acknowledgeRemotionLicense
          controls={false}
          clickToPlay={false}
          style={{
            width: '100%',
            height: '100%',
          }}
        />
      </div>

      {/* WCAG 2.2.2 accessible Pause/Play control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={paused ? 'Play promo video' : 'Pause promo video'}
        className="absolute bottom-3 right-3 z-20 rounded-md border border-white/[0.12] bg-[#0a0b0f]/85 px-2.5 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-white/[0.25] hover:text-white"
      >
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  );
};

export default GuardRAGMotionDemo;
