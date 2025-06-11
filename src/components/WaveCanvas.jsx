import React, { useRef, useEffect } from 'react';

const WaveCanvas = () => {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = 400);
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const wavePoints = [];

      // === 파도 내부 영역 (채우기 + 클리핑용) ===
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x++) {
        const y =
          17 * Math.sin(x * 0.03 + time * 0.008) +
          5 * Math.sin(x * 0.02 + time * 0.02) +
          height / 3;
        ctx.lineTo(x, y);
        wavePoints.push({ x, y });
      }

      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = '#027eaa';
      // ctx.fillStyle = '#00939e';
      ctx.fill();

      // === 파도 윤곽선 ===
      ctx.beginPath();
      ctx.moveTo(wavePoints[0].x, wavePoints[0].y);
      for (let i = 1; i < wavePoints.length; i++) {
        ctx.lineTo(wavePoints[i].x, wavePoints[i].y);
      }
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 5; // 선두께
      ctx.stroke();

      // === 클리핑 ===
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < wavePoints.length; i++) {
        ctx.lineTo(wavePoints[i].x, wavePoints[i].y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.clip();

      // === 빛 효과: 오른쪽 → 왼쪽 이동 ===
      // const lightWidth = 250;
      // const lightCount = 3;

      // for (let i = 0; i < lightCount; i++) {
      //   const xOffset = width - ((time * 0.3 + i * 300) % (width + lightWidth)); // 방향 반대로!

      //   const gradient = ctx.createLinearGradient(
      //     xOffset,
      //     0,
      //     xOffset + lightWidth,
      //     0,
      //   );
      //   gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      //   gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.15)');
      //   gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      //   ctx.fillStyle = gradient;
      //   ctx.fillRect(xOffset, 0, lightWidth, height);
      // }

      ctx.restore();

      time += 1;
      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = 400;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        bottom: -1,
        left: 0,
        width: '100%',
        height: '400px',
        display: 'block',
        zIndex: 0, // 👈 배경으로!
        pointerEvents: 'none', // 클릭 막지 않도록
      }}
    />
  );
};

export default WaveCanvas;
