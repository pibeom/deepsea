import React, { useRef, useEffect } from 'react';

const WaveCanvas = () => {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = 300);

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 파도 곡선 만들기
      ctx.beginPath();
      ctx.moveTo(0, height / 2);

      for (let x = 0; x <= width; x++) {
        const y =
          17 * Math.sin(x * 0.03 + time * 0.008) + // 기본 파도
          5 * Math.sin(x * 0.02 + time * 0.02) + // 잔잔한 흔들림 추가
          height / 3;
        ctx.lineTo(x, y);
      }

      // 윤곽선
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 10;
      ctx.stroke();

      // 아래 색 채우기
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = '#027eaa';
      ctx.fill();

      time += 1; // 속도 조절
      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = 300;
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
        width: '100%',
        height: '300px',
        display: 'block',
      }}
    />
  );
};

export default WaveCanvas;
