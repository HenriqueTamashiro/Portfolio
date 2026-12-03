import styled, { keyframes } from "styled-components";
import { rippleCurrent } from "../Ripples/shape";

/* Mesmo balanço das ondas do Hero (sobe, desliza e inclina a partir da base) */
const swell = keyframes`
  0%   { transform: translate3d(0, 0, 0) rotate(0deg); }
  50%  { transform: translate3d(var(--drift), -8px, 0) rotate(var(--tilt)); }
  100% { transform: translate3d(0, 0, 0) rotate(0deg); }
`;


export const StyledFooter = styled.footer`
  --sea-h: clamp(150px, 16vw, 250px);

  position: relative;
  width: 100%;
  margin-top: clamp(2rem, 5vw, 4rem);
  /* clip só na horizontal: as ondas saem pelas laterais sem rolagem,
     e nada é cortado em cima (overflow: hidden cortaria as cristas) */
  overflow-x: clip;

  /* ---------- Mar ---------- */
  .sea {
    position: relative;
    height: var(--sea-h);
    pointer-events: none;
    user-select: none;
  }

  .wave {
    position: absolute;
    bottom: calc(var(--sea-h) * 0.08);
    height: auto;
    transform-origin: 50% 100%;
    animation: ${swell} var(--period) ease-in-out infinite;
    will-change: transform;
  }

  /* Crista curvando para a direita, ancorada no canto esquerdo */
  .wave.left {
    left: -3vw;
    /* largura medida pela altura do mar: a onda (proporção 0.73) sempre cabe */
    width: calc(var(--sea-h) * 1.12);
    /* base transparente na imagem (~10% da altura = 7,3% da largura):
       desce essa diferença para esconder a base no mar como a da direita */
    bottom: calc(var(--sea-h) * 0.08 - var(--sea-h) * 1.12 * 0.073);
    --drift: 8px;
    --tilt: -0.8deg;
    --period: 9s;
  }

  /* Crista curvando para a esquerda, ancorada no canto direito */
  .wave.right {
    right: -3vw;
    width: calc(var(--sea-h) * 1.4); /* proporção 0.63 */
    --drift: -10px;
    --tilt: 0.8deg;
    --period: 11s;
    animation-delay: -3.5s;
  }

  .ripples {
    position: absolute;
    left: 0;
    bottom: -1px; /* cobre a fresta de subpixel com a barra */
    width: 100%;
    height: clamp(60px, 8vw, 125px); /* ondas maiores = faixa mais alta (ver Ripples/shape.js) */
  }

  .parallax > use {
    animation: ${rippleCurrent} 25s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
  }
  .parallax > use:nth-child(1) { animation-delay: -2s; animation-duration: 9s; fill: rgba(${({ theme }) => theme.rgb.blue}, 0.12); }
  .parallax > use:nth-child(2) { animation-delay: -3s; animation-duration: 12s; fill: rgba(${({ theme }) => theme.rgb.mist}, 0.6); }
  .parallax > use:nth-child(3) { animation-delay: -4s; animation-duration: 15s; fill: rgba(${({ theme }) => theme.rgb.blue}, 0.35); }
  /* última camada = cor do topo da barra (palette.barTop) → o mar "vira" o rodapé */
  .parallax > use:nth-child(4) { animation-delay: -5s; animation-duration: 22s; fill: ${({ theme }) => theme.palette.barTop}; }

  /* ---------- Barra ---------- */
  .bar {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.9rem 1.6rem;
    padding: 1.6rem 1.25rem 1.3rem;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.palette.barTop} 0%,
      ${({ theme }) => theme.palette.barBottom} 100%
    );
    color: ${({ theme }) => theme.palette.onBar};
  }

  /* Emblema "boiando" na emenda entre o mar e a barra */
  .emblem {
    position: absolute;
    left: 50%;
    top: 0;
    width: 34px;
    height: 34px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: ${({ theme }) => theme.palette.paper};
    box-shadow:
      0 0 0 3px ${({ theme }) => theme.palette.paper},
      0 0 0 4px ${({ theme }) => theme.palette.gold},
      0 6px 16px rgba(${({ theme }) => theme.rgb.shadow}, 0.3);
  }

  .text-container {
    margin: 0;
    text-align: center;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 0.9rem;
    letter-spacing: 0.06em;
  }

  .icon-container {
    display: flex;
    gap: 0.6rem;
  }

  .icon-container a {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid rgba(${({ theme }) => theme.rgb.onBar}, 0.45);
    color: ${({ theme }) => theme.palette.onBar};
    font-size: 0.95rem;
    text-decoration: none;
    transition:
      background 0.25s ease,
      border-color 0.25s ease,
      color 0.25s ease;
  }

  .icon-container a:hover {
    background: ${({ theme }) => theme.palette.onBar};
    border-color: ${({ theme }) => theme.palette.onBar};
    color: ${({ theme }) => theme.palette.barBottom};
  }

  /* Celular: mar um pouco mais alto e ondas saindo mais pelas laterais */
  @media (max-width: 720px) {
    --sea-h: clamp(120px, 34vw, 170px);

    .wave.left { left: -12vw; }
    .wave.right { right: -14vw; }
  }

  @media (prefers-reduced-motion: reduce) {
    .wave,
    .parallax > use {
      animation: none;
    }
  }
`;
