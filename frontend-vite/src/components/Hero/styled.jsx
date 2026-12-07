import styled, { keyframes } from "styled-components";

/* ---------- Movimentos sutis ---------- */

/* Ondula como mar de verdade: sobe, desliza e inclina pouco, a partir da base */
const swell = keyframes`
  0%   { transform: translate3d(0, 0, 0) rotate(0deg) scale(1, 1); }
  30%  { transform: translate3d(calc(var(--drift) * 0.6), -6px, 0) rotate(calc(var(--tilt) * 0.5)) scale(1.006, 1.012); }
  60%  { transform: translate3d(var(--drift), -11px, 0) rotate(var(--tilt)) scale(1.012, 1.022); }
  100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1, 1); }
`;

/* Entrada: a onda "chega" de baixo */
const rise = keyframes`
  from { opacity: 0; transform: translate3d(0, 18%, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

/* Reflexo dourado que atravessa o kanji de tempos em tempos */
/*
 * Brilho atravessando o kanji. Move a FAIXA com transform (a GPU só desliza
 * uma camada já pintada). Antes animava background-position, o que obrigava
 * o navegador a repintar o kanji mascarado a cada quadro — inclusive durante
 * a rolagem, travando no celular.
 * Faixa = 250% da largura do kanji: -96% a deixa toda à esquerda (fora),
 * 36% a leva toda para a direita (o mesmo percurso do background 160% → -60%).
 */
const sheen = keyframes`
  0%, 62%  { transform: translate3d(-96%, 0, 0); }
  100%     { transform: translate3d(36%, 0, 0); }
`;

export const HeroStyle = styled.section`
  --sea-h: clamp(170px, 34vh, 380px);

  position: relative;
  isolation: isolate;
  min-height: 100svh;
  padding: calc(64px + clamp(1rem, 4vh, 2.5rem)) 1.25rem
    calc(var(--sea-h) * 0.62);
  display: grid;
  place-items: center;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textColor};
  /* Mármore kintsugi (do Figma) + um brilho suave no centro para o texto */
  background:
    radial-gradient(
      ellipse 45% 40% at 50% 40%,
      ${({ theme }) => theme.palette.heroGlow} 0%,
      transparent 70%
    ),
    url(${({ theme }) => theme.images.marble}) center top / cover no-repeat,
    ${({ theme }) => theme.palette.paper};

  /* ---------- Céu: Fuji em aquarela, bem ao fundo ---------- */
  .sky {
    position: absolute;
    inset: 0;
    z-index: -2;
    pointer-events: none;
  }

  /*
   * Fuji ancorado pelo PICO: fica 90px acima do logo (atrás da base do kanji).
   * O conteúdo é centralizado → o logo fica perto de 50% da altura do Hero.
   * No arquivo, o pico está a 28.3% da altura e a proporção é 889:380, então
   * a distância do topo da imagem até o pico = largura × 0.283 / 2.339 ≈ × 0.121.
   */
  .fuji {
    --fw: min(84vw, 1080px);
    position: absolute;
    top: calc(50% - 90px - var(--fw) * 0.121);
    left: 50%;
    width: var(--fw);
    max-width: none; /* o Tailwind limita img a 100%: no celular cortava os 118vw */
    height: auto; /* width/height no <img> só reservam a proporção */
    opacity: 0.55;
    /* fixa (sem animação). -50% centraliza; +3.8% leva o pico (3.8% à esquerda no arquivo) ao centro */
    transform: translate3d(calc(-50% + 3.8%), 0, 0);
    -webkit-mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
    mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
  }

  /* ---------- Conteúdo central ---------- */
  .content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    max-width: 760px;
  }

  .content > * {
    opacity: 0;
  }
  &.live .content > * {
    animation: ${fadeUp} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
  }
  .content > :nth-child(1) {
    animation-delay: 0.15s;
  }
  .content > :nth-child(2) {
    animation-delay: 0.3s;
  }
  .content > :nth-child(3) {
    animation-delay: 0.55s;
  }
  .content > :nth-child(4) {
    animation-delay: 0.7s;
  }
  .content > :nth-child(5) {
    animation-delay: 0.85s;
  }
  .content > :nth-child(6) {
    animation-delay: 1s;
  }

  .eyebrow {
    margin: 0 0 1.25rem;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: clamp(0.75rem, 1vw, 0.8rem);
    font-weight: 500;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .kanji {
    position: relative;
    height: clamp(170px, 30vh, 330px);
    aspect-ratio: 790 / 1003;
  }

  .kanji img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(
      0 14px 22px rgba(${({ theme }) => theme.rgb.shadow}, 0.14)
    );
  }

  /* O brilho só aparece onde há kanji (máscara = a própria imagem).
     .sheen = janela parada com a máscara; ::before = faixa de luz que desliza */
  .kanji .sheen {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    /* Máscara só usa o contorno (alpha); vem do tema para reaproveitar o
       mesmo arquivo do <img> do kanji, que já está em cache */
    -webkit-mask: url(${({ theme }) => theme.images.kanjiSm}) center / contain
      no-repeat;
    mask: url(${({ theme }) => theme.images.kanjiSm}) center / contain no-repeat;
    mix-blend-mode: screen;
  }
  .kanji .sheen::before {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 250%;
    background: linear-gradient(
      105deg,
      transparent 42%,
      rgba(255, 236, 190, 0.75) 50%,
      transparent 58%
    );
    transform: translate3d(-96%, 0, 0); /* parado = fora do kanji */
    animation: ${sheen} 7s ease-in-out 1.8s infinite;
  }

  .logotype {
    margin: clamp(1rem, 3vh, 1.75rem) 0 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(1.35rem, 3vw, 2.4rem);
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: 0.42em;
    margin-right: -0.42em;
    text-transform: uppercase;
    background: ${({ theme }) => theme.colors.gradients.gold};
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: ${({ theme }) => theme.palette.gold};
  }

  .ornament {
    width: min(420px, 70vw);
    height: auto;
    margin: clamp(0.75rem, 2vh, 1.1rem) 0;
  }

  .tagline {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: clamp(0.75rem, 1.2vw, 0.98rem); /* mínimo 12px */
    font-weight: 400;
    line-height: 2;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textColor};
  }

  .buttons {
    margin-top: clamp(1.4rem, 3.5vh, 2.25rem);
    display: flex;
    gap: 0.9rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 200px;
    padding: 0.85em 1.8em;
    border-radius: 6px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    text-decoration: none;
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease,
      background-color 0.3s ease,
      color 0.3s ease;
  }

  .btn.solid {
    background: ${({ theme }) => theme.palette.navy};
    color: ${({ theme }) => theme.palette.paper};
    border: 1.5px solid ${({ theme }) => theme.palette.navy};
  }

  .btn.solid:hover {
    background: ${({ theme }) => theme.palette.indigo};
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(${({ theme }) => theme.rgb.shadow}, 0.22);
    color: white;
  }

  .btn.gold {
    color: ${({ theme }) => theme.palette.goldDark};
    background: rgba(${({ theme }) => theme.rgb.ivory}, 0.7);
    border: 1.5px solid ${({ theme }) => theme.palette.gold};
  }

  .btn.gold:hover {
    background: ${({ theme }) => theme.palette.gold};
    color: ${({ theme }) => theme.palette.onAccent};
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(${({ theme }) => theme.rgb.gold}, 0.28);
  }

  .btn:focus-visible {
    outline: 2px solid ${({ theme }) => theme.palette.blue};
    outline-offset: 3px;
  }

  /* ---------- Mar ---------- */
  .sea {
    position: absolute;
    inset: auto 0 0 0;
    height: var(--sea-h);
    z-index: 1;
    pointer-events: none;
  }

  .wave-slot {
    position: absolute;
    bottom: 10px;
    opacity: 0;
  }
  &.live .wave-slot {
    animation: ${rise} 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s forwards;
  }

  .wave-slot img {
    display: block;
    width: 100%;
    height: auto;
    transform-origin: 50% 100%;
    animation: ${swell} var(--period) ease-in-out var(--delay) infinite;
    will-change: transform;
  }

  /* Crista curvando para a direita, ancorada no canto esquerdo */
  .wave-slot.left {
    --wl: min(44vw, 640px);
    left: -3vw;
    width: var(--wl);
    /* O desenho desta imagem acaba a ~89% da altura (o resto é transparente);
       o da direita vai até ~99%. Desce 10% da altura (= 7,3% da largura,
       proporção 936/1280) para a base ficar escondida no mar igual à direita */
    bottom: calc(10px - var(--wl) * 0.073);
  }
  .wave-slot.left img {
    --drift: 10px;
    --tilt: -0.9deg;
    --period: 9s;
    --delay: 0s;
  }

  /* Crista curvando para a esquerda, ancorada no canto direito */
  .wave-slot.right {
    right: -3vw;
    width: min(48vw, 700px);
  }
  &.live .wave-slot.right {
    animation-delay: 0.45s;
  }
  .wave-slot.right img {
    --drift: -12px;
    --tilt: 0.9deg;
    --period: 11s;
    --delay: -3.5s;
  }

  .ripples {
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    height: clamp(60px, 11vh, 125px);
  }

  /* Cor de cada camada das linhas de água (formato/animação: ../Ripples) */
  .ripples > :nth-child(1) {
    background-color: rgba(${({ theme }) => theme.rgb.blue}, 0.1);
  }
  .ripples > :nth-child(2) {
    background-color: rgba(${({ theme }) => theme.rgb.mist}, 0.55);
  }
  .ripples > :nth-child(3) {
    background-color: rgba(${({ theme }) => theme.rgb.shadow}, 0.07);
  }
  /* última camada = cor do papel → o hero "derrete" na próxima seção */
  .ripples > :nth-child(4) {
    background-color: ${({ theme }) => theme.palette.paper};
  }

  /* ---------- Responsivo ---------- */
  @media (max-width: 720px) {
    --sea-h: clamp(140px, 26vh, 220px);

    /*
     * Fuji no celular: maior e logo abaixo do kanji.
     * Pela base (sea-h) ele caía atrás dos botões. O conteúdo é centralizado,
     * então o logo fica sempre perto de 51% da altura → ancorar pelo TOPO
     * em relação ao meio acompanha o logo em qualquer altura de tela.
     */
    .fuji {
      --fw: 118vw; /* maior que a tela: as laterais (névoa) ficam cortadas */
      top: calc(
        51.5% - 70px - var(--fw) * 0.121
      ); /* pico atrás da base do kanji */
    }

    .wave-slot.left {
      --wl: 64vw;
      left: -14vw;
    }
    .wave-slot.right {
      width: 68vw;
      right: -16vw;
    }
    .eyebrow {
      font-size: 0.75rem;
      letter-spacing: 0.12em;
    } /* ≥ 12px: legível */
    .tagline {
      letter-spacing: 0.18em;
    }
    .logotype {
      letter-spacing: 0.3em;
      margin-right: -0.3em;
    }
    .btn {
      min-width: 0;
      flex: 1 1 150px;
      padding: 1em 1.2em;
      font-size: 0.8rem;
      letter-spacing: 0.12em;
      white-space: nowrap;
    }
  }

  /* Celular estreito: lado a lado o texto vazava do botão → um por linha */
  @media (max-width: 420px) {
    .btn {
      flex-basis: 100%;
    }
  }

  /* ---------- Acessibilidade: sem movimento contínuo ---------- */
  @media (prefers-reduced-motion: reduce) {
    .wave-slot img,
    .kanji .sheen::before {
      animation: none;
    }
    &.live .content > *,
    &.live .wave-slot {
      animation-duration: 0.01ms;
      animation-delay: 0s;
    }
  }
`;
