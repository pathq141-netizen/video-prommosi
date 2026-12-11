#!/usr/bin/env python3
"""Analyze the supplied 18s music track and write audio-analysis.json."""
import json
from pathlib import Path
import librosa
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / 'public/assets/audio/music/main.wav'
OUT = ROOT / 'audio-analysis.json'
y, sr = librosa.load(AUDIO, sr=None, mono=True)
duration = float(librosa.get_duration(y=y, sr=sr))
tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr, units='frames')
beats = librosa.frames_to_time(beat_frames, sr=sr).tolist()
onset_env = librosa.onset.onset_strength(y=y, sr=sr)
onset_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, units='frames')
onsets = librosa.frames_to_time(onset_frames, sr=sr).tolist()
# Beat-aligned editorial boundaries; can be revised without changing the source assets.
boundaries = [0, 2.322, 5.213, 8.104, 10.983, 13.862, 16.753, duration]
data = {
  'source': 'public/assets/audio/music/main.wav',
  'durationSeconds': round(duration, 3),
  'sampleRate': sr,
  'estimatedBpm': float(np.asarray(tempo).reshape(-1)[0]),
  'beatTimesSeconds': [round(x, 3) for x in beats],
  'onsetTimesSeconds': [round(x, 3) for x in onsets],
  'sceneBoundariesSeconds': boundaries,
  'fps': 30,
  'durationInFrames': round(duration * 30)
}
OUT.write_text(json.dumps(data, indent=2), encoding='utf-8')
print(f'Wrote {OUT}; duration={duration:.3f}s; estimated BPM={data["estimatedBpm"]:.2f}')
