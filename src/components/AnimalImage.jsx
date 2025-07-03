import React from 'react';
import styled from 'styled-components';

function AnlmalImage({ src, name, scname, alt }) {
  return (
    <ImageWrapper>
      <AnimalImage src={src} alt={alt} />
      <AnimalNameWrapper>
        <AnimalName>{name}</AnimalName>
        <ScientificName>{scname}</ScientificName>
      </AnimalNameWrapper>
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

const AnimalNameWrapper = styled.div`
  width: 40vw;
  position: absolute;
  display: flex;
  flex-direction: column;
  bottom: -55px;
  justify-content: center;
  // gap: 4px;
  // font-size: 16px;
  // font-weight: 300;
  // text-align: center;
  // color: #f7f1e3;
`;

const AnimalName = styled.p`
  font-size: 16px;
  font-weight: 300;
  text-align: center;
  color: #f7f1e3;
  // transform: scaleX(1.5);
`;

const ScientificName = styled.p`
  font-style: italic;
  font-family: NotoSansItalic;
  font-size: 16px;
  font-weight: 300;
  text-align: center;
  color: #f7f1e3;
  // transform: scaleX(1.5);
`;
