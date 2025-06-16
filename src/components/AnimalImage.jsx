import React from 'react';
import styled from 'styled-components';

function AnlmalImage({ src, name, alt }) {
  return (
    <ImageWrapper>
      <AnimalImage src={src} alt={alt} />
      <AnimalName>{name}</AnimalName>
    </ImageWrapper>
  );
}

export default AnlmalImage;

const ImageWrapper = styled.div`
  height: 100%;
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const AnimalImage = styled.img`
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const AnimalName = styled.p`
  width: 100vw;
  position: absolute;
  bottom: -30px;
  font-size: 16px;
  font-weight: 300;
  text-align: center;
  color: #f7f1e3;
  text-transform: uppercase;
`;
