import { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';

import Trieste1 from '../images/trieste.png';
import Trieste2 from '../images/deepSeaChallenger.png';
import Trieste3 from '../images/limitingFactor.png';

const SubFloat = keyframes`
  0% { transform: translateY(-50%) rotate(0deg); }
  50% { transform: translateY(-53%) rotate(2deg); }
  100% { transform: translateY(-50%) rotate(0deg); }
`;

const TriesteImg = styled.img`
  grid-column: 1 / span 8;
  grid-row: 143;
  max-width: 400px;
  top: 50%;
  transform: translateY(-50%);
  animation: ${SubFloat} 6s ease-in-out infinite;
  z-index: 10;
  position: sticky;
`;

const TriesteImage = ({ currentDepth }) => {
  const triesteRef = useRef(null);

  const getCurrentImage = () => {
    if (currentDepth >= 10500) return Trieste3;
    if (currentDepth >= 9950) return Trieste2;
    return Trieste1;
  };

  return <TriesteImg ref={triesteRef} src={getCurrentImage()} alt="잠수정" />;
};

export default TriesteImage;
