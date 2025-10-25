import { useState, useEffect } from 'react';
import { FiHeadphones, FiAlertCircle, FiX, FiAlertTriangle } from 'react-icons/fi';
import FileUpload from './components/FileUpload';
import AudioPlayer from './components/AudioPlayer';
import Equalizer from './components/Equalizer';
import Visualizer from './components/Visualizer';
import Metadata from './components/Metadata';
import Presets from './components/Presets';
import { useAudioEngine } from './hooks/useAudioEngine';
import { extractMetadata } from './utils/metadata';
import { GAIN_DEFAULT } from './constants/audio';

function App() {
  const [metadata, setMetadata] = useState(null);
  const [fileSize, setFileSize] = useState(null);
  const [equalizerGains, setEqualizerGains] = useState(Array(10).fill(GAIN_DEFAULT));
  const [uploadError, setUploadError] = useState(null);
  const [metadataWarning, setMetadataWarning] = useState(null);

  const {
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
  } = useAudioEngine();

  const handleFileSelect = async (file) => {
    setUploadError(null);
    setMetadataWarning(null);
    setFileSize(file.size);
    loadAudio(file);
    
    const meta = await extractMetadata(file);
    setMetadata(meta);
    
    if (meta.hasError) {
      setMetadataWarning(meta.errorMessage);
    }
  };

  const handleFileError = (errorMessage) => {
    setUploadError(errorMessage);
  };

  const handleEqualizerChange = (bandIndex, gain) => {
    setEqualizerGain(bandIndex, gain);
  };

  const handlePresetSelect = (gains) => {
    setEqualizerGains([...gains]);
    gains.forEach((gain, index) => {
      setEqualizerGain(index, gain);
    });
  };

  const handleReset = () => {
    const defaultGains = Array(10).fill(GAIN_DEFAULT);
    setEqualizerGains(defaultGains);
    defaultGains.forEach((gain, index) => {
      setEqualizerGain(index, gain);
    });
  };

  const handleLoadNewFile = () => {
    clearAudioFile();
    handleReset();
    setMetadata(null);
    setFileSize(null);
    setUploadError(null);
    setMetadataWarning(null);
  };

  const dismissError = () => {
    setUploadError(null);
    clearError();
  };

  const dismissWarning = () => {
    setMetadataWarning(null);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      {/* Header */}
      <header className="bg-dark-surface border-b border-dark-border sticky top-0 z-10 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center gap-3">
            <FiHeadphones className="text-3xl md:text-4xl text-blue-500" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Audio Equalizer
              </h1>
              <p className="text-xs md:text-sm text-gray-400">
                10-Band Frequency Control
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 space-y-6">
        {/* Error Messages */}
        {(error || uploadError) && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
            <FiAlertCircle className="text-red-500 text-xl flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-400 text-sm md:text-base">{error || uploadError}</p>
            </div>
            <button
              onClick={dismissError}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              <FiX className="text-xl" />
            </button>
          </div>
        )}

        {/* Metadata Warning */}
        {metadataWarning && (
          <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-4 flex items-start gap-3">
            <FiAlertTriangle className="text-yellow-500 text-xl flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-yellow-400 text-sm md:text-base">{metadataWarning}</p>
            </div>
            <button
              onClick={dismissWarning}
              className="text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              <FiX className="text-xl" />
            </button>
          </div>
        )}

        {!audioFile ? (
          <FileUpload 
            onFileSelect={handleFileSelect}
            onError={handleFileError}
          />
        ) : (
          <>
            {/* Metadata */}
            {metadata && (
              <Metadata
                metadata={metadata}
                duration={duration}
                sampleRate={sampleRate}
                bitrate={bitrate}
                fileSize={fileSize}
              />
            )}

            {/* Audio Player */}
            <AudioPlayer
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              isMuted={isMuted}
              onPlay={play}
              onPause={pause}
              onStop={stop}
              onSeek={seek}
              onVolumeChange={changeVolume}
              onToggleMute={toggleMute}
            />

            {/* Visualizer */}
            <Visualizer getFrequencyData={getFrequencyData} isPlaying={isPlaying} />

            {/* Presets */}
            <Presets onPresetSelect={handlePresetSelect} onReset={handleReset} />

            {/* Equalizer */}
            <Equalizer
              onGainChange={handleEqualizerChange}
              externalGains={equalizerGains}
            />

            {/* Upload New File Button */}
            <div className="pt-4">
              <button
                onClick={handleLoadNewFile}
                className="w-full p-4 bg-dark-surface hover:bg-dark-border text-gray-400 hover:text-blue-400 rounded-lg transition-all duration-200 active:scale-95"
              >
                Load Different Audio File
              </button>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-border mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-xs md:text-sm text-gray-500">
          <p>Optimized for Android 5.0+ and modern browsers</p>
          <p className="mt-1">Supports MP3, WAV, FLAC, M4A audio formats</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
