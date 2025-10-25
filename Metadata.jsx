import { FiMusic, FiDisc, FiClock, FiActivity } from 'react-icons/fi';
import { formatTime, formatFileSize } from '../utils/metadata';

const Metadata = ({ metadata, duration, sampleRate, bitrate, fileSize }) => {
  if (!metadata) return null;

  return (
    <div className="bg-dark-surface rounded-lg p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold mb-4">Now Playing</h2>
      
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        {/* Album Art */}
        <div className="flex-shrink-0 mx-auto md:mx-0">
          {metadata.picture ? (
            <img
              src={metadata.picture}
              alt="Album art"
              className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover shadow-lg"
            />
          ) : (
            <div className="w-32 h-32 md:w-40 md:h-40 bg-dark-border rounded-lg flex items-center justify-center">
              <FiMusic className="text-5xl md:text-6xl text-gray-600" />
            </div>
          )}
        </div>

        {/* Metadata Info */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-blue-400 truncate">
              {metadata.title}
            </h3>
            <p className="text-sm md:text-base text-gray-400 truncate">
              {metadata.artist}
            </p>
            <p className="text-xs md:text-sm text-gray-500 truncate">
              {metadata.album} {metadata.year && `(${metadata.year})`}
            </p>
          </div>

          {/* Technical Info */}
          <div className="grid grid-cols-2 gap-2 md:gap-3 pt-2 border-t border-dark-border">
            <div className="flex items-center gap-2 text-xs md:text-sm">
              <FiClock className="text-blue-400" />
              <span className="text-gray-400">Duration:</span>
              <span className="font-mono">{formatTime(duration)}</span>
            </div>
            
            {sampleRate && (
              <div className="flex items-center gap-2 text-xs md:text-sm">
                <FiActivity className="text-blue-400" />
                <span className="text-gray-400">Sample Rate:</span>
                <span className="font-mono">{(sampleRate / 1000).toFixed(1)} kHz</span>
              </div>
            )}
            
            {bitrate && (
              <div className="flex items-center gap-2 text-xs md:text-sm">
                <FiDisc className="text-blue-400" />
                <span className="text-gray-400">Bitrate:</span>
                <span className="font-mono">{bitrate} kbps</span>
              </div>
            )}
            
            {fileSize && (
              <div className="flex items-center gap-2 text-xs md:text-sm">
                <FiMusic className="text-blue-400" />
                <span className="text-gray-400">Size:</span>
                <span className="font-mono">{formatFileSize(fileSize)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Metadata;
