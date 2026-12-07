import styled from "styled-components";

export const StyledBar = styled.div`
  width: 100%;
  position: fixed;
  top: 48px;

  z-index: 9;
  pointer-events: none;

  display: flex;
  align-items: center;
  justify-content: center;

  .bar {
    stroke: ${({ theme }) => theme.colors.primaryBorder};
    stroke-width: 2;
    fill: none;
    stroke-linecap: round;
  }
  .bgBar {
    stroke: ${({ theme }) => theme.palette.navy}16;
    stroke-width: 2;
    fill: none;
    stroke-linecap: round;
  }

  .progress-bar {
    position: relative;
    width: 100%;
  }

  .progress-svg {
    display: block;
    width: 100%;
    height: 26px;
  }

  /* Trilho preenchido: esticado da esquerda (0 → 1) pelo index.jsx */
  .progress-svg.fill {
    position: absolute;
    inset: 0;
    transform: scaleX(0);
    transform-origin: 0 50%;
    will-change: transform;
  }
`;
