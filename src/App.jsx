import React, { useState, useEffect, useRef } from 'react';

export default function PixelSlicerApp() {
  const [imageData, setImageData] = useState(null);
  const [slicedImage, setSlicedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef(null);
  const slicedCanvasRef = useRef(null);

  const generateRandomPixels = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) {
        console.error('Canvas not found');
        setIsGenerating(false);
        return;
      }
      
      const ctx = canvas.getContext('2d');
      
      canvas.width = 2000;
      canvas.height = 1000;
      
      const imgData = ctx.createImageData(2000, 1000);
      const data = imgData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.floor(Math.random() * 256);
        data[i + 1] = Math.floor(Math.random() * 256);
        data[i + 2] = Math.floor(Math.random() * 256);
        data[i + 3] = 255;
      }
      
      ctx.putImageData(imgData, 0, 0);
      const dataURL = canvas.toDataURL();
      setImageData(dataURL);
      
      sliceAndReassemble(canvas);
      setIsGenerating(false);
    }, 100);
  };

  const sliceAndReassemble = (sourceCanvas) => {
    const slicedCanvas = slicedCanvasRef.current;
    if (!slicedCanvas) {
      console.error('Sliced canvas not found');
      return;
    }
    
    const pieceWidth = 200;
    const pieceHeight = 1000;
    const spacing = 10;
    const numPieces = 10;
    
    slicedCanvas.width = (pieceWidth * numPieces) + (spacing * (numPieces - 1));
    slicedCanvas.height = pieceHeight;
    
    const slicedCtx = slicedCanvas.getContext('2d');
    
    slicedCtx.fillStyle = '#ffffff';
    slicedCtx.fillRect(0, 0, slicedCanvas.width, slicedCanvas.height);
    
    for (let i = 0; i < numPieces; i++) {
      const sourceX = i * pieceWidth;
      const destX = i * (pieceWidth + spacing);
      
      slicedCtx.drawImage(
        sourceCanvas,
        sourceX, 0, pieceWidth, pieceHeight,
        destX, 0, pieceWidth, pieceHeight
      );
    }
    
    const dataURL = slicedCanvas.toDataURL();
    setSlicedImage(dataURL);
  };

  useEffect(() => {
    generateRandomPixels();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-full mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Pixel Slicer</h1>
          <p className="text-gray-600 mb-4">Random pixel art generator with slice effect</p>
          
          <button
            onClick={generateRandomPixels}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate New Random Image'}
          </button>
        </div>

        <canvas ref={canvasRef} style={{ display: 'none' }} />
        <canvas ref={slicedCanvasRef} style={{ display: 'none' }} />

        {imageData && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Original (2000x1000px)</h2>
            <div className="overflow-x-auto border-2 border-gray-200 rounded-lg bg-gray-50">
              <img 
                src={imageData} 
                alt="Original random pixels" 
                className="max-w-none block"
                style={{ width: '2000px', height: '1000px' }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">Scroll horizontally to see the full image →</p>
          </div>
        )}

        {slicedImage && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Sliced with 10px Spacing (2090x1000px)</h2>
            <div className="overflow-x-auto border-2 border-gray-200 rounded-lg bg-gray-50">
              <img 
                src={slicedImage} 
                alt="Sliced pixels" 
                className="max-w-none block"
                style={{ width: '2090px', height: '1000px' }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">Scroll horizontally to see the full sliced image →</p>
          </div>
        )}

        {!imageData && !isGenerating && (
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
            <p className="text-gray-600">Click the button above to generate your first random pixel image!</p>
          </div>
        )}
      </div>
    </div>
  );
}
