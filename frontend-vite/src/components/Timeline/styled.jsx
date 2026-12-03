import styled, { keyframes } from "styled-components";

/* Balanço lento das ondas decorativas */
const swell = keyframes`
  0%   { transform: translate3d(0, 0, 0) rotate(0deg); }
  100% { transform: translate3d(6px, -8px, 0) rotate(1.2deg); }
`;

export const Content = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(4rem, 9vw, 6.5rem) clamp(1rem, 5vw, 3rem) clamp(4rem, 8vw, 6rem);
  color: ${({ theme }) => theme.palette.navy};

  /* ---------- Ondas decorativas nas bordas ---------- */
  .deco {
    position: absolute;
    z-index: -1;
    height: auto;
    opacity: 0.5;
    pointer-events: none;
    user-select: none;
    animation: ${swell} 7s ease-in-out infinite alternate;
  }

  .deco-left {
    left: -4%;
    bottom: 6%;
    width: clamp(180px, 22vw, 340px);
  }

  .deco-right {
    right: -5%;
    top: 14%;
    width: clamp(180px, 20vw, 320px);
    transform-origin: 50% 100%;
    animation-delay: -3s;
  }

  /* ---------- Linha do tempo ---------- */
  .principles {
    position: relative;
    margin: 0 auto;
    max-width: 980px;
  }

  .steps {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: clamp(1.25rem, 3vw, 2rem);
  }

  .crack {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(50% - 10px);
    width: 20px;
    height: 100%;
    overflow: visible;
  }

  /* Cada etapa: [cartão] [nó] [vazio]  ou  [vazio] [nó] [cartão] */
  .principle {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 56px 1fr;
    align-items: center;
  }

  .principle.left .card {
    grid-column: 1;
    grid-row: 1;
    text-align: right;
  }

  .principle.right .card {
    grid-column: 3;
    grid-row: 1;
  }

  /* Losango de ouro sobre a rachadura */
  .node {
    grid-column: 2;
    grid-row: 1;
    justify-self: center;
    width: 14px;
    height: 14px;
    transform: rotate(45deg);
    background: ${({ theme }) => theme.colors.gradients.gold};
    box-shadow:
      0 0 0 4px ${({ theme }) => theme.palette.paper},
      0 0 0 5px ${({ theme }) => theme.palette.gold}66;
  }

  .card {
    position: relative;
    padding: 1.5rem 1.6rem;
    background: ${({ theme }) => theme.palette.ivory}e6;
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    transition:
      border-color 0.35s ease,
      box-shadow 0.35s ease;
  }

  .card:hover {
    border-color: ${({ theme }) => theme.palette.gold}88;
    box-shadow: 0 14px 30px rgba(${({ theme }) => theme.rgb.shadow}, 0.08);
  }

  .num {
    display: block;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 2.2rem;
    line-height: 1;
    background: ${({ theme }) => theme.colors.gradients.gold};
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .card h3 {
    margin: 0.6rem 0 0.55rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.15rem, 1.6vw, 1.35rem);
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.palette.navy};
  }

  .card p {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.95rem;
    font-weight: 300;
    line-height: 1.75;
    color: ${({ theme }) => theme.palette.ink};
  }

  /* Revelação: o cartão entra vindo do lado da rachadura */
  .principle.hiddenSection .card {
    opacity: 0;
  }
  .principle.left.hiddenSection .card {
    transform: translateX(-24px);
  }
  .principle.right.hiddenSection .card {
    transform: translateX(24px);
  }
  .principle.showSection .card {
    opacity: 1;
    transform: none;
    transition:
      opacity 0.7s ease,
      transform 0.7s ease,
      border-color 0.35s ease,
      box-shadow 0.35s ease;
  }

  /* ---------- Celular: rachadura à esquerda, cartões em uma coluna ---------- */
  @media (max-width: 760px) {
    .crack {
      left: 8px;
    }

    .principle {
      grid-template-columns: 36px 1fr;
    }

    .principle .node {
      grid-column: 1;
    }

    .principle.left .card,
    .principle.right .card {
      grid-column: 2;
      text-align: left;
    }

    .principle.left.hiddenSection .card {
      transform: translateX(24px);
    }

    .card {
      padding: 1.2rem 1.25rem;
    }

    .deco {
      opacity: 0.3;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .deco {
      animation: none;
    }
    .principle .card {
      transition: none !important;
      transform: none !important;
    }
  }
`;
