import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate, useCurrentFrame} from 'remotion';
import {Scene} from '../components/Scene';

const boundaries = [0, 2.322, 5.213, 8.104, 10.983, 13.862, 15.302, 16.753, 18];
const frame = (s: number) => Math.round(s * 30);

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f,[0,55],[0.78,1],{extrapolateRight:'clamp'});
  const opacity = interpolate(f,[0,10],[0,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'radial-gradient(circle at 50% 40%, #25265a, #080914 65%, #03040a)',justifyContent:'center',alignItems:'center'}}>
    <Img src={staticFile('assets/logo/alfath-logo.png')} style={{width:590,height:590,objectFit:'contain',transform:`scale(${scale})`,opacity,filter:'drop-shadow(0 0 48px #49baff66)'}}/>
    <div style={{position:'absolute',bottom:350,textAlign:'center',color:'white',fontFamily:'Arial',fontWeight:900,fontSize:78,letterSpacing:5}}>ALFATH MUSIC</div>
    <div style={{position:'absolute',bottom:270,textAlign:'center',color:'#8bdcff',fontFamily:'Arial',fontSize:30,letterSpacing:3}}>YOUR MUSIC, YOUR MOOD</div>
  </AbsoluteFill>;
};

export const AlfathPromo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor:'#070812'}}>
    <Audio src={staticFile('assets/audio/music/main.wav')} volume={0.92}/>
    <Sequence from={0} durationInFrames={frame(boundaries[1])}><Intro/></Sequence>
    <Sequence from={frame(boundaries[1])} durationInFrames={frame(boundaries[2])-frame(boundaries[1])}>
      <Scene image={staticFile('assets/images/home.png')} title="Apa itu Alfath Music?" subtitle="Aplikasi pemutar musik dengan tampilan modern." start={boundaries[1]} end={boundaries[2]}/>
    </Sequence>
    <Sequence from={frame(boundaries[2])} durationInFrames={frame(boundaries[3])-frame(boundaries[2])}>
      <Scene image={staticFile('assets/images/search.png')} title="Temukan musik favoritmu" subtitle="Jelajahi dan cari musik dengan mudah." start={boundaries[2]} end={boundaries[3]}/>
    </Sequence>
    <Sequence from={frame(boundaries[3])} durationInFrames={frame(boundaries[4])-frame(boundaries[3])}>
      <Scene image={staticFile('assets/images/library.png')} title="Koleksi musik" subtitle="Atur playlist dan nikmati koleksimu." start={boundaries[3]} end={boundaries[4]}/>
    </Sequence>
    <Sequence from={frame(boundaries[4])} durationInFrames={frame(boundaries[5])-frame(boundaries[4])}>
      <Scene image={staticFile('assets/images/favorites.png')} title="Lagu disukai" subtitle="Simpan lagu yang ingin kamu dengarkan lagi." start={boundaries[4]} end={boundaries[5]}/>
    </Sequence>
    <Sequence from={frame(boundaries[5])} durationInFrames={frame(boundaries[6])-frame(boundaries[5])}>
      <Scene image={staticFile('assets/images/now-playing.png')} title="Nikmati setiap suasana" subtitle="Jelajahi pilihan musik dan mood-mu." start={boundaries[5]} end={boundaries[6]}/>
    </Sequence>
    <Sequence from={frame(boundaries[6])} durationInFrames={frame(boundaries[7])-frame(boundaries[6])}>
      <Scene image={staticFile('assets/images/profile.png')} title="Atur pengalamanmu" subtitle="Personalisasi tampilan Alfath Music." start={boundaries[6]} end={boundaries[7]}/>
    </Sequence>
    <Sequence from={frame(boundaries[7])} durationInFrames={540-frame(boundaries[7])}>
      <AbsoluteFill style={{background:'radial-gradient(circle at 50% 40%, #25265a, #080914 65%, #03040a)',justifyContent:'center',alignItems:'center'}}>
        <Img src={staticFile('assets/logo/alfath-logo.png')} style={{width:500,height:500,objectFit:'contain'}}/>
        <div style={{position:'absolute',bottom:370,color:'white',fontFamily:'Arial',fontSize:76,fontWeight:900,letterSpacing:4}}>ALFATH MUSIC</div>
        <div style={{position:'absolute',bottom:290,color:'#8bdcff',fontFamily:'Arial',fontSize:32}}>Music Everywhere.</div>
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);
