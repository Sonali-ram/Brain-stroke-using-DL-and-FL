import React, { useRef, useEffect } from 'react';

const HeatmapOverlay = ({ imageUrl, heatmapData }) => {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const image = imageRef.current;

    if (image.complete) {
      drawHeatmap(canvas, ctx, image);
    } else {
      image.onload = () => {
        drawHeatmap(canvas, ctx, image);
      };
    }
  }, [imageUrl, heatmapData]);

  const drawHeatmap = (canvas, ctx, image) => {
    // Set canvas dimensions to match image
    canvas.width = image.width;
    canvas.height = image.height;

    // Draw the original image
    ctx.drawImage(image, 0, 0);

    // If we have heatmap data, draw the overlay
    if (heatmapData) {
      // Create a temporary canvas for the heatmap
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;

      // Draw heatmap based on data
      const intensity = heatmapData.intensity || 0.5;
      const color = heatmapData.color || 'red';

      // Create gradient for heatmap effect
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.min(canvas.width, canvas.height) / 2
      );

      if (color === 'red') {
        gradient.addColorStop(0, `rgba(255, 0, 0, ${intensity})`);
        gradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
      } else if (color === 'orange') {
        gradient.addColorStop(0, `rgba(255, 165, 0, ${intensity})`);
        gradient.addColorStop(1, 'rgba(255, 165, 0, 0)');
      } else {
        gradient.addColorStop(0, `rgba(0, 255, 0, ${intensity})`);
        gradient.addColorStop(1, 'rgba(0, 255, 0, 0)');
      }

      // Draw heatmap overlay
      tempCtx.fillStyle = gradient;
      tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

      // Blend the heatmap with the original image
      ctx.globalAlpha = 0.6;
      ctx.drawImage(tempCanvas, 0, 0);
      ctx.globalAlpha = 1.0;
    }
  };

  return (
    <div className="relative">
      <img
        ref={imageRef}
        src={imageUrl || "/placeholder-brain-scan.svg"}
        alt="Brain scan"
        className="max-w-full h-auto rounded-lg"
        style={{ display: 'none' }}
      />
      <canvas
        ref={canvasRef}
        className="max-w-full h-auto rounded-lg"
      />
      {!imageUrl && (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400">No image available for heatmap visualization</p>
        </div>
      )}
    </div>
  );
};

export default HeatmapOverlay;