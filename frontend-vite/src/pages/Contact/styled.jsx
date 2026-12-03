import styled, { keyframes } from "styled-components";

const swell = keyframes`
  0%   { transform: translate3d(-50%, 0, 0) rotate(0deg); }
  100% { transform: translate3d(calc(-50% + 4px), -5px, 0) rotate(0.6deg); }
`;

export const Container = styled.div`
  position: relative;
  isolation: isolate;
  color: ${({ theme }) => theme.palette.navy};

  .page-body {
    position: relative;
    z-index: 1;
    width: min(1100px, 92vw);
    margin: 0 auto;
    padding: calc(64px + clamp(3rem, 7vw, 5rem)) 0 clamp(2rem, 5vw, 3rem);
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: start;
  }

  /* ---------- Canais de contato ---------- */
  .channels {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.8rem;
  }

  .channel {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem 1rem;
    background: ${({ theme }) => theme.palette.ivory}e6;
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    text-decoration: none;
    color: inherit;
    transition:
      border-color 0.3s ease,
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  .channel:hover {
    border-color: ${({ theme }) => theme.palette.gold}88;
    transform: translateX(4px);
    box-shadow: 0 10px 24px rgba(${({ theme }) => theme.rgb.shadow}, 0.07);
  }

  /* Mesmo medalhão das Tecnologias */
  .medallion {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.palette.gold}99;
    box-shadow:
      inset 0 0 0 3px ${({ theme }) => theme.palette.ivory},
      inset 0 0 0 4px ${({ theme }) => theme.palette.gold}40;
    background: radial-gradient(
      circle at 50% 35%,
      ${({ theme }) => theme.palette.highlight} 0%,
      ${({ theme }) => theme.palette.paperDeep} 100%
    );
    color: ${({ theme }) => theme.palette.navy};
    font-size: 1.25rem;
    transition: color 0.3s ease;
  }

  .channel:hover .medallion {
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .channel-text {
    display: grid;
    gap: 0.2rem;
    min-width: 0;
  }

  .channel-label {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .channel-value {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.05rem;
    color: ${({ theme }) => theme.palette.navy};
    overflow-wrap: anywhere;
  }

  /* Fuji entre as ondas, abaixo dos canais */
  .scene {
    position: relative;
    height: clamp(150px, 18vw, 210px);
    margin-top: 1.5rem;
  }

  .scene img {
    position: absolute;
    left: 50%;
    height: auto;
    pointer-events: none;
    user-select: none;
  }

  .scene .fuji {
    width: 58%;
    bottom: 32%;
    /* +3.8%: o pico fica 3.8% à esquerda do centro no arquivo da imagem */
    transform: translateX(calc(-50% + 3.8%));
    opacity: 0.85;
  }

  .scene .waves {
    width: 100%;
    bottom: 0;
    transform: translateX(-50%); /* centraliza mesmo sem a animação */
    transform-origin: 50% 100%;
    animation: ${swell} 3.2s ease-in-out infinite alternate;
  }

  /* ---------- Cartão do formulário ---------- */
  .form-card {
    position: relative;
    padding: clamp(1.5rem, 3.5vw, 2.4rem);
    background: ${({ theme }) => theme.palette.ivory};
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    box-shadow: 0 18px 40px rgba(${({ theme }) => theme.rgb.shadow}, 0.06);
  }

  .form-card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .form-card h2 {
    margin: 0 0 1.4rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.3rem, 2.2vw, 1.6rem);
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.palette.navy};
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }

    .scene {
      display: none; /* no celular, o formulário vem logo depois dos canais */
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .scene .waves {
      animation: none;
    }
    .channel {
      transition: none;
    }
  }
`;
