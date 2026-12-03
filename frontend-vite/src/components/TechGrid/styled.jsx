import styled from "styled-components";
import { seigaiha } from "../../styles/patterns";

export const TechGridStyle = styled.section`
  position: relative;
  isolation: isolate;
  width: 100%;
  padding: clamp(4rem, 9vw, 6.5rem) clamp(1rem, 5vw, 3rem);

  /* Seigaiha dourado bem leve, sumindo no topo e na base */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    ${({ theme }) =>
      seigaiha(theme.palette.paper, `${theme.palette.gold}12`, 90)}
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
    mask-image: linear-gradient(
      180deg,
      transparent 0%,
      #000 22%,
      #000 78%,
      transparent 100%
    );
  }

  /*
   * Emenda com o Hero: o mar dele termina na cor LISA do papel, e aqui começa
   * o fundo da página (fibras + brilho), um pouco diferente → aparecia uma
   * linha reta. Esta faixa começa na cor lisa e some aos poucos.
   * ::after vem depois do ::before no mesmo z-index → fica por cima da estampa.
   */
  &::after {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: clamp(120px, 14vw, 200px);
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.palette.paper} 0%,
      ${({ theme }) => theme.palette.paper}00 100%
    );
  }

  .tech-grid {
    list-style: none;
    margin: 0 auto;
    padding: 0;
    max-width: 1080px;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: clamp(0.9rem, 1.8vw, 1.4rem);
  }

  .tech-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 1.8rem 1rem 1.5rem;
    background: ${({ theme }) => theme.palette.ivory}e6;
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    transition:
      transform 0.35s ease,
      border-color 0.35s ease,
      box-shadow 0.35s ease;
  }

  /* Fio de ouro que "conserta" o topo do cartão no hover */
  .tech-card::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 18%;
    right: 18%;
    height: 2px;
    background: ${({ theme }) => theme.colors.gradients.gold};
    transform: scaleX(0);
    transition: transform 0.45s ease;
  }

  .tech-card:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.palette.gold}88;
    box-shadow: 0 14px 30px rgba(${({ theme }) => theme.rgb.shadow}, 0.08);
  }

  .tech-card:hover::before {
    transform: scaleX(1);
  }

  /* Medalhão: anel de ouro duplo, como o emblema do site */
  .medallion {
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.palette.gold}99;
    box-shadow:
      inset 0 0 0 4px ${({ theme }) => theme.palette.ivory},
      inset 0 0 0 5px ${({ theme }) => theme.palette.gold}40;
    background: radial-gradient(
      circle at 50% 35%,
      ${({ theme }) => theme.palette.highlight} 0%,
      ${({ theme }) => theme.palette.paperDeep} 100%
    );
    color: ${({ theme }) => theme.palette.navy};
    transition:
      color 0.35s ease,
      transform 0.6s ease;
  }

  .tech-card:hover .medallion {
    color: ${({ theme }) => theme.palette.goldDark};
    transform: rotate(-8deg);
  }

  .tech-icon {
    width: 36px;
    height: 36px;
  }

  .medallion .icon {
    font-size: 1.9rem;
    line-height: 1;
  }

  .tech-name {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.74rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.navy};
  }

  /* Tablet e celular: cartões horizontais, 2 por linha (sem rolagem interna) */
  @media (max-width: 900px) {
    .tech-grid {
      /* minmax(0, 1fr): a coluna pode ficar menor que a palavra mais longa
         (1fr sozinho = minmax(auto, 1fr) e "POSTGRESQL" alargava a página) */
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-width: 560px;
    }

    .tech-card {
      flex-direction: row;
      justify-content: flex-start;
      gap: 0.85rem;
      padding: 0.8rem 0.9rem;
    }

    .tech-card::before {
      left: 10%;
      right: 10%;
    }

    .medallion {
      width: 52px;
      height: 52px;
      flex-shrink: 0;
    }

    .tech-icon {
      width: 26px;
      height: 26px;
    }

    .medallion .icon {
      font-size: 1.4rem;
    }

    .tech-name {
      font-size: 0.68rem;
      letter-spacing: 0.12em;
      min-width: 0;
      overflow-wrap: anywhere; /* último recurso: nunca vaza do cartão */
    }
  }

  /* Celulares estreitos: medalhão e espaços menores para o nome caber */
  @media (max-width: 420px) {
    .tech-card {
      gap: 0.6rem;
      padding: 0.7rem;
    }

    .medallion {
      width: 44px;
      height: 44px;
    }

    .tech-icon {
      width: 22px;
      height: 22px;
    }

    .tech-name {
      letter-spacing: 0.06em;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tech-card,
    .tech-card::before,
    .medallion {
      transition: none;
    }
  }
`;
