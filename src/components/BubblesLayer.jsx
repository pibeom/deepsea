import React, { useMemo } from 'react';
import styled, { keyframes } from 'styled-components';

const BubblesLayer = ({ view }) => {
  const bubbles = useMemo(() => {
    const visibleHeight = window.innerHeight;
    const extendedHeight = visibleHeight * 1.5;

    return Array.from({ length: 300 }).map((_, i) => {
      const size = Math.random() * 7 + 3; // 4~12px
      const bottom = Math.random() * extendedHeight - visibleHeight * 0.25;
      const left = Math.random() * 100;
      const duration = Math.random() * 3 + 3; // 3~6초
      const delay = Math.random() * 5;

      return (
        <Bubble
          key={i}
          size={size}
          bottom={bottom}
          left={left}
          duration={duration}
          delay={delay}
        />
      );
    });
  }, []);

  return <BubbleWrapper view={view}>{bubbles}</BubbleWrapper>;
};

export default BubblesLayer;

const floatUp = keyframes`
  0% {
    transform: translateY(0) scale(0.5);
    opacity: 0;
  }
  // 20% {
  //   opacity: 1;
  // }
  50% {
    transform: translateY(30px) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(60px) scale(0.5);
    opacity: 0;
  }
`;

const BubbleWrapper = styled.div`
  position: fixed;
  // position: relative;
  top: 0;
  // left: 0;
  right: 0;
  width: ${(props) => props.view}%;
  height: 100vh;
  pointer-events: none;
  z-index: 10;
  // z-index: 100;
  overflow: hidden;
`;

const Bubble = styled.div`
  position: absolute;
  bottom: ${(props) => props.bottom}px;
  left: ${(props) => props.left}%;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.5) 0%,
    rgba(255, 255, 255, 0) 70%
  );
  border-radius: 50%;
  animation: ${floatUp} ${(props) => props.duration}s ease-in-out infinite;
  animation-delay: ${(props) => props.delay}s;
  filter: blur(0.5px);
`;
