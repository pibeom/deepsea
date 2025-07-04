import { useRef, useEffect } from 'react';
// import viteLogo from '/vite.svg';
import styled, { keyframes } from 'styled-components';
import WaveCanvas from './components/WaveCanvas';
import AnimalImage from './components/AnimalImage';
import BubblesLayer from './components/BubblesLayer';
import DepthLineBar from './components/DepthLineBar';
import OceanBottomtop from './images/ocean-bottom-top.svg';
import Trieste from './images/trieste.png';

import { oceanItems } from './components/OceanItems';
import { oceanItemsB } from './components/OceanItemsB';
import { oceanItemsC } from './components/OceanItemsC';
import { oceanItemsD } from './components/OceanItemsD';

function App() {
  const scrollRef = useRef(null);
  // useEffect(() => {
  //   const preventClick = (e) => {
  //     e.preventDefault();
  //   };

  //   // 좌클릭 (mousedown)과 우클릭 (contextmenu) 막기
  //   document.addEventListener('mousedown', preventClick);
  //   document.addEventListener('contextmenu', preventClick);

  //   return () => {
  //     document.removeEventListener('mousedown', preventClick);
  //     document.removeEventListener('contextmenu', preventClick);
  //   };
  // }, []);
  return (
    <Viewbox>
      <SeaContainer
        id="scroll-container"
        style={{ overflowY: 'auto', height: '100vh' }}
      >
        <TitleWapper>
          {/* <Logo href="https://vite.dev" target="_blank">
          <img src={viteLogo} alt="로고" />
        </Logo> */}
          <Title>심해 해양생물</Title>
          <Describe>심해의 해양생물들을 알아볼까요?</Describe>
        </TitleWapper>
        <WaveCanvas />
        <TitleContainer>
          <SurfaceZoneTitle>표층</SurfaceZoneTitle>
          <SurfaceZoneEngTitle>Sunlight Zone</SurfaceZoneEngTitle>
        </TitleContainer>
        <OceanContainer>
          <OceanWrapper ref={scrollRef}>
            <Ocean data-ocean>
              <BubblesLayer />
              {oceanItems.map((item, index) => (
                <GridItem
                  key={index}
                  colStart={item.colStart}
                  rowStart={item.rowStart}
                  colSpan={item.colSpan}
                  rowSpan={item.rowSpan}
                >
                  <AnimalImage
                    src={item.src}
                    name={item.name}
                    scname={item.scname}
                    alt={item.alt}
                  />
                </GridItem>
              ))}
              <TwilightZoneTitleWraper>
                <TwilightZoneTitle>중층</TwilightZoneTitle>
                <EngTitle>Twilight Zone</EngTitle>
              </TwilightZoneTitleWraper>
              <MidnightZoneTitleWraper>
                <MidnightZoneTitle>점심층</MidnightZoneTitle>
                <EngTitle>Midnight Zone</EngTitle>
              </MidnightZoneTitleWraper>
              <HumanDec>
                2014년 아메드 가브르는 14분만에 332.35m에 도달합니다. 인간이
                스쿠버 장비로 내려간 가장 깊은 곳입니다.
              </HumanDec>
              <SeaAngelDec>
                무각거북고둥은 1~3cm 크기의 작은 생물로, 차가운 바다에
                서식합니다. 날개 모양의 다리로 유영하며 '바다 천사'라는 별명으로
                불립니다.
              </SeaAngelDec>
              <JSpiderCrabDec>
                키다리게는 최대 3.8m까지 성장하는 가장 큰 갑각류입니다.
              </JSpiderCrabDec>
              <CoelacanthDec>
                실러캔스는 약 4억 년 전부터 존재해온 고대 물고기로, 살아있는
                화석이라 불립니다.
              </CoelacanthDec>
              {/* <GiantOarfishDec>
                거대 산갈치는 최대 11m까지 자랄 수 있습니다.
              </GiantOarfishDec> */}
              <LbackSeaTurtleDec>
                장수거북은 현존하는 바다거북 종 중 가장 오래되었으며, 등딱지가
                단단한 뼈가 아닌 가죽으로 덮여 있습니다.
              </LbackSeaTurtleDec>
              <TwilightZoneDec>
                빛이 존재는 하지만 광량이 부족해 광합성이 불가능하며 발광
                생물들이 서식하기도 합니다.
              </TwilightZoneDec>
              <MidnightZoneDecA>
                빛이 도달하지 않으며, 일부눈이 없는 생물들이 서식합니다.
              </MidnightZoneDecA>
              {/* <MidnightZoneDecB>
              심해 생물 중 다수는 스스로 빛을 내어 생활하는데, 이를
              생물발광이라고 합니다.
            </MidnightZoneDecB> */}
              <AnglerFishDec>
                초롱아귀는 어두운 심해에서 촉수의 발광을 이용해 유인 낚시를
                합니다.
              </AnglerFishDec>
              <OrangeRoughyDec>
                오렌지 러피는 최대 200년까지 살 수 있는 긴 수명을 가졌습니다.
              </OrangeRoughyDec>
              <BlobfishDec>
                블롭피쉬는 '못생긴 심해어'로 유명하지만, 이는 높은 수압의 심해에
                적응하며 젤리처럼 변한 몸 때문입니다. 실제로 심해에서는 다른
                모습으로 살아갑니다.
              </BlobfishDec>
              <GoblinSharkDec>
                마귀상어는 길고 납작한 주둥이와 돌출된 턱으로 먹이를 사냥합니다.
              </GoblinSharkDec>
              <BigRedJellyfishDec>
                많은 심해 생물들은 빛의 스펙트럼에서 가장 먼저 사라지는 붉은색을
                몸의 위장색으로 활용합니다.
              </BigRedJellyfishDec>
              <GiantTubeWormDec>
                관벌레는 입이나 소화기관이 없이 열수분출공의 화학합성
                박테리아로부터 영양분을 얻어 살아갑니다.
              </GiantTubeWormDec>
              <GiantTubeWormDecB>
                심해의 열수분출공은 바다 속의 온천으로 불리며, 해수가 극도로
                뜨거운 화산암을 통과하면서 형성됩니다.
              </GiantTubeWormDecB>
              <GiantTubeWormDecC>
                300℃ 고온의 환경에서 유황성분과 화학합성 박테리아를 기반으로
                생태계가 형성됩니다.
              </GiantTubeWormDecC>
              <GiantTubeWormDecD>
                이러한 극한 환경 속에서도 생명체들은 살아가고 있었습니다.
              </GiantTubeWormDecD>
              {/* <YetiCrabDec>예티 크랩은 열수 분출구에서 산다.</YetiCrabDec> */}
              {/* <SixgillSharkDec>
                육아가미상어는 낮에는 깊은 바닷물에서, 밤에는 얕은 바닷물에서
                지냅니다. 전 세계 어디에서나 발견할 수 있습니다.
              </SixgillSharkDec> */}
              <NarwhalDec>
                외뿔고래는 하루에 최대 15번까지 심해에 잠수하여 먹이를 찾습니다.
              </NarwhalDec>
              <TelescopeOctopusDec>
                망원경문어는 몸이 거의 완전히 투명하며, 마치 망원경처럼 튀어나온
                독특한 눈을 가졌습니다.
              </TelescopeOctopusDec>
              <GiantIsopodDec>
                먹이가 귀해, 심해 생물들은 이에 적응해 극도로 오랜 기간 먹이
                없이 살 수 있습니다. 실제로 거대등각류는 사육 중 5년간 아무것도
                먹지 않고 생존한 기록이 있습니다.
              </GiantIsopodDec>
              <ColossalSquidDec>
                남극하트지느러미오징어는 최대 10m 길이에, 700kg에 달하는 가장
                거대한 오징어 입니다.
              </ColossalSquidDec>
              {/* <BarreleyeFishDec>
                배럴아이피쉬는 머리가 투명해서 눈으로 더 많은 빛을 모을 수
                있습니다.
              </BarreleyeFishDec> */}
              <ChimaeraDec>
                상어가 아닌 물고기 종으로 눈이 빛나고 프랑켄슈타인과 같은 꿰맨
                무늬로 주변의 먹이나 물체를 인지합니다.
              </ChimaeraDec>
              <SquidwormDec>오징어인가, 벌레인가? 벌레예요.</SquidwormDec>
              <BlackSwallowerDec>
                블랙스왈로어는 턱이 크게 벌어지고 위가 늘어나는 특성이 있어,
                자신보다 큰 생물도 통째로 삼킬 수 있습니다.
              </BlackSwallowerDec>
              <ScalyFootSnailDec>
                비늘발고둥은 발에 마치 비늘처럼 돋아난 철 성분의 판을 가지고
                있으며, 황화철로 이루어진 껍데기를 철갑처럼 두르고 있습니다.
              </ScalyFootSnailDec>
              <VampireSquidDec>
                흡혈오징어는 이름과 달리, 바다에 가라앉는 유기물(마린스노우)를
                먹고 살아갑니다.
              </VampireSquidDec>
              <HeadlessChickenFishDec>
                헤드리스치킨몬스터는 날개처럼 생긴 지느러미를 이용해 헤엄치는
                심해 해삼입니다.
              </HeadlessChickenFishDec>
              <ZombieWormDec>
                오세닥스는 좀비벌레로 불리며, 고래 사체의 뼈를 뚫고 들어가 그
                안의 영양분을 섭취합니다.
              </ZombieWormDec>
            </Ocean>
            <Ocean data-ocean>
              {oceanItemsB.map((item, index) => (
                <GridItem
                  key={index}
                  colStart={item.colStart}
                  rowStart={item.rowStart}
                  colSpan={item.colSpan}
                  rowSpan={item.rowSpan}
                >
                  <AnimalImage
                    src={item.src}
                    name={item.name}
                    scname={item.scname}
                    alt={item.alt}
                  />
                </GridItem>
              ))}
              <AbyssalZoneTitleWraper>
                <AbyssalZoneTitle>심해층</AbyssalZoneTitle>
                <EngTitle>Abyssal Zone</EngTitle>
              </AbyssalZoneTitleWraper>
              <AbyssalZoneDecA>
                심해저평원 구역으로 산소 생성도 없어, 극한 압력과 어둠 속에서
                특수한 생물들이 서식합니다.
              </AbyssalZoneDecA>
              <AbyssalZoneDecB>
                이곳은 남중국해의 마닐라 해구에서 가장 깊은 지점입니다.
              </AbyssalZoneDecB>
              <CuvierDec>
                민부리고래는 지구상에서 가장 깊이 잠수하는 포유류입니다.
              </CuvierDec>
              <CookieCutterSharkDec>
                이 상어는 먹이에게서 쿠키 모양의 덩어리를 꺼냅니다.
              </CookieCutterSharkDec>
              {/* <MidnightZoneDecC>이는 바다의 평균 깊이입니다.</MidnightZoneDecC>
            <MidnightZoneDecD>
              하지만 어떤 곳에서는 상황이 더 심각해집니다.
            </MidnightZoneDecD> */}
              <MidnightZoneDecE>훨씬 더 깊죠.</MidnightZoneDecE>
              <TitanicDec>
                1912년 4월 14일, 타이타닉호는 3,800m 깊이의 최후의 안식처로
                가라앉았습니다.
              </TitanicDec>
              <ToothfishDec>
                파타고니아 이빨고기는 영하의 온도에서도 얼지 않도록 조직에
                부동액 단백질을 함유하고 있습니다.
              </ToothfishDec>
            </Ocean>
            <Ocean data-ocean>
              {oceanItemsC.map((item, index) => (
                <GridItem
                  key={index}
                  colStart={item.colStart}
                  rowStart={item.rowStart}
                  colSpan={item.colSpan}
                  rowSpan={item.rowSpan}
                >
                  <AnimalImage
                    src={item.src}
                    name={item.name}
                    scname={item.scname}
                    alt={item.alt}
                  />
                </GridItem>
              ))}
              <HadalZoneTitleWraper>
                <HadalZoneTitle>초심해층</HadalZoneTitle>
                <EngTitle>Hadal Zone</EngTitle>
              </HadalZoneTitleWraper>
              <HadalZoneDecA>
                초심해층은 가장 깊은 곳으로, 이곳보다 달에 가본 사람이 더
                많습니다.
              </HadalZoneDecA>
              <HadalZoneDecB>
                하달대의 대부분은 심해 해구에 위치해 있습니다.
              </HadalZoneDecB>
              <HadalZoneDecC>
                심해 해구는 지구의 지각판이 만나 서로 밀어붙이는 '섭입'이라는
                과정을 통해 형성됩니다.
              </HadalZoneDecC>
              {/* <HadalZoneDecD>심해는 외로운 곳이 될 수 있다.</HadalZoneDecD> */}
              {/* <HadalZoneDecE>
              이곳의 생존률은 희박합니다. 극한의 환경 때문에 생존하기가
              어렵습니다.
            </HadalZoneDecE> */}
              {/* <HadalZoneDecF>하지만 여전히 불가능한 것은 아닙니다.</HadalZoneDecF> */}
              <HadalZoneDecG>
                이 깊은 환경에서의 생명체에 대해서는 알려진 바가 거의 없습니다.
                거의 모든 탐험에서 새로운 것이 발견됩니다.
              </HadalZoneDecG>
              <HadalZoneDecH>
                이곳은 인도양 자바 해구의 가장 깊은 지점 입니다.
              </HadalZoneDecH>
              <HadalZoneDecI>
                이곳은 푸에르토리코 해구의 가장 낮은 지점입니다.
              </HadalZoneDecI>
              <HadalZoneDecJ>
                에베레스트 산의 높이를 스크롤했습니다.
              </HadalZoneDecJ>
              <UssJohnstonDec>
                1944년, ‘사무엘 B.로버츠’는 제2차 세계대전 중 침몰 한 미국 해군
                구축함으로 현재까지 중 가장 깊은 곳에서 발견된 난파선입니다.
              </UssJohnstonDec>
              <CombJellyDec>
                빗해파리는 5억 년 전부터 존재해 왔습니다. 해파리처럼 생겼지만,
                가까운 친척은 아닙니다.
              </CombJellyDec>
            </Ocean>
            <OceanS data-ocean>
              {oceanItemsD.map((item, index) => (
                <GridItem
                  key={index}
                  colStart={item.colStart}
                  rowStart={item.rowStart}
                  colSpan={item.colSpan}
                  rowSpan={item.rowSpan}
                >
                  <AnimalImage
                    src={item.src}
                    name={item.name}
                    scname={item.scname}
                    alt={item.alt}
                  />
                </GridItem>
              ))}
              <HadalZoneDecK>
                수많은 탐사선과 잠수함이 바다의 가장 깊은 곳에 도달하려다 길을
                잃었습니다.
              </HadalZoneDecK>
              {/* <HadalZoneDecL>
              1960년 1월 23일, 달 착륙이 있기 약 9년 전,인간은 전에 한번도
              가보지 못한 곳으로 여행을 떠났습니다.
            </HadalZoneDecL> */}
              <TriesteImg src={Trieste} alt={'잠수정 이미지'} />
            </OceanS>
            <DepthLineBar scrollRef={scrollRef} />
          </OceanWrapper>
          <OceanBottomImg
            id="ocean-bottom-img"
            src={OceanBottomtop}
            alt={'바다바닥 이미지'}
          />
          <OceanBottom>
            <BottomTitle>심해 해양생물</BottomTitle>
            <Copyright>
              자료 인용: Neal Agarwal - The Deep Sea(Neal.fun)
            </Copyright>
          </OceanBottom>
        </OceanContainer>
        {/* <DepthLineBar scrollRef={scrollRef} /> */}
      </SeaContainer>
    </Viewbox>
  );
}

export default App;

const Viewbox = styled.div`
  display: flex;
  background: black;
  width: 100vw;
  height: 100vh;
`;

const SeaContainer = styled.div`
  background: linear-gradient(
    to top,
    rgb(247, 235, 195) 10%,
    rgb(247, 235, 195) 20%,
    skyblue
  );
  margin-left: auto;
  width: 80vw;
  height: 100vh;
  position: relative;
  z-index: 999;
  overflow-x: hidden;
`;

const TitleWapper = styled.div`
  background: linear-gradient(
    to top,
    transparent 10%,
    transparent 15%,
    skyblue
  );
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
  font-family: 'WarhavenB';
  transform: scaleX(1.1);
`;

const Describe = styled.p`
  color: #4d4d80;
  font-size: 26px;
  margin-top: 15px;
  margin-bottom: 50px;
  text-align: center;
  transform: scaleX(1.1);
`;

const OceanContainer = styled.div`
  position: relative;
  // top: -300px;
  width: 100%;
  // overflow: hidden;
  // height: 952px;
  // background: linear-gradient(to top, rgb(18, 93, 114), rgb(7, 228, 206));
`;

const OceanWrapper = styled.div`
  margin: 0 auto;
  background: linear-gradient(to top, black, black 95%, #027eaa);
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
  overflow: hidden;
`;

const OceanS = styled.div`
  display: grid;
  padding: 0 15px;
  margin: 0 auto;
  max-width: 1400px;
  // background: linear-gradient(to top, black, black 70%, #027eaa);
  grid-template-rows: repeat(642, 50px);
  grid-template-columns: repeat(8, 1fr);
  gap: 0px;
  justify-items: center;
  align-items: center;
  position: relative;
  z-index: 2;
  // overflow: hidden;
`;

const OceanBottomImg = styled.img`
  background: black;
  width: 100%;
  // height: 10px;
  position: relative;
  // top: 0px;
  z-index: 999;
`;

const SubFloat = keyframes`
  0% {
    transform: translateY(-50%) rotate(0deg);
  }
  50% {
    transform: translateY(-53%) rotate(2deg);
  }  
  100% {
    transform: translateY(-50%) rotate(0deg);
  }
`;

const TriesteImg = styled.img`
  grid-column: 1 / span 8;
  grid-row: 143;
  max-width: 400px;
  position: sticky;
  top: 40%;
  transform: translateY(-50%);
  animation: ${SubFloat} 6s ease-in-out infinite;
`;

const OceanBottom = styled.div`
  background: linear-gradient(180deg, #ede5ce, #b5ad9a);
  width: 100%;
  height: 1100px;
  position: relative;
  // top: -3px;/
  z-index: 999;
`;

const BottomTitle = styled.h2`
  color: #2c2c54;
  font-size: 76px;
  font-weight: 700;
  text-align: center;
  font-family: 'WarhavenB';
  padding-top: 300px;
`;

const Copyright = styled.p`
  color: #4d4d80;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  padding-top: 30px;
  margin: 0 auto;
  // left: 50%;
  // transform: translateX(-50%);
`;

const GridItem = styled.div`
  grid-column: ${(props) => `${props.colStart} / span ${props.colSpan}`};
  grid-row: ${(props) => `${props.rowStart} / span ${props.rowSpan}`};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const TitleContainer = styled.div`
  position: absolute;
  bottom: 100px;
  left: 30%;
  transform: translateX(-50%);
  display: flex;
  gap: 7px;
  transform: scaleX(1.2);
`;
const EngTitle = styled.span`
  // color: #00cfff;
  display: flex;
  // flex-direction: row;
  font-family: 'WarhavenR';
  font-size: 28px;
  font-weight: 400;
  z-index: 999;
  // transform: scaleX(1.2);
`;
const SurfaceZoneTitle = styled.span`
  color: #00cfff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'WarhavenB';
  font-size: 48px;
  font-weight: 700;
  z-index: 999;
  text-transform: uppercase;
  // transform: scaleX(1.2);
`;

const SurfaceZoneEngTitle = styled.span`
  color: #00cfff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'WarhavenR';
  font-size: 28px;
  font-weight: 400;
  z-index: 999;
  text-transform: uppercase;
  // transform: scaleX(1.2);
`;

const TwilightZoneTitleWraper = styled.div`
  color: #0077be;
  display: flex;
  flex-direction: row;
  grid-column: 2 / span 6;
  grid-row: 66 / span 1;
  text-transform: uppercase;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transform: scaleX(1.2);
`;

const TwilightZoneTitle = styled.span`
  color: #0077be;
  font-family: 'WarhavenB';
  font-size: 48px;
  font-weight: 700;
`;

const MidnightZoneTitleWraper = styled.div`
  color: #003f5c;
  display: flex;
  flex-direction: row;
  grid-column: 3 / span 4;
  grid-row: 333 / span 1;
  text-transform: uppercase;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transform: scaleX(1.2);
`;

const MidnightZoneTitle = styled.span`
  font-family: 'WarhavenB';
  font-size: 48px;
  font-weight: 700;
`;

const HumanDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 112 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;

const SeaAngelDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 157 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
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
  font-weight: 500;
  transform: scaleX(1.1);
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
  font-weight: 500;
  transform: scaleX(1.1);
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
  font-weight: 500;
`;

const LbackSeaTurtleDec = styled.span`
  color: white;
  grid-column: 5 / span 3;
  grid-row: 318 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;

const TwilightZoneDec = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 68 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // font-family: 'Vitrocore';
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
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
  font-weight: 500;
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
  font-weight: 500;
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
  font-weight: 500;
  transform: scaleX(1.1);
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
  font-weight: 500;
  transform: scaleX(1.1);
`;

const BlobfishDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 391 / span 4;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;

const GoblinSharkDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 433 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const BigRedJellyfishDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 497 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const GiantTubeWormDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 523 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const GiantTubeWormDecB = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 532 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const GiantTubeWormDecC = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 536 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const GiantTubeWormDecD = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 540 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const YetiCrabDec = styled.span`
  color: white;
  grid-column: 2 / span 5;
  grid-row: 552 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const SixgillSharkDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 578 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const NarwhalDec = styled.span`
  color: white;
  grid-column: 1 / span 8;
  grid-row: 604 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const TelescopeOctopusDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 671 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const GiantIsopodDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 704 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const ColossalSquidDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 737 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const BarreleyeFishDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 770 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const ChimaeraDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 871 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const SquidwormDec = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 886 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const BlackSwallowerDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 919 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const ScalyFootSnailDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 954 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const VampireSquidDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 973 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HeadlessChickenFishDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 988 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const ZombieWormDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 996 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const CuvierDec = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 4 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const CookieCutterSharkDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 137 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const MidnightZoneDecC = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 230 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const MidnightZoneDecD = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 233 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const MidnightZoneDecE = styled.span`
  color: white;
  grid-column: 4 / span 2;
  grid-row: 248 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const TitanicDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 275 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const ToothfishDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 304 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;

const AbyssalZoneTitleWraper = styled.div`
  color: #262691;
  display: flex;
  flex-direction: row;
  grid-column: 3 / span 4;
  grid-row: 333 / span 1;
  text-transform: uppercase;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transform: scaleX(1.2);
`;

const AbyssalZoneTitle = styled.span`
  font-family: 'WarhavenB';
  font-size: 48px;
  font-weight: 700;
  text-transform: uppercase;
`;

const AbyssalZoneDecA = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 337 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const AbyssalZoneDecB = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 801 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;

const HadalZoneTitleWraper = styled.div`
  color: #4921ad;
  display: flex;
  flex-direction: row;
  grid-column: 3 / span 4;
  grid-row: 2 / span 1;
  text-transform: uppercase;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transform: scaleX(1.2);
`;

const HadalZoneTitle = styled.span`
  font-family: 'WarhavenB';
  font-size: 48px;
  font-weight: 700;
  text-transform: uppercase;
`;
const HadalZoneDecA = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 4 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecB = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 20 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecC = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 35 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecD = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 145 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const HadalZoneDecE = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 194 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const HadalZoneDecF = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 235 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const HadalZoneDecG = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 332 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecH = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 487 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecI = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 870 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecJ = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 951 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecK = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 70 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const HadalZoneDecL = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 108 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
`;
const UssJohnstonDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 286 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
const CombJellyDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 412 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(1.1);
`;
