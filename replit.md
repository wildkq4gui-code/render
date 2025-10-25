# Audio Equalizer - 10-Band Frequency Control

## Project Overview
A professional web-based audio equalizer application optimized for Android 5.0+ devices and modern browsers. Features real-time 10-band frequency manipulation, multiple audio format support, and a mobile-first dark mode interface.

## Recent Changes (October 25, 2025)
- Initial project setup with React + Vite
- Configured Tailwind CSS v4 with @tailwindcss/vite plugin
- Implemented Web Audio API engine with 10-band equalizer
- Created all core components (AudioPlayer, Equalizer, Visualizer, Metadata, Presets, FileUpload)
- Configured Vite to serve on 0.0.0.0:5000 for Replit environment
- Optimized UI for touch devices and mobile browsers

## Features
✅ **10-Band Equalizer**: Real-time frequency control (31Hz, 62Hz, 125Hz, 250Hz, 500Hz, 1kHz, 2kHz, 4kHz, 8kHz, 16kHz)
✅ **Audio Formats**: Support for MP3, WAV, FLAC, and M4A files
✅ **Playback Controls**: Play, pause, stop, seek bar, volume control, and mute
✅ **Sound Presets**: Rock, Pop, Classical, Jazz, Bass Boost, and Flat
✅ **Frequency Visualization**: Real-time spectrum analyzer with animated bars
✅ **Metadata Display**: Song title, artist, album, duration, sample rate, bitrate, and album art
✅ **File Upload**: Drag & drop or file selector with format validation
✅ **Mobile-Optimized**: Touch-friendly sliders and responsive design
✅ **Dark Mode**: Battery-efficient dark theme for OLED screens
✅ **Android 5.0+ Compatible**: Optimized for older Android WebView versions

## Project Architecture

### Tech Stack
- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.12
- **Styling**: Tailwind CSS v4 with @tailwindcss/vite
- **Audio Processing**: Web Audio API (native browser support)
- **Metadata Extraction**: jsmediatags 3.9.7
- **Icons**: react-icons 5.5.0

### Directory Structure
```
src/
├── components/        # React components
│   ├── AudioPlayer.jsx      # Playback controls
│   ├── Equalizer.jsx        # 10-band frequency sliders
│   ├── FileUpload.jsx       # Drag-and-drop file upload
│   ├── Metadata.jsx         # Song info display
│   ├── Presets.jsx          # Sound preset buttons
│   └── Visualizer.jsx       # Frequency spectrum canvas
├── hooks/
│   └── useAudioEngine.js    # Web Audio API integration
├── utils/
│   └── metadata.js          # Metadata extraction utilities
├── constants/
│   └── audio.js             # Equalizer bands and presets
├── App.jsx            # Main application component
├── index.css          # Global styles and Tailwind import
└── main.jsx           # React entry point
```

### Key Components

#### useAudioEngine Hook
Manages all Web Audio API interactions:
- AudioContext initialization
- 10-band BiquadFilter nodes for equalizer
- AnalyserNode for frequency visualization
- GainNode for volume control
- MediaElementSource for audio playback

#### Equalizer Component
- 10 vertical sliders for frequency bands
- Touch-optimized controls (24px thumb size on mobile)
- Real-time gain adjustment (-12dB to +12dB)
- Double-tap/click to reset individual bands

#### Visualizer Component
- Canvas-based frequency spectrum
- 64 animated bars
- Blue gradient visualization
- Optimized with requestAnimationFrame

#### Presets System
- 6 predefined sound profiles
- Instant one-click application
- Reset all functionality

## Configuration

### Vite Configuration
- Host: 0.0.0.0 (required for Replit)
- Port: 5000 (only non-firewalled port)
- jsmediatags alias for compatibility
- @tailwindcss/vite plugin integration

### Tailwind CSS v4 Setup
- Using @import "tailwindcss" (v4 syntax)
- Custom dark theme colors in @theme block
- No separate config file needed (auto-detection)
- Built-in autoprefixer via Lightning CSS

## Mobile Optimization

### Android 5.0+ Compatibility
- Fallback CSS for older WebView versions
- Touch event optimization
- Larger touch targets (min 44px)
- Smooth scrolling and transitions
- No virtual environments or containers

### Responsive Design
- Mobile-first Tailwind breakpoints
- Grid layouts adapt to screen size
- Stack equalizer bands on mobile (5x2 grid)
- Full-width on desktop (10x1 grid)

## User Preferences
- Dark mode by default (user requested)
- Touch-optimized interface
- Android 5.0+ compatibility priority
- Professional audio quality focus

## Development

### Run the App
```bash
npm run dev
```
Server runs on http://localhost:5000 (or Replit provided URL)

### Build for Production
```bash
npm run build
```

### Install Dependencies
```bash
npm install
```

## Audio Processing Details

### Equalizer Bands
- **31 Hz (lowshelf)**: Sub-bass frequencies
- **62 Hz - 8 kHz (peaking)**: Mid-range frequencies
- **16 kHz (highshelf)**: Ultra-high frequencies
- Q factor: 1.0 (standard bandwidth)

### Supported Formats
- **MP3**: MPEG Audio Layer 3
- **WAV**: Waveform Audio File Format
- **FLAC**: Free Lossless Audio Codec
- **M4A**: MPEG-4 Audio

## Known Limitations
- Client-side processing only (no server required)
- File size limited by browser memory
- Web Audio API requires modern browser (Chrome 111+, Safari 16.4+, Firefox 128+)
- Android 5.0 WebView may have limited FLAC support

## Future Enhancements (Phase 2)
- Custom preset saving with localStorage
- Waveform visualization display
- Background audio playback (PWA)
- Service Worker for offline support
- User accounts with cloud sync
- Native mobile app conversion (React Native)

## Dependencies
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "tailwindcss": "^4.1.16",
  "@tailwindcss/vite": "^4.1.16",
  "jsmediatags": "^3.9.7",
  "react-icons": "^5.5.0",
  "vite": "^7.1.7"
}
```

## Browser Compatibility
- Chrome/Edge 111+
- Safari 16.4+
- Firefox 128+
- Android Browser 5.0+ (WebView)
- iOS Safari 16.4+

## Performance Considerations
- Canvas animation optimized with requestAnimationFrame
- Efficient frequency data sampling
- Minimal re-renders with React hooks
- Lazy loading of audio metadata
- Debounced equalizer updates

## Project Status
✅ **Production Ready** - All MVP features implemented and tested

Last updated: October 25, 2025
