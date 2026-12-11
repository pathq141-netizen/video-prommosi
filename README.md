# Alfath Music Promo

Motion-graphics project built with Remotion. The only application screenshots and logo used by the composition are the files supplied in the two user ZIP archives. No remote image URLs are used.

## Specs
- 1080x1920 (9:16), 30 FPS, 540 frames / 18 seconds
- Main soundtrack: `public/assets/audio/music/main.wav`
- Beat/onset analysis: `scripts/analyze-audio.py`
- Timing data: `audio-analysis.json`

## Local render
Requirements: Node.js 20+, Python 3.11+, FFmpeg (Remotion/Chromium dependencies may be installed automatically on supported systems).

```bash
npm install
python -m pip install librosa soundfile numpy
npm run analyze
npm run render
```

Output: `out/alfath-music-promo.mp4`

Preview:
```bash
npm start
```

## GitHub Actions
1. Create a GitHub repository and push this project to the `main` branch.
2. GitHub Actions runs automatically on pushes to `main`.
3. Or open **Actions → Render Alfath Music Promo → Run workflow**.
4. Open the completed run and download the `alfath-music-promo` artifact.

The workflow installs Python/Node dependencies, regenerates beat/onset analysis, renders MP4, and uploads it as an artifact.

## Asset provenance
All visuals in `public/assets/images/` and `public/assets/logo/` are copied from `A WEBSITE30.zip`. The selected soundtrack and supplied sound effects are copied from `Alfath_Aesthetic_Audio_Pack(1).zip`. The composition does not load visual assets from the internet.
