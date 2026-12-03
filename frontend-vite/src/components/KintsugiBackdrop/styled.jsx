import styled, { css } from "styled-components";

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: url(${({ theme }) => theme.images.marble}) center top / cover no-repeat
    ${({ theme }) => theme.palette.paper};

  /* Saída suave no fim: sem isso o mármore terminava num corte reto logo
     acima do rodapé (o "mar" do rodapé é transparente e mostrava a borda) */
  --fade-out: clamp(160px, 22vh, 260px);
  -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - var(--fade-out)), transparent 100%);
  mask-image: linear-gradient(180deg, #000 calc(100% - var(--fade-out)), transparent 100%);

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
