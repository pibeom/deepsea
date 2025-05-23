import viteLogo from '/vite.svg';
import styled from 'styled-components';
import WaveCanvas from './components/WaveCanvas';
import AnimalImage from './components/AnimalImage';
import BubblesLayer from './components/BubblesLayer';
import DepthLineBar from './components/DepthLineBar';

import { oceanItems } from './components/oceanItems';
// import './App.css';

function App() {
  return (
    <SeaContainer>
      <TitleWapper>
        <Logo href="https://vite.dev" target="_blank">
          <img src={viteLogo} alt="로고" />
        </Logo>
        <Title>심해 해양생물</Title>
        <Describe>심해의 해양생물들을 알아볼까요?</Describe>
      </TitleWapper>
      <OceanContainer>
        <WaveCanvas />
        <OceanWrapper>
          <Ocean>
            <BubblesLayer />
            {oceanItems.map((item, index) => (
              <GridItem
                key={index}
                colStart={item.colStart}
                rowStart={item.rowStart}
                colSpan={item.colSpan}
                rowSpan={item.rowSpan}
              >
                <AnimalImage src={item.src} name={item.name} alt={item.alt} />
              </GridItem>
            ))}
          </Ocean>
          <DepthLineBar />
        </OceanWrapper>
      </OceanContainer>
    </SeaContainer>
  );
}

export default App;

const SeaContainer = styled.div`
  background: linear-gradient(
    to top,
    rgb(247, 235, 195) 10%,
    rgb(247, 235, 195) 20%,
    skyblue
  );
  width: 100vw;
  height: 100vh;
  position: relative;
  z-index: 999;
  overflow-x: hidden;
`;

const TitleWapper = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 999;
`;

const Logo = styled.a`
  height: 60px;
  position: absolute;
  top: 20px;
  left: 20px;
`;

const Title = styled.h2`
  color: #2c2c54;
  font-size: 76px;
  font-weight: 700;
  text-align: center;
`;

const Describe = styled.p`
  color: #4d4d80;
  font-size: 26px;
  margin-top: 15px;
  margin-bottom: 50px;
  text-align: center;
`;

const OceanContainer = styled.div`
  position: relative;
  top: -300px;
  width: 100%;
  height: 952px;
  // background: linear-gradient(to top, rgb(18, 93, 114), rgb(7, 228, 206));
`;

const OceanWrapper = styled.div`
  margin: 0 auto;
  background: linear-gradient(to top, black, black 70%, #027eaa);
  // position: relative;
  // overflow: hidden;
`;

const Ocean = styled.div`
  display: grid;
  padding: 0 15px;
  margin: 0 auto;
  max-width: 1400px;
  // background: linear-gradient(to top, black, black 70%, #027eaa);
  grid-template-rows: repeat(300, 50px);
  grid-template-columns: repeat(8, 1fr);
  gap: 0px;
  justify-items: center;
  align-items: center;
  position: relative;
  z-index: 2;
  // overflow: hidden;
`;

const GridItem = styled.div`
  grid-column: ${(props) => `${props.colStart} / span ${props.colSpan}`};
  grid-row: ${(props) => `${props.rowStart} / span ${props.rowSpan}`};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
