import { useState, useRef, useEffect, useCallback } from 'react';
import { EQUALIZER_BANDS, GAIN_DEFAULT } from '../constants/audio';

export const useAudioEngine = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [sampleRate, setSampleRate] = useState(null);
  const [bitrate, setBitrate] = useState(null);
  const [error, setError] = useState(null);

  const audioContextRef = useRef(null);
  const audioElementRef = useRef(null);
  const sourceNodeRef = useRef(null);
  const gainNodeRef = useRef(null);
  const analyserRef = useRef(null);
  const filtersRef = useRef([]);
  const animationFrameRef = useRef(null);
  const objectURLRef = useRef(null);

  // Initialize audio context and nodes
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048;
      analyserRef.current.smoothingTimeConstant = 0.8;
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.gain.value = volume;

      // Create 10-band equalizer filters with correct types
      EQUALIZER_BANDS.forEach((band, index) => {
        const filter = audioContextRef.current.createBiquadFilter();
        filter.type = band.type;
        filter.frequency.value = band.frequency;
        filter.Q.value = band.type === 'peaking' ? 1.0 : 0.7;
        filter.gain.value = GAIN_DEFAULT;
        filtersRef.current[index] = filter;
      });
    }
  }, [volume]);

  // Disconnect all audio nodes
  const disconnectNodes = useCallback(() => {
    try {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
      }
      
      filtersRef.current.forEach(filter => {
        if (filter) {
          filter.disconnect();
        }
      });
      
      if (analyserRef.current) {
        analyserRef.current.disconnect();
        analyserRef.current.connect(gainNodeRef.current);
      }
      
      if (gainNodeRef.current) {
        gainNodeRef.current.disconnect();
        gainNodeRef.current.connect(audioContextRef.current.destination);
      }
    } catch (e) {
      console.warn('Error disconnecting audio nodes:', e);
    }
  }, []);

  // Load audio file
  const loadAudio = useCallback((file) => {
    setError(null);
    
    try {
      initAudioContext();

      // Stop and clean up previous audio
      if (audioElementRef.current) {
        audioElementRef.current.pause();
        audioElementRef.current.currentTime = 0;
        audioElementRef.current.src = '';
      }

      // Revoke previous object URL to prevent memory leak
      if (objectURLRef.current) {
        URL.revokeObjectURL(objectURLRef.current);
        objectURLRef.current = null;
      }

      // Disconnect existing nodes
      disconnectNodes();

      const audio = new Audio();
      audio.crossOrigin = 'anonymous';
      audioElementRef.current = audio;

      const url = URL.createObjectURL(file);
      objectURLRef.current = url;
      audio.src = url;

      audio.addEventListener('loadedmetadata', () => {
        if (isNaN(audio.duration) || audio.duration === Infinity) {
          setError('Unable to read audio file duration. File may be corrupted.');
          return;
        }
        setDuration(audio.duration);
        setSampleRate(audioContextRef.current.sampleRate);
        setBitrate(Math.round((file.size * 8) / audio.duration / 1000));
      });

      audio.addEventListener('error', (e) => {
        console.error('Audio loading error:', e);
        setError(`Failed to load audio file: ${audio.error?.message || 'Unsupported format'}`);
      });

      audio.addEventListener('timeupdate', () => {
        setCurrentTime(audio.currentTime);
      });

      audio.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });

      // Create source node and connect the audio graph
      const source = audioContextRef.current.createMediaElementSource(audio);
      sourceNodeRef.current = source;

      // Connect filters in series: source -> filter1 -> filter2 -> ... -> analyser -> gain -> destination
      let currentNode = source;
      filtersRef.current.forEach((filter) => {
        currentNode.connect(filter);
        currentNode = filter;
      });

      currentNode.connect(analyserRef.current);
      analyserRef.current.connect(gainNodeRef.current);
      gainNodeRef.current.connect(audioContextRef.current.destination);

      setAudioFile(file);
    } catch (err) {
      console.error('Error loading audio:', err);
      setError('Failed to initialize audio playback. Please try again.');
    }
  }, [initAudioContext, disconnectNodes]);

  // Playback controls
  const play = useCallback(() => {
    if (audioElementRef.current && audioContextRef.current) {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      audioElementRef.current.play().catch(err => {
        console.error('Playback error:', err);
        setError('Failed to play audio. Please try again.');
      });
      setIsPlaying(true);
    }
  }, []);

  const pause = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const stop = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, []);

  const seek = useCallback((time) => {
    if (audioElementRef.current) {
      audioElementRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const changeVolume = useCallback((newVolume) => {
    setVolume(newVolume);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = newVolume;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = newMuted ? 0 : volume;
      }
      return newMuted;
    });
  }, [volume]);

  const setEqualizerGain = useCallback((bandIndex, gain) => {
    if (filtersRef.current[bandIndex]) {
      filtersRef.current[bandIndex].gain.value = gain;
    }
  }, []);

  const getFrequencyData = useCallback(() => {
    if (!analyserRef.current) return new Uint8Array(0);
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);
    return dataArray;
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearAudioFile = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.src = '';
      audioElementRef.current = null;
    }
    if (objectURLRef.current) {
      URL.revokeObjectURL(objectURLRef.current);
      objectURLRef.current = null;
    }
    disconnectNodes();
    setAudioFile(null);
    setDuration(0);
    setCurrentTime(0);
    setIsPlaying(false);
    setSampleRate(null);
    setBitrate(null);
    setError(null);
  }, [disconnectNodes]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
        audioElementRef.current.src = '';
        audioElementRef.current = null;
      }
      if (objectURLRef.current) {
        URL.revokeObjectURL(objectURLRef.current);
        objectURLRef.current = null;
      }
      disconnectNodes();
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [disconnectNodes]);

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    audioFile,
    sampleRate,
    bitrate,
    error,
    loadAudio,
    play,
    pause,
    stop,
    seek,
    changeVolume,
    toggleMute,
    setEqualizerGain,
    getFrequencyData,
    clearError,
    clearAudioFile,
  };
};
