import { useEffect, useRef } from 'react';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if(!ctx) return;

    ctx.fillStyle = 'transparent';
    ctx.fillRect(100, 100, 160, 80);
  }, []);

  return (
    <canvas ref={canvasRef} width={800} height={500} style={{ border: '1px solid #e2e8f0'}} />
  )
}

export default App;
