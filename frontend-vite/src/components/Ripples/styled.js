import styled, { keyframes } from "styled-components";
import { RIPPLE_WAVE, RIPPLE_BOX_H, rippleTile } from "./shape";

/*
 * 1 onda na tela, em px = altura da faixa × (comprimento ÷ altura do quadro).
 * cqh = 1% da altura do CONTÊINER (.ripples, que tem container-type: size):
 * a onda cresce junto com a altura que Hero/Footer definirem.
 */
const WAVE_PX = `(100cqh * ${RIPPLE_WAVE / RIPPLE_BOX_H})`;

/* Desliza exatamente 1 onda por ciclo → o recomeço cai no mesmo desenho */
const drift = keyframes`
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(calc(-1 * ${WAVE_PX}), 0, 0); }
`;

const LAYERS = [
  { dy: 0, duration: 9, delay: -2 },
  { dy: 3, duration: 12, delay: -3 },
  { dy: 5, duration: 15, delay: -4 },
  { dy: 7, duration: 22, delay: -5 },
];

/*
 * Cada camada = uma <div> com a COR de fundo (definida por quem usa:
 * .ripples > :nth-child(n) { background-color }) recortada no formato da
 * onda por uma máscara repetida na horizontal.
 * A animação move a camada inteira com transform: a GPU só desliza uma
 * imagem pronta. Antes eram <use> animados DENTRO de um <svg>, o que
 * obrigava o navegador a repintar a cada quadro (travava a rolagem no celular).
 */
export const RippleStyle = styled.div`
  container-type: size; /* habilita cqh para as camadas */
  overflow: hidden;
  pointer-events: none;

  > span {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    /* 1 onda a mais que a tela: sobra desenho enquanto desliza */
    width: calc(100% + ${WAVE_PX});
    -webkit-mask-repeat: repeat-x;
    mask-repeat: repeat-x;
    -webkit-mask-size: auto 100%;
    mask-size: auto 100%;
    animation: ${drift} 25s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
    will-change: transform;
  }

  ${LAYERS.map(
    ({ dy, duration, delay }, i) => `
  > span:nth-child(${i + 1}) {
    -webkit-mask-image: ${rippleTile(dy)};
    mask-image: ${rippleTile(dy)};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  }`,
  ).join("")}

  @media (prefers-reduced-motion: reduce) {
    > span {
      animation: none;
    }
  }
`;

export const RIPPLE_LAYERS = LAYERS.length;
