import styled, { css } from "styled-components";
import marble from "../../assets/imgs/kintsugi/marble.webp";

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: url(${marble}) center top / cover no-repeat
    ${({ theme }) => theme.palette.paper};

  /* $ = prop só para o CSS (styled-components não a repassa ao HTML) */
  ${({ $fade }) =>
    $fade &&
    css`
      bottom: auto;
      height: min(100vh, 900px);
      background-color: transparent;
      -webkit-mask-image: linear-gradient(180deg, #000 45%, transparent 100%);
      mask-image: linear-gradient(180deg, #000 45%, transparent 100%);
    `}
`;
