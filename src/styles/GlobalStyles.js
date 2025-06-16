import { createGlobalStyle } from 'styled-components';

import Pretendard100 from '../assets/fonts/Pretendard-Thin.ttf';
import Pretendard200 from '../assets/fonts/Pretendard-ExtraLight.ttf';
import Pretendard300 from '../assets/fonts/Pretendard-Light.ttf';
import Pretendard400 from '../assets/fonts/Pretendard-Regular.ttf';
import Pretendard500 from '../assets/fonts/Pretendard-Medium.ttf';
import Pretendard600 from '../assets/fonts/Pretendard-SemiBold.ttf';
import Pretendard700 from '../assets/fonts/Pretendard-Bold.ttf';
import Pretendard800 from '../assets/fonts/Pretendard-ExtraBold.ttf';
import Pretendard900 from '../assets/fonts/Pretendard-Black.ttf';
import WarhavenB from '../assets/fonts/NEXON_Warhaven/NEXON_Warhaven_Bold.ttf';
import WarhavenR from '../assets/fonts/NEXON_Warhaven/NEXON_Warhaven_Regular.ttf';
import Vitrocore from '../assets/fonts/VITRO CORE TTF.ttf';

const GlobalStyles = createGlobalStyle`
  /* Reset CSS */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, div, span, applet, object, iframe,
  h1, h2, h3, h4, h5, h6, p, blockquote, pre,
  a, abbr, acronym, address, big, cite, code,
  del, dfn, em, img, ins, kbd, q, s, samp,
  small, strike, strong, sub, sup, tt, var,
  b, u, i, center,
  dl, dt, dd, menu, ol, ul, li,
  fieldset, form, label, legend,
  table, caption, tbody, tfoot, thead, tr, th, td,
  article, aside, canvas, details, embed,
  figure, figcaption, footer, header, hgroup,
  main, nav, output, ruby, section, summary,
  time, mark, audio, video {
    margin: 0;
    padding: 0;
    border: 0;
    font: inherit;
    vertical-align: baseline;
  }

  html, body {
    height: 100%;
    line-height: 1.5;
    font-family: 'Noto Sans KR', sans-serif;
    background-color: #fff;
    color: #000;
  }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard100}) format('truetype');
      font-weight: 100;
      font-style: normal;
      font-display: swap;
    }
  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard200}) format('truetype');
      font-weight: 200;
      font-style: normal;
      font-display: swap;
    }    

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard300}) format('truetype');
      font-weight: 300;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard400}) format('truetype');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard500}) format('truetype');
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard600}) format('truetype');
      font-weight: 600;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard700}) format('truetype');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
      
  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard800}) format('truetype');
      font-weight: 800;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'Pretendard';
      src: url(${Pretendard900}) format('truetype');
      font-weight: 900;
      font-style: normal;
      font-display: swap;
    }

  @font-face {
      font-family: 'WarhavenB';
      src: url(${WarhavenB}) format('truetype');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
  @font-face {
      font-family: 'WarhavenR';
      src: url(${WarhavenR}) format('truetype');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
  @font-face {
      font-family: 'Vitrocore';
      src: url(${Vitrocore}) format('truetype');
      font-weight: 100;
      font-style: normal;
      font-display: swap;
    }

  /* HTML5 display-role reset for older browsers */
  article, aside, details, figcaption, figure,
  footer, header, hgroup, main, menu, nav, section {
    display: block;
  }

  ol, ul {
    list-style: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
    font: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  #root {
  // max-width: 1280px;
  margin: 0 auto;
//   padding: 2rem;
  text-align: center;
}
`;

export default GlobalStyles;
