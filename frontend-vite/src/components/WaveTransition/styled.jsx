import styled, { keyframes } from "styled-components";
import { seigaiha } from "../../styles/patterns";

/*
 * ENTRE PÁGINAS — véu de mármore + uma onda atravessando a tela
 *   (wave-solo.webp = "Grande Onda Japonesa em Azul e Dourado", 5600×1840 = largura máxima exibida (ampliada com IA a partir da 1930×634),
 *   proporção 3.044).
 *
 *   .wave : --w = max(285vw, 470vh), até 5600px. Medido na imagem: a parte
 *           densa cobre a tela quando a onda tem 2.5× (21:9) a 3.4× (4:3)
 *           a largura da tela. left/top miram o ponto x 47%, y 62% da onda.
 *           O teto evita camada de GPU gigante (acima de ~6000px falhava).
 *   .veil : mármore kintsugi como rede de segurança — só aparece no fim da
 *           entrada (onde o teto deixa sobrar borda, ex.: ultrawide) e some
 *           logo no início da saída.
 *   ⚠️ Trocou a imagem? Atualize 3.044 (largura ÷ altura) e os pontos acima.
 *
 *   A crista quebra para a DIREITA → a onda viaja da esquerda para a direita.
 *   covering : entra pela esquerda (o véu chega junto).   covered: parada, balançando.
 *   revealing: segue para a direita e o véu se desfaz, revelando a página nova.
 *
 * CARGA / RECARGA — .splash: papel washi, seigaiha dourado e emblema; some com fade.
 */
const waveIn = keyframes`
  from { transform: translate3d(calc(-50vw - 53%), 0, 0); }
  to   { transform: translate3d(0, 0, 0); }
`;

const waveOut = keyframes`
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(calc(50vw + 47%), 0, 0); }
`;

/* Véu: opaco antes da troca de rota (fim do covering) e some no fim do reveal */
const veilIn = keyframes`
  0%, 75% { opacity: 0; }
  100%    { opacity: 1; }
`;

const veilOut = keyframes`
  0%   { opacity: 1; }
  20%, 100% { opacity: 0; }
`;

/* Balanço de mar: sobe, inclina para a frente (direita) e "respira" */
const swell = keyframes`
  0%   { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
  50%  { transform: translate3d(0.8%, -1.6%, 0) rotate(1deg) scale(1.015); }
  100% { transform: translate3d(-0.4%, -0.6%, 0) rotate(-0.5deg) scale(1.006); }
`;

const splashOut = keyframes`
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(1.04); }
`;

const breathe = keyframes`
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 rgba(192, 145, 58, 0)); }
  50%      { transform: scale(1.05); filter: drop-shadow(0 0 18px rgba(192, 145, 58, 0.45)); }
`;

const shimmer = keyframes`
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
`;

const drift = keyframes`
  from { background-position: 0 0; }
  to   { background-position: -160px 0; }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9000;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;

  &:not([data-phase="idle"]) {
    visibility: visible;
    pointer-events: auto; /* bloqueia cliques durante o loading */
  }
  &[data-phase="splash-out"] {
    pointer-events: none; /* a página já pode ser usada enquanto o splash some */
  }

  /* ---------- Véu de mármore (entre páginas) ---------- */
  .veil {
    position: absolute;
    inset: 0;
    opacity: 0;
    background: url(${({ theme }) => theme.images.marble}) center / cover no-repeat
      ${({ theme }) => theme.palette.paper};
    will-change: opacity;
  }

  &[data-phase="covering"] .veil {
    animation: ${veilIn} 1100ms ease forwards;
  }
  &[data-phase="covered"] .veil {
    opacity: 1;
  }
  &[data-phase="revealing"] .veil {
    animation: ${veilOut} 1200ms ease forwards;
  }

  /* ---------- Onda (entre páginas) ---------- */
  .wave {
    --w: min(max(285vw, 470vh), 5600px);

    position: absolute;
    left: calc(50vw - var(--w) * 0.47);
    top: calc(50vh - var(--w) / 3.044 * 0.62);
    width: var(--w);
    transform: translate3d(calc(-50vw - 50%), 0, 0);
    will-change: transform;
  }

  /* Véu e onda só participam das fases de troca de página */
  &[data-phase="splash"] .wave,
  &[data-phase="splash-out"] .wave,
  &[data-phase="splash"] .veil,
  &[data-phase="splash-out"] .veil {
    visibility: hidden;
  }

  &[data-phase="covering"] .wave {
    animation: ${waveIn} 1100ms cubic-bezier(0.6, 0.05, 0.3, 1) forwards;
  }
  &[data-phase="covered"] .wave {
    transform: translate3d(0, 0, 0);
  }
  &[data-phase="revealing"] .wave {
    animation: ${waveOut} 1200ms cubic-bezier(0.55, 0, 0.35, 1) forwards;
  }

  .wave img {
    display: block;
    width: 100%;
    height: auto;
    transform-origin: 50% 100%;
    animation: ${swell} 2.6s ease-in-out infinite alternate;
    user-select: none;
  }

  /* ---------- Splash (carga / recarga) ---------- */
  .splash {
    position: absolute;
    inset: 0;
    display: none;
    place-items: center;
    background: ${({ theme }) => theme.palette.paper};
  }

  &[data-phase="splash"] .splash,
  &[data-phase="splash-out"] .splash {
    display: grid;
  }

  &[data-phase="splash-out"] .splash {
    animation: ${splashOut} 400ms ease forwards; /* = SPLASH_OUT_MS em ./index.jsx */
  }

  /* Seigaiha dourado, mais forte no centro e sumindo nas bordas */
  .splash::before {
    content: "";
    position: absolute;
    inset: 0;
    ${({ theme }) =>
      seigaiha(theme.palette.paper, `${theme.palette.gold}26`, 80)}
    -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 75%);
    mask-image: radial-gradient(
      ellipse 70% 70% at 50% 50%,
      #000 30%,
      transparent 75%
    );
    animation: ${drift} 9s linear infinite;
  }

  .seal {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.1rem;
  }

  .seal img {
    width: clamp(72px, 9vw, 104px);
    height: auto;
    animation: ${breathe} 2.4s ease-in-out infinite;
  }

  .seal .brand {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(0.8rem, 1.3vw, 1rem);
    letter-spacing: 0.5em;
    margin-right: -0.5em; /* compensa o espaçamento após a última letra */
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  /* Fio de ouro "carregando" abaixo do nome */
  .seal::after {
    content: "";
    width: 140px;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.palette.goldLight},
      ${({ theme }) => theme.palette.gold},
      transparent
    );
    background-size: 200% 100%;
    animation: ${shimmer} 1.6s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .veil,
    .wave,
    .wave img,
    .seal img,
    .seal::after,
    .splash::before {
      animation: none !important;
    }
  }
`;
