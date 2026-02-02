# Video Subtitles Pro

<div align="center">

[![Watch Demo](https://cdn.loom.com/sessions/thumbnails/29a1c168217240198ea8be4fd0e57da8-full-play.gif)](https://www.loom.com/share/29a1c168217240198ea8be4fd0e57da8)

*Click to watch demo*

</div>

Automatically add word-by-word animated subtitles to videos using AI transcription and Remotion.

## How It Works

1. **Transcribe** - Uses OpenAI Whisper to generate word-level timestamps
2. **Render** - Remotion overlays animated subtitles on the video
3. **Export** - Outputs a new video with burned-in subtitles

## Features

- Word-by-word subtitle animation (TikTok/Reels style)
- AI-powered transcription with precise timing
- Customizable fonts and styles
- React-based video composition (Remotion)

## Tech Stack

| Component | Technology |
|-----------|------------|
| Video Rendering | Remotion (React) |
| Transcription | OpenAI Whisper API |
| Styling | Tailwind CSS |
| Language | TypeScript |

## Project Structure
```
video-subtitles-pro/
├── src/
│   ├── components/       # React components for subtitles
│   ├── Root.tsx          # Main Remotion composition
│   └── index.ts          # Entry point
├── scripts/
│   └── transcribe.py     # Whisper transcription script
├── public/
│   ├── video.mp4         # Input video (add your own)
│   └── words.json        # Transcription output
└── package.json
```

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+
- ffmpeg

### Installation
```bash
# Clone the repo
git clone https://github.com/IgnacioGentili/video-subtitles-pro.git
cd video-subtitles-pro

# Install Node dependencies
npm install

# Install Python dependencies (for transcription)
cd scripts
pip install openai
```

### Usage

**1. Add your video**
Place your video file as `public/video.mp4`

**2. Transcribe (get word timestamps)**
```bash
cd scripts
python transcribe.py
```
This generates `public/words.json` with word-level timestamps.

**3. Preview**
```bash
npm run dev
```
Opens Remotion Studio to preview the subtitled video.

**4. Render final video**
```bash
npx remotion render
```
Outputs the final video to `out/` folder.

## Customization

Edit `src/components/` to customize:
- Font family and size
- Animation style (fade, pop, highlight)
- Subtitle position
- Colors and shadows

## License

MIT
