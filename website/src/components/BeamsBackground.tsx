import React from 'react';

export const BeamsBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Clean obsidian-and-emerald hero backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-85"
        style={{ backgroundImage: 'url("/assets/hero-gradient.jpg")' }}
      />

      {/* Soft edge fade into #060709 canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,7,9,0.28) 0%, rgba(6,7,9,0.08) 45%, rgba(6,7,9,0.92) 92%, #060709 100%)',
        }}
      />
    </div>
  );
};

export default BeamsBackground;
