import { useEffect, useRef } from 'react';

const Visualizer = ({ getFrequencyData, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, width, height);

      if (isPlaying) {
        const dataArray = getFrequencyData();
        const bufferLength = dataArray.length;
        const barWidth = width / bufferLength * 2.5;
        let x = 0;

        const gradient = ctx.createLinearGradient(0, height, 0, 0);
        gradient.addColorStop(0, '#3b82f6');
        gradient.addColorStop(0.5, '#60a5fa');
        gradient.addColorStop(1, '#93c5fd');

        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * height * 0.8;

          ctx.fillStyle = gradient;
          ctx.fillRect(x, height - barHeight, barWidth - 1, barHeight);

          x += barWidth;

          if (x >= width) break;
        }
      } else {
        // Draw static bars when not playing
        const barCount = 64;
        const barWidth = width / barCount;
        
        ctx.fillStyle = '#2a2a2a';
        for (let i = 0; i < barCount; i++) {
          const barHeight = 4;
          const x = i * barWidth;
          const y = height - barHeight;
          ctx.fillRect(x, y, barWidth - 1, barHeight);
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [getFrequencyData, isPlaying]);

  return (
    <div className="bg-dark-surface rounded-lg p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold mb-4">Frequency Spectrum</h2>
      <canvas
        ref={canvasRef}
        className="w-full h-32 md:h-48 rounded-lg"
        style={{ display: 'block' }}
      />
    </div>
  );
};

export default Visualizer;
