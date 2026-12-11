import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {image: string; title: string; subtitle?: string; start: number; end: number; accent?: string};
export const Scene: React.FC<Props> = ({image, title, subtitle, start, end, accent = '#8bdcff'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Sequence resets the child frame to zero at each scene boundary.
  const local = frame;
  const duration = Math.round((end - start) * fps);
  const opacity = interpolate(local, [0, 12, duration - 12, duration], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const y = interpolate(local, [0, 18], [46, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = interpolate(local, [0, duration], [1.04, 1.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity, justifyContent: 'center', alignItems: 'center', backgroundColor: '#080914'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 28%, #20264b 0%, #0b0d1a 48%, #05060c 100%)'}} />
      <div style={{position:'absolute', inset:0, display:'flex', justifyContent:'center', alignItems:'center'}}>
        <Img src={image} style={{height:'76%', width:'auto', maxWidth:'88%', objectFit:'contain', borderRadius:38, boxShadow:'0 30px 100px #000a', transform:`scale(${scale})`}} />
      </div>
      <div style={{position:'absolute', left:72, right:72, bottom:190, textAlign:'center', transform:`translateY(${y}px)`}}>
        <div style={{fontFamily:'Arial, sans-serif', fontSize:76, fontWeight:900, lineHeight:1.04, letterSpacing:-2, color:'#fff', textShadow:'0 8px 32px #000', opacity:opacity}}>
          {title}
        </div>
        {subtitle ? <div style={{marginTop:28, fontFamily:'Arial, sans-serif', fontSize:34, lineHeight:1.35, color:accent, fontWeight:600, textShadow:'0 4px 20px #000'}}>{subtitle}</div> : null}
      </div>
      <div style={{position:'absolute', top:82, left:72, right:72, height:3, background:'#ffffff24'}}>
        <div style={{height:3, width:`${Math.max(0,Math.min(100,(frame/(duration))*100))}%`, background:accent}} />
      </div>
    </AbsoluteFill>
  );
};
