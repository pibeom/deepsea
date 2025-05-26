import { useRef } from 'react';
import viteLogo from '/vite.svg';
import styled from 'styled-components';
import WaveCanvas from './components/WaveCanvas';
import AnimalImage from './components/AnimalImage';
import BubblesLayer from './components/BubblesLayer';
import DepthLineBar from './components/DepthLineBar';

import { oceanItems } from './components/oceanItems';
// import './App.css';

function App() {
  const oceanRef = useRef(null);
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
          <Ocean ref={oceanRef} data-ocean>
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
            <TwilightZoneTitle>황혼지대</TwilightZoneTitle>
            <MidnightZoneTitle>심야지대</MidnightZoneTitle>
            <HumanDec>
              인간이 스쿠버 다이빙한 것 중 가장 깊게 다이빙한 기록은 수심
              332미터로 2014년 아흐메드 가브르입니다.
            </HumanDec>
            <SeaAngelDec>
              바다천사는 날개를 이용해 스스로를 추진하는 위풍당당한 바다
              민달팽이입니다.
            </SeaAngelDec>
            <JSpiderCrabDec>
              일본거미게는 다리길이가 최대 3.8미터로 알려진 게 중 가장 크다.
            </JSpiderCrabDec>
            <CoelacanthDec>
              실러캔스는 1938년에 살아있는 채로 발견되기 전까지는 멸종된 것으로
              여겨 졌습니다.
            </CoelacanthDec>
            <GiantOarfishDec>
              거대 산갈치는 최대 11m까지 자랄 수 있습니다.
            </GiantOarfishDec>
            <LbackSeaTurtleDec>
              가죽등 바다거북은 가장 오래된 종 입니다.
            </LbackSeaTurtleDec>
            <MidnightZoneDecA>
              햇빛이 이곳 깊숙한 곳까지 도달할 수 없습니다.
            </MidnightZoneDecA>
            <MidnightZoneDecB>
              심해 생물 중 다수는 스스로 빛을 내어 생활하는데, 이를
              생물발광이라고 합니다.
            </MidnightZoneDecB>
            <AnglerFishDec>
              앵글러피쉬는 어둠속에서 먹이를 유인하는데 사용되는 큰 발광 미끼를
              가지고 있습니다.
            </AnglerFishDec>
            <OrangeRoughyDec>
              오렌지 러피는 최대 200년 까지 살 수 있습니다. 심해 생물은 종종 더
              긴 수명을 가지고 있습니다.
            </OrangeRoughyDec>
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
  grid-template-rows: repeat(999, 50px);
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
const TwilightZoneTitle = styled.span`
  color: #eabdff;
  grid-column: 2 / span 6;
  grid-row: 67 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  text-transform: uppercase;
`;
const MidnightZoneTitle = styled.span`
  color: #eabdff;
  grid-column: 3 / span 4;
  grid-row: 333 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  text-transform: uppercase;
`;
const HumanDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 112 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const SeaAngelDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 156 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const JSpiderCrabDec = styled.span`
  color: white;
  grid-column: 1 / span 8;
  grid-row: 218 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const CoelacanthDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 236 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const GiantOarfishDec = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 271 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const LbackSeaTurtleDec = styled.span`
  color: white;
  grid-column: 4 / span 5;
  grid-row: 318 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const MidnightZoneDecA = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 337 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const MidnightZoneDecB = styled.span`
  color: white;
  grid-column: 1 / span 8;
  grid-row: 340 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const AnglerFishDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 350 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
const OrangeRoughyDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 370 / span 4;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;
