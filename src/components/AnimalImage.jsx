import React from 'react';
import styled from 'styled-components';

function AnlmalImage(src, name, alt) {
  return (
    <ImageWrapper>
      <AnimalImage src={src} alt={alt} />
      <AnimalName>{name}</AnimalName>
    </ImageWrapper>
  );
}

export default AnlmalImage;

const ImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content;center;
  align-items:center;
`;

const AnimalImage = styled.img`
  max-width: 100%;
  max-height: 100%;
`;

const AnimalName = styled.p`
  font-size: 16px;
  font-weight: 500;
  text-align: center;
`;
