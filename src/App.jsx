import viteLogo from '/vite.svg';
import styled from 'styled-components';
import WaveCanvas from './components/WaveCanvas';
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
      </OceanContainer>
    </SeaContainer>
  );
}

export default App;

const SeaContainer = styled.div`
  background: linear-gradient(to top, rgb(247, 235, 195), skyblue);
  width: 100vw;
  // position: relative;
  z-index: 999;
  overflow-x: hidden;
`;

const TitleWapper = styled.div`
  width: 100%;
  height: 952px;
  flex-direction: column;
  display: flex;
  justify-content: center;
  align-items: center;
  // position: relative;
  // z-index: 999;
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
  text-align: center;
`;

const OceanContainer = styled.div`
  position: relative;
  top: -160px;
  width: 100%;
  height: 100%;
  // background: linear-gradient(to top, #015871, #ade6e0);
`;

// const Ocean
