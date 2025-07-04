import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const depthStages = [
  {
    label: '표층',
    max: 200,
    color: '#00cfff',
    description: '광량이 충분한 유광층',
  },
  {
    label: '중층',
    max: 1000,
    color: '#0077be',
    description: '빛이 점차 없어지는 미광층',
  },
  {
    label: '점심층',
    max: 4000,
    color: '#003f5c',
    description: '빛이 들지 않는 무광층',
  },
  {
    label: '심해층',
    max: 6000,
    color: '#262691',
    description: '빛이 들지 않는 무광층',
  },
  {
    label: '초심해층',
    max: 11034,
    color: '#4921ad',
    description: '빛이 들지 않는 무광층',
  },
];

function getCurrentStage(depth) {
  return (
    depthStages.find((stage) => depth <= stage.max) ||
    depthStages[depthStages.length - 1]
  );
}

function DepthLineBar() {
  const [depth, setDepth] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const fixedStartScrollTop = useRef(null);

  useEffect(() => {
    const scrollContainer = document.getElementById('scroll-container');
    const bar = document.getElementById('depth-line-bar');
    const oceanBottom = document.getElementById('ocean-bottom-img');

    if (!scrollContainer || !bar || !oceanBottom) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;

      const barRect = bar.getBoundingClientRect();
      const oceanBottomRect = oceanBottom.getBoundingClientRect();

      const barBottom = barRect.bottom;
      const oceanBottomTop = oceanBottomRect.top;

      // sticky 상태 진입 기준: 화면 하단 25%
      const triggerLine = window.innerHeight * 0.75;

      if (barBottom <= triggerLine) {
        if (!isSticky) {
          setIsSticky(true);
          fixedStartScrollTop.current = scrollTop;
        }

        // 전체 스크롤 범위 기준으로 비율 계산
        const maxDepth = 11034;

        // 계산 대상: sticky 시작부터 oceanBottom까지의 거리
        const barToBottomY =
          oceanBottom.getBoundingClientRect().top +
          scrollTop -
          bar.offsetHeight / 2;

        const scrollFromStickyStart = scrollTop - fixedStartScrollTop.current;

        const maxScrollableDistance =
          barToBottomY - fixedStartScrollTop.current;

        const ratio = scrollFromStickyStart / maxScrollableDistance;
        const measuredMaxDepth = 10955;
        const trueMaxDepth = 11034;
        const correctionRatio = trueMaxDepth / measuredMaxDepth;

        const currentDepth = Math.min(
          Math.round(ratio * maxDepth * correctionRatio),
          trueMaxDepth,
        );

        setDepth(currentDepth >= 0 ? currentDepth : 0);
      } else {
        if (isSticky) {
          setIsSticky(false);
          fixedStartScrollTop.current = null;
          setDepth(0);
        }
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [isSticky]);
  const stage = getCurrentStage(depth);

  return (
    <BarContainer
      id="depth-line-bar"
      style={{
        opacity: depth >= 1 ? 1 : 0,
      }}
    >
      <Label style={{ color: stage.color }}>{stage.label}</Label>
      <Description>{stage.description}</Description>
      <Depth>
        <DepthTitle>수심</DepthTitle>
        <DepthValue>{depth}M</DepthValue>
      </Depth>
    </BarContainer>
  );
}

export default DepthLineBar;

const BarContainer = styled.div`
  position: sticky;
  display: flex;
  flex-direction: row;
  justify-content: center;
  bottom: 25%;
  width: 100%;
  gap: 10px;
  text-align: center;
  transform: translateY(-50%);
  z-index: 3;
  padding: 12px 0;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(4px);
  border-top: 1px dashed hsla(0, 0%, 100%, 0.2);
  border-bottom: 1px dashed hsla(0, 0%, 100%, 0.2);
  transition: opacity 0.3s ease-in-out;
`;

const Label = styled.div`
  font-family: 'WarhavenB';
  font-size: 28px;
  font-weight: 700;
  text-align: center;
`;

const Description = styled.div`
  color: #ccc;
  font-size: 16px;
  margin: auto 0;
  justify-content: center;
  text-align: center;
`;

const Depth = styled.div`
  color: #fff;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  font-size: 28px;
  font-weight: 700;
  margin: auto 0;
  gap: 9px;
  width: 172px;
`;

const DepthTitle = styled.div`
  justify-content: flex-start;
`;

const DepthValue = styled.div``;
