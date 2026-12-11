import React from 'react';
import {Composition} from 'remotion';
import {AlfathPromo} from './scenes/AlfathPromo';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AlfathPromo"
    component={AlfathPromo}
    durationInFrames={540}
    fps={30}
    width={1080}
    height={1920}
  />
);
