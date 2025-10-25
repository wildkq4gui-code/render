import { FiRotateCcw } from 'react-icons/fi';
import { PRESETS } from '../constants/audio';

const Presets = ({ onPresetSelect, onReset }) => {
  const presetKeys = Object.keys(PRESETS);

  return (
    <div className="bg-dark-surface rounded-lg p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold mb-4">Sound Presets</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
        {presetKeys.map((key) => {
          const preset = PRESETS[key];
          return (
            <button
              key={key}
              onClick={() => onPresetSelect(preset.gains)}
              className="flex flex-col items-center gap-2 p-3 md:p-4 bg-dark-bg hover:bg-dark-border rounded-lg transition-all duration-200 active:scale-95 group"
            >
              <span className="text-2xl md:text-3xl group-hover:scale-110 transition-transform">
                {preset.icon}
              </span>
              <span className="text-xs md:text-sm font-medium">{preset.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-dark-border">
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 p-3 bg-dark-bg hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-lg transition-all duration-200 active:scale-95"
        >
          <FiRotateCcw className="text-lg" />
          <span className="text-sm md:text-base font-medium">Reset All</span>
        </button>
      </div>
    </div>
  );
};

export default Presets;
