import styled, { keyframes } from "styled-components";

/* Mesmo balanço de mar das ondas do Hero, só que menor */
const swell = keyframes`
  0%   { transform: translate3d(-50%, 0, 0) rotate(0deg); }
  50%  { transform: translate3d(calc(-50% + 4px), -5px, 0) rotate(0.6deg); }
  100% { transform: translate3d(calc(-50% - 2px), -2px, 0) rotate(-0.3deg); }
`;

export const WindowLayout = styled.div`
  /* --d = diâmetro do retrato; todo o conjunto (Fuji, ondas) é medido nele */
  --d: clamp(190px, 21vw, 280px);

  position: relative;
  z-index: 1;
  width: min(1100px, 92vw);
  margin: 0 auto;
  padding: 2.5rem 0 5rem;

  .post-about {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  /* ---------- Retrato ---------- */
  .portrait {
    position: relative;
    width: calc(var(--d) * 1.36);
    height: calc(var(--d) * 1.25);
    margin: 0;
  }

  /* Anel de ouro: o "padding" mostra o gradiente atrás do disco */
  .ring {
    position: absolute;
    top: 0;
    left: 50%;
    width: var(--d);
    height: var(--d);
    padding: 4px;
    border-radius: 50%;
    transform: translateX(-50%);
    background: conic-gradient(
      from 200deg,
      ${({ theme }) => theme.palette.goldDark},
      ${({ theme }) => theme.palette.goldLight},
      ${({ theme }) => theme.palette.gold},
      #f0c56a,
      ${({ theme }) => theme.palette.goldDark}
    );
    box-shadow: 0 10px 30px rgba(${({ theme }) => theme.rgb.goldDark}, 0.18);
  }

  .disc {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    background: radial-gradient(
      circle at 50% 35%,
      ${({ theme }) => theme.palette.ivory} 0%,
      ${({ theme }) => theme.palette.discMid} 70%,
      ${({ theme }) => theme.palette.mist} 100%
    );
  }

  .disc img {
    display: block;
    width: 92%;
    margin: 7% auto 0;
    height: auto;
  }

  .fuji,
  .waves {
    position: absolute;
    left: 50%;
    height: auto;
    pointer-events: none;
    user-select: none;
  }

  .fuji {
    width: calc(var(--d) * 0.7);
    bottom: calc(var(--d) * 0.2);
    /* -50% centraliza a imagem; +6.5% (da largura do Fuji) leva o pico,
       que fica 3.8% à esquerda no arquivo, para baixo do rosto da foto,
       que fica um pouco à direita do centro do anel */
    transform: translateX(calc(-50% + 6.5%));
  }

  .waves {
    width: 100%;
    bottom: 0;
    transform: translateX(-50%); /* centraliza mesmo sem a animação */
    transform-origin: 50% 100%;
    animation: ${swell} 3.2s ease-in-out infinite alternate;
  }

  /* ---------- Nome e apresentação ---------- */
  .ornament {
    width: min(220px, 60vw);
    height: auto;
    margin-top: 0.6rem;
  }

  .name {
    margin: 0.4rem 0 0.9rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.7rem, 2.8vw, 2.3rem);
    letter-spacing: 0.04em;
    background: ${({ theme }) => theme.colors.gradients.gold};
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .presentation {
    max-width: 620px;
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: clamp(1rem, 1.2vw, 1.1rem);
    font-weight: 300;
    line-height: 1.75;
    color: ${({ theme }) => theme.palette.navy};
  }

  /* ---------- Áreas de atuação ---------- */
  .areas {
    list-style: none;
    margin: 3.5rem 0 0;
    padding: 0;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.25rem;
    text-align: left;
  }

  .area {
    position: relative;
    padding: 1.4rem 1.3rem 1.3rem;
    background: ${({ theme }) => theme.palette.ivory}d9;
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    backdrop-filter: blur(2px);
    transition:
      border-color 0.3s ease,
      transform 0.3s ease;
  }

  /* Fio de ouro no topo de cada cartão */
  .area::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 1.3rem;
    right: 1.3rem;
    height: 2px;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .area:hover {
    border-color: ${({ theme }) => theme.colors.cardBorderHover};
    transform: translateY(-3px);
  }

  .area h2 {
    margin: 0 0 0.6rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.05rem;
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .area p {
    margin: 0;
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.7;
    color: ${({ theme }) => theme.palette.ink};
  }

  @media (prefers-reduced-motion: reduce) {
    .waves {
      animation: none;
    }
    .area {
      transition: none;
    }
  }
`;
