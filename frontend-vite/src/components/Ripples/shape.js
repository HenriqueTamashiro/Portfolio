import { keyframes } from "styled-components";

/*
 * Linhas de água (Hero e rodapé).
 *
 * Uma onda = 176 unidades × RIPPLE_STRETCH de comprimento e 18 de altura.
 * RIPPLE_STRETCH = quantas vezes a onda é mais longa que o desenho base:
 * 1 = curtas; acima de ~1.5 começam a achatar; ~3 já parece uma rampa reta.
 * Para ondas MAIORES sem achatar, aumente a ALTURA da faixa (.ripples) no
 * CSS de quem usa: o SVG usa "slice" e cresce por igual em x e y.
 */
export const RIPPLE_STRETCH = 1.3;
const WAVE = 176 * RIPPLE_STRETCH;

/* Largura do viewBox: larga o bastante para nunca faltar desenho nas laterais */
export const RIPPLE_VIEW_W = 1000;

/*
 * Caminho SVG: a mesma onda repetida (sobe na 1ª metade, desce na 2ª) até
 * cobrir o viewBox, com folga para o deslize da animação; depois desce,
 * volta e fecha por baixo (v44 h-total z).
 */
export function ripplePath(k = RIPPLE_STRETCH) {
  const wave = 176 * k;
  const [c1, c2, half] = [30 * k, 58 * k, 88 * k]; // pontos de controle da curva
  const start = -2 * wave;
  const count = Math.ceil((RIPPLE_VIEW_W - start) / wave) + 2;
  const first = `M${start} 44c${c1} 0 ${c2}-18 ${half}-18s${c2} 18 ${half} 18`;
  const rest = ` ${c2}-18 ${half}-18 ${c2} 18 ${half} 18`.repeat(count - 1);
  return `${first}${rest}v44h-${count * wave}z`;
}

/* Cada camada desliza exatamente 1 onda por ciclo (paralaxe) → o recomeço
   do ciclo cai no mesmo desenho e não dá "pulo" */
export const rippleCurrent = keyframes`
  0%   { transform: translate3d(${-WAVE / 2}px, 0, 0); }
  100% { transform: translate3d(${WAVE / 2}px, 0, 0); }
`;
