import { useState, useEffect } from 'react';
import VerticalSlider from './VerticalSlider';
import { EQUALIZER_BANDS, GAIN_MIN, GAIN_MAX, GAIN_DEFAULT } from '../constants/audio';

const Equalizer = ({ onGainChange, externalGains }) => {
  const [gains, setGains] = useState(Array(10).fill(GAIN_DEFAULT));

  useEffect(() => {
    if (externalGains) {
      setGains(externalGains);
    }
  }, [externalGains]);

  const handleGainChange = (index, value) => {
    const newGains = [...gains];
    newGains[index] = value;
    setGains(newGains);
    onGainChange(index, value);
  };

  const resetBand = (index) => {
    handleGainChange(index, GAIN_DEFAULT);
  };

  return (
    <div className="bg-dark-surface rounded-lg p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">10-Band Equalizer</h2>
      
      <div className="grid grid-cols-5 md:grid-cols-10 gap-3 md:gap-4">
        {EQUALIZER_BANDS.map((band, index) => (
          <VerticalSlider
            key={band.frequency}
            value={gains[index]}
            min={GAIN_MIN}
            max={GAIN_MAX}
            step={0.5}
            onChange={(value) => handleGainChange(index, value)}
            onReset={() => resetBand(index)}
            label={band.label}
          />
        ))}
      </div>
    </div>
  );
};

export default Equalizer;
