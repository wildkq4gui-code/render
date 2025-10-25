import { FiPlay, FiPause, FiSquare, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { formatTime } from '../utils/metadata';

const AudioPlayer = ({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  onPlay,
  onPause,
  onStop,
  onSeek,
  onVolumeChange,
  onToggleMute,
}) => {
  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    onSeek(newTime);
  };

  const handleVolumeChange = (e) => {
    onVolumeChange(parseFloat(e.target.value));
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-dark-surface rounded-lg p-4 md:p-6 space-y-4">
      {/* Seek Bar */}
      <div className="space-y-2">
        <div
          className="relative h-2 bg-dark-border rounded-full cursor-pointer group"
          onClick={handleSeek}
        >
          <div
            className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute w-4 h-4 bg-blue-500 rounded-full top-1/2 -translate-y-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
            style={{ left: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={isPlaying ? onPause : onPlay}
            disabled={!duration}
            className="p-3 md:p-4 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-full transition-all duration-200 active:scale-95"
          >
            {isPlaying ? (
              <FiPause className="text-xl md:text-2xl" />
            ) : (
              <FiPlay className="text-xl md:text-2xl ml-0.5" />
            )}
          </button>
          
          <button
            onClick={onStop}
            disabled={!duration}
            className="p-3 bg-dark-border hover:bg-gray-600 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full transition-all duration-200 active:scale-95"
          >
            <FiSquare className="text-lg md:text-xl" />
          </button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-2 md:gap-3 flex-1 max-w-xs">
          <button
            onClick={onToggleMute}
            className="p-2 hover:bg-dark-border rounded-full transition-all duration-200"
          >
            {isMuted ? (
              <FiVolumeX className="text-lg md:text-xl" />
            ) : (
              <FiVolume2 className="text-lg md:text-xl" />
            )}
          </button>
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1.5 bg-dark-border rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
          />
          
          <span className="text-xs text-gray-400 w-8 text-right hidden md:block">
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
