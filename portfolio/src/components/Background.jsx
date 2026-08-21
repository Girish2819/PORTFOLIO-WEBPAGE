import React, { useEffect, useRef } from "react";

const Background = () => {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const drawBackground = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Keep the shared background aligned with the hero's charcoal palette.
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#0D0F12');
      gradient.addColorStop(0.55, '#101318');
      gradient.addColorStop(1, '#08090B');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Add a soft golden center glow for depth
      const radialGradient = ctx.createRadialGradient(width * 0.5, height * 0.08, 0, width * 0.5, height * 0.08, Math.max(width, height) * 0.8);
      radialGradient.addColorStop(0, 'rgba(245, 158, 11, 0.15)');
      radialGradient.addColorStop(0.45, 'rgba(245, 158, 11, 0.04)');
      radialGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw a subtle gold grid
      const gridSize = 88;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.strokeStyle = `rgba(148, 163, 184, ${x % (gridSize * 5) === 0 ? 0.09 : 0.035})`;
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = `rgba(148, 163, 184, ${y % (gridSize * 5) === 0 ? 0.09 : 0.035})`;
        ctx.stroke();
      }

    };

    drawBackground();

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      drawBackground();
    };
    window.addEventListener("resize", handleResize);

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ 
          background: 'transparent',
          willChange: 'transform' // Optimize for smooth animation
        }}
      />
    </div>
  );
};

export default Background;
