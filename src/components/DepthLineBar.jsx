import styled from 'styled-components';

function DepthLineBar() {
  return <BarContainer>수심 {0} 미터</BarContainer>;
}

export default DepthLineBar;

const BarContainer = styled.p`
  border-bottom: 1px dashed hsla(0, 0%, 100%, 0.2);
  bottom: 18%;
  color: #fff;
  font-family: Roboto, sans-serif;
  font-size: 28px;
  font-weight: 700;
  padding-bottom: 10px;
  position: sticky;
  text-align: center;
  transform: translateY(-50%);
  transition: opacity 0.3s ease-in-out;
  width: 100%;
  z-index: 3;
`;
