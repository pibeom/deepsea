import { useRef, useEffect, useState } from 'react';
// import viteLogo from '/vite.svg';
import styled, { keyframes } from 'styled-components';
import WaveCanvas from './components/WaveCanvas';
import AnimalImage from './components/AnimalImage';
import BubblesLayer from './components/BubblesLayer';
import DepthLineBar from './components/DepthLineBar';
import OceanBottomtop from './images/ocean-bottom-top.svg';
import TriesteImage from './components/TriesteImage.jsx';

import { oceanItems } from './components/OceanItems';
import { oceanItemsB } from './components/OceanItemsB';
import { oceanItemsC } from './components/OceanItemsC';
import { oceanItemsD } from './components/OceanItemsD';

const textWidth = 1;
const viewWidth = 100; // 백분률로 입력
function App() {
  const scrollRef = useRef(null);
  const [depth, setDepth] = useState(0);
  useEffect(() => {
    const preventClick = (e) => {
      e.preventDefault();
    };

    // 좌클릭 (mousedown)과 우클릭 (contextmenu) 막기
    document.addEventListener('mousedown', preventClick);
    document.addEventListener('contextmenu', preventClick);

    return () => {
      document.removeEventListener('mousedown', preventClick);
      document.removeEventListener('contextmenu', preventClick);
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let idleTimer = null;

    const handleIdleScrollToTop = () => {
      if (container.scrollTop > 0) {
        container.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const resetIdleTimer = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(handleIdleScrollToTop, 15000); // 초 후 상단 이동
    };

    container.addEventListener('scroll', resetIdleTimer);

    resetIdleTimer();

    return () => {
      container.removeEventListener('scroll', resetIdleTimer);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, []);

  return (
    <Viewbox>
      <SeaContainer
        id="scroll-container"
        ref={scrollRef}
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
          <OceanWrapper>
            <Ocean data-ocean>
              <BubblesLayer view={viewWidth} />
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
                빛이 존재는 하지만 광량이 부족해 광합성이 불가능하며 <br /> 발광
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
                많은 심해 생물들은 빛의 스펙트럼에서 가장 먼저 사라지는
                <br /> 붉은색을 몸의 위장색으로 활용합니다.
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
                먹지 않고 <br />
                생존한 기록이 있습니다.
              </GiantIsopodDec>
              <ColossalSquidDec>
                남극하트지느러미오징어는 최대 10m 길이에,
                <br /> 700kg에 달하는 가장 거대한 오징어 입니다.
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
                <br />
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
                심해저평원 구역으로 산소 생성도 없어, <br />
                극한 압력과 어둠 속에서 특수한 <br />
                생물들이 서식합니다.
              </AbyssalZoneDecA>
              <MegamouthShark>
                가장 크게 자라는 상어 종 중 하나로, <br />
                일부 개체는 최대 7m까지 성장합니다.
              </MegamouthShark>
              <FacelessFish>
                무안어는 눈이 피부 아래에 묻혀있어 마치 얼굴이 없는 것처럼
                보입니다.
              </FacelessFish>
              <AbyssalZoneDecB>
                여기는 남중국해 마닐라 해구의 가장 깊은 지점입니다.
              </AbyssalZoneDecB>
              <CuvierDec>
                민부리고래는 지구상에서 가장 깊이 잠수하는 포유류입니다.
              </CuvierDec>
              <CookieCutterSharkDec>
                쿠키커터상어는 먹잇감의 살점을 쿠키 모양으로 도려내는 독특한
                먹이 습성을 가지고 있습니다.
              </CookieCutterSharkDec>
              <MidnightZoneDecC>
                여기가 바다의 평균 깊이입니다.
              </MidnightZoneDecC>
              <MidnightZoneDecD>
                하지만 일부 지역은 더 깊은 곳도 있습니다.
              </MidnightZoneDecD>
              <MidnightZoneDecE>훨씬 더 깊은 곳</MidnightZoneDecE>
              <TitanicDec>
                1912년 4월 14일, 타이타닉호는 깊이 3,800m의 바닷속으로
                가라앉았습니다.
              </TitanicDec>
              <ToothfishDec>
                영하의 수온에서도 얼지 않도록 몸 속에 항동결 단백질(antifreeze
                proteins)을 가지고 있습니다.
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
                초심해층의 대부분은 깊은 바닷속 골짜기 해구에 있습니다.
              </HadalZoneDecB>
              <HadalZoneDecC>
                해구는 지각 판이 만나 서로 밀어 넣는 ‘섭입(subduction)’ 과정으로
                만들어집니다.
              </HadalZoneDecC>
              <HadalZoneDecD>심해는 고요하고 광활한 세계입니다.</HadalZoneDecD>
              <HadalZoneDecE>
                극한의 환경 때문에
                <br /> 이곳의 생물은 드뭅니다.
              </HadalZoneDecE>
              <HadalZoneDecF>
                그럼에도 살아남은 생물들은
                <br /> 놀라운 적응력을 지녔습니다.
              </HadalZoneDecF>
              <HadalZoneDecG>
                깊고 깊은 심해는 아직 밝혀진 것이 없습니다.
              </HadalZoneDecG>
              <HadalZoneDecG2>
                더 내려가 미지의 영역을 탐사해보세요.
              </HadalZoneDecG2>
              <HadalZoneDecH>
                여기는 인도양 자와 해구의 가장 깊은 지점입니다.
              </HadalZoneDecH>
              <HadalZoneDecI>
                여기는 푸에르토리코 해구의 가장 깊은 지점입니다.
              </HadalZoneDecI>
              <HadalZoneDecJ>
                우리는 이제 에베레스트산의 높이만큼
                <br /> 바닷속으로 들어왔습니다.
              </HadalZoneDecJ>
              <UssJohnstonDec>
                1944년, ‘사무엘 B.로버츠’는 제2차 세계대전 중 침몰 한 미국 해군
                구축함으로 현재까지 중 가장 깊은 곳에서 발견된 난파선입니다.
              </UssJohnstonDec>
              <CombJellyDec>
                유즐동물은 5억 년 이상 지구에 살아온 고대의 생명체입니다.
                겉모습은 해파리를 닮았지만,
                <br /> 다른 종에 속합니다.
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
              <HadalZoneDecJ2>
                하지만 바다에는 이보다 더 깊은 곳이 있습니다.
              </HadalZoneDecJ2>
              <HadalZoneDecK>
                그곳의 이름은 ‘챌린저 딥’,
                <br /> 인류가 도전한 가장 깊은 바다입니다.
              </HadalZoneDecK>
              <HadalZoneDecL>
                1960년 1월 23일, 자크 피카르와 돈 월시는 잠수정 ‘트리에스테’에
                몸을 실었습니다.
              </HadalZoneDecL>
              <HadalZoneDecM>
                그들의 목표는 바닷속 가장 깊은 지점에
                <br /> 도달하는 것이었습니다.
              </HadalZoneDecM>
              <HadalZoneDecN>
                그들은 비좁은 잠수정 안에 극한의 수압과 싸워야 했고, 창문에 금이
                가는 위기 속에서도 임무를 완수했습니다.
              </HadalZoneDecN>
              <HadalZoneDecO>
                2012년 3월 26일, 영화감독 제임스 카메론은
                <br /> ‘딥씨 챌린저호’를 타고 챌린저 딥으로 향합니다.
              </HadalZoneDecO>
              <HadalZoneDecP>
                표면에서 해저에 도착하는 데에
                <br /> 약 2시간 40분밖에 걸리지 않았습니다.
              </HadalZoneDecP>
              <HadalZoneDecQ>
                딥씨 챌린저호는 10,908m에 도달하여
                <br /> 약 3시간 동안 마리아나 해구를 탐사했습니다.
              </HadalZoneDecQ>
              <HadalAmphipodDec>
                수심 11,000m에 이르는 심해 극한 환경에서 알루미늄 방어막과 특수
                효소를 이용해 생존하는
                <br /> 독특한 심해 갑각류입니다.
              </HadalAmphipodDec>
              <HadalZoneDecR>
                2019년, 빅터 베스코보가 잠수정
                <br /> ‘리미팅 팩터’로 챌린저 딥에 도전했습니다.
              </HadalZoneDecR>
              <HadalZoneDecS>
                그는 10,934m까지 내려가 세계 최고
                <br /> 심해 기록을 달성했습니다.
              </HadalZoneDecS>
              <HadalZoneDecT>
                심해는 여전히 빈칸이 많은 미지의 영역입니다.
                <br /> 그리고 인류의 도전은 끝나지 않았습니다.
              </HadalZoneDecT>
              <TriesteImage currentDepth={depth} />
            </OceanS>
            <DepthLineBar
              scrollRef={scrollRef}
              depth={depth}
              setDepth={setDepth}
            />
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
  width: ${viewWidth}%;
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

// const TriesteImg = styled.img`
//   grid-column: 1 / span 8;
//   grid-row: 143;
//   max-width: 400px;
//   position: sticky;
//   top: 40%;
//   // bottom: 100px;
//   transform: translateY(-50%);
//   animation: ${SubFloat} 6s ease-in-out infinite;
// `;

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
  transform: scaleX(1.1);
`;

const Copyright = styled.p`
  color: #4d4d80;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  padding-top: 30px;
  margin: 0 auto;
  // left: 50%;
  // transform: translateX(-50%);
  transform: scaleX(1.2);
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
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 7px;
  // transform: scaleX(1.2);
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
  grid-row: 111 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;

const SeaAngelDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 156 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;

const JSpiderCrabDec = styled.span`
  color: white;
  grid-column: 1 / span 8;
  grid-row: 218 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
`;

const CoelacanthDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 236 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  grid-row: 349 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const OrangeRoughyDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 368 / span 4;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;

const BlobfishDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 390 / span 4;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;

const GoblinSharkDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 432 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const BigRedJellyfishDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 497 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const GiantTubeWormDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 522 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  grid-row: 603 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const TelescopeOctopusDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 670 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const GiantIsopodDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 704 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const ColossalSquidDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 737 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  grid-row: 870 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const SquidwormDec = styled.span`
  color: white;
  grid-column: 2 / span 7;
  grid-row: 886 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
`;
const BlackSwallowerDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 918 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const ScalyFootSnailDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 953 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const VampireSquidDec = styled.span`
  color: white;
  grid-column: 2 / span 3;
  grid-row: 972 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HeadlessChickenFishDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 987 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const ZombieWormDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 995 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const CuvierDec = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 4 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const CookieCutterSharkDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 136 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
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
  transform: scaleX(${textWidth});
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
  transform: scaleX(${textWidth});
`;
const TitanicDec = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 274 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const ToothfishDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 303 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
`;

const MegamouthShark = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 538 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const FacelessFish = styled.span`
  color: white;
  grid-column: 3 / span 3;
  grid-row: 703 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecG2 = styled.span`
  color: white;
  grid-column: 3 / span 4;
  grid-row: 380 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecJ2 = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 38 / span 1;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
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
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecL = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 104 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecM = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 137 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecN = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 203 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecO = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 286 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecP = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 325 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecQ = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 344 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecR = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 469 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecS = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 535 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalZoneDecT = styled.span`
  color: white;
  grid-column: 2 / span 6;
  grid-row: 600 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const UssJohnstonDec = styled.span`
  color: white;
  grid-column: 3 / span 5;
  grid-row: 285 / span 2;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const CombJellyDec = styled.span`
  color: white;
  grid-column: 4 / span 4;
  grid-row: 411 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
const HadalAmphipodDec = styled.span`
  color: white;
  grid-column: 2 / span 4;
  grid-row: 405 / span 3;
  display: grid;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  transform: scaleX(${textWidth});
  word-break: keep-all;
`;
