import React from 'react';
import {Composition} from 'remotion';
import {GuardRAGPromo, PROMO_DURATION, PROMO_FPS} from './GuardRAGPromo';
import {GuardRAGRealtimeApp} from './GuardRAGRealtimeApp';
import {GuardRAGGrand, GRAND_DURATION, GRAND_FPS} from './GuardRAGGrand';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GuardRAGPromo"
        component={GuardRAGPromo}
        durationInFrames={PROMO_DURATION}
        fps={PROMO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GuardRAGDemo"
        component={GuardRAGRealtimeApp}
        durationInFrames={1200}
        fps={60}
        width={1280}
        height={720}
      />
      <Composition
        id="GuardRAGGrand"
        component={GuardRAGGrand}
        durationInFrames={GRAND_DURATION}
        fps={GRAND_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
