import { createGlobalStyle } from "styled-components";

export default createGlobalStyle`
  * {
    padding: 0;
    outline: none;
    margin: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${({ theme }) => theme.fonts?.sans ?? '"Inter", sans-serif'};
    -webkit-font-smoothing: antialiased; /* traço mais limpo no Montserrat leve */
    min-height: 100vh;
    color: ${({ theme }) => theme.colors.textColor};
    background-color: ${({ theme }) => theme.colors.primaryDarkColor};
    /* Papel washi: fibras bem leves (ruído SVG) + luz quente difusa */
    background-image:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
      radial-gradient(ellipse at 20% 0%, #fffaf0 0%, transparent 55%),
      radial-gradient(ellipse at 80% 100%, #e9eef5 0%, transparent 60%);
    background-attachment: fixed;
    -webkit-font-smoothing: antialiased;
  }

  ::selection {
    background: ${({ theme }) => theme.palette?.gold ?? "#c0913a"}55;
    color: inherit;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  html, body, #root {
    height: 100%;
    scrollbar-color: ${({ theme }) => theme.colors.primaryGlow} transparent;
    scrollbar-width: thin;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.primaryBorder};
    border-radius: 3px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.primaryGlow};
  }

  .page {
    opacity: 0;
    transform: translateY(60px);
  }
  .page-active {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.8s ease, transform 0.6s ease;
  }
  .baseSection {
    opacity: 0;
    transition: opacity 0.8s ease-in-out, transform 0.8s ease-in-out;
    will-change: opacity, transform;
  }
  .hiddenSection {
    opacity: 0;
    transform: translateY(10px);
    pointer-events: none;
    visibility: hidden;
  }
  .showSection {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
    z-index: 0;
    visibility: visible;
  }
  .show {
    opacity: 1;
    pointer-events: auto;
    transition: opacity 0.8s ease;
  }
  .hide {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.8s ease;
  }

  @media (max-width: 480px) {
    * {
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    *::-webkit-scrollbar {
      display: none;
    }
  }

`;
