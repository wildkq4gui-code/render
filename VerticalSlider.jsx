import { useRef, useState, useEffect } from 'react';

const VerticalSlider = ({ value, min, max, step, onChange, label, onReset }) => {
  const sliderRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [touchId, setTouchId] = useState(null);

  const calculateValue = (clientY) => {
    if (!sliderRef.current) return value;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const y = clientY - rect.top;
    const percentage = 1 - (y / rect.height);
    const clampedPercentage = Math.max(0, Math.min(1, percentage));
    const range = max - min;
    const newValue = min + (clampedPercentage * range);
    return Math.round(newValue / step) * step;
  };

  const handleStart = (clientY, id = null) => {
    setIsDragging(true);
    setTouchId(id);
    const newValue = calculateValue(clientY);
    onChange(newValue);
  };

  const handleMove = (clientY, id = null) => {
    if (!isDragging) return;
    if (id !== null && id !== touchId) return;
    
    const newValue = calculateValue(clientY);
    onChange(newValue);
  };

  const handleEnd = () => {
    setIsDragging(false);
    setTouchId(null);
  };

  // Mouse events
  const handleMouseDown = (e) => {
    e.preventDefault();
    handleStart(e.clientY);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      e.preventDefault();
      handleMove(e.clientY);
    }
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  // Touch events for mobile
  const handleTouchStart = (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleStart(touch.clientY, touch.identifier);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    const touch = Array.from(e.touches).find(t => t.identifier === touchId);
    if (touch) {
      handleMove(touch.clientY, touch.identifier);
    }
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    handleEnd();
  };

  // Global event listeners for drag
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, touchId]);

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Value display */}
      <div className="text-xs font-mono text-blue-400 h-6 flex items-center min-w-[2.5rem] justify-center">
        {value > 0 ? '+' : ''}{value.toFixed(1)}
      </div>

      {/* Slider track */}
      <div
        ref={sliderRef}
        className="relative w-8 h-32 md:h-40 bg-dark-border rounded-full cursor-pointer select-none touch-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onDoubleClick={onReset}
      >
        {/* Center line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-600/50 pointer-events-none" />
        
        {/* Fill */}
        <div 
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-blue-400 rounded-full pointer-events-none transition-all duration-100"
          style={{
            height: `${percentage}%`,
            transformOrigin: 'bottom',
          }}
        />
        
        {/* Thumb */}
        <div
          className="absolute left-1/2 w-6 h-6 -ml-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-lg pointer-events-none transition-all duration-100"
          style={{
            bottom: `calc(${percentage}% - 12px)`,
            transform: isDragging ? 'scale(1.2)' : 'scale(1)',
          }}
        />
      </div>

      {/* Label */}
      <button
        onClick={onReset}
        className="text-xs text-gray-400 hover:text-blue-400 transition-colors px-1 py-0.5 rounded min-w-[3rem] text-center"
        title="Tap to reset"
      >
        {label}
      </button>
    </div>
  );
};

export default VerticalSlider;
