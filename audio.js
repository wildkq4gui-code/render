// 10-band equalizer frequency bands
export const EQUALIZER_BANDS = [
  { frequency: 31, label: '31 Hz', type: 'lowshelf' },
  { frequency: 62, label: '62 Hz', type: 'peaking' },
  { frequency: 125, label: '125 Hz', type: 'peaking' },
  { frequency: 250, label: '250 Hz', type: 'peaking' },
  { frequency: 500, label: '500 Hz', type: 'peaking' },
  { frequency: 1000, label: '1 kHz', type: 'peaking' },
  { frequency: 2000, label: '2 kHz', type: 'peaking' },
  { frequency: 4000, label: '4 kHz', type: 'peaking' },
  { frequency: 8000, label: '8 kHz', type: 'peaking' },
  { frequency: 16000, label: '16 kHz', type: 'highshelf' },
];

// Predefined equalizer presets
export const PRESETS = {
  flat: {
    name: 'Flat',
    icon: '─',
    gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  rock: {
    name: 'Rock',
    icon: '🎸',
    gains: [5, 3, -2, -3, -1, 1, 3, 4, 5, 5],
  },
  pop: {
    name: 'Pop',
    icon: '🎵',
    gains: [-1, -1, 0, 2, 4, 4, 2, 0, -1, -1],
  },
  classical: {
    name: 'Classical',
    icon: '🎻',
    gains: [4, 3, 2, 0, -1, -1, 0, 2, 3, 4],
  },
  jazz: {
    name: 'Jazz',
    icon: '🎷',
    gains: [3, 2, 1, 1, -1, -1, 0, 1, 2, 3],
  },
  bassBoost: {
    name: 'Bass Boost',
    icon: '🔊',
    gains: [8, 6, 5, 3, 1, 0, 0, 0, 0, 0],
  },
};

// Supported audio file formats
export const SUPPORTED_FORMATS = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/flac', 'audio/mp4', 'audio/m4a', 'audio/x-m4a'];

// Gain range for equalizer bands (in dB)
export const GAIN_MIN = -12;
export const GAIN_MAX = 12;
export const GAIN_DEFAULT = 0;
