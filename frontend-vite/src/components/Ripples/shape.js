/*
 * Linhas de água (Hero e rodapé): formato da onda.
 *
 * Uma onda = 176 unidades × RIPPLE_STRETCH de comprimento e 18 de altura,
 * desenhada num quadro de 28 unidades de altura (viewBox "0 24 W 28").
 * RIPPLE_STRETCH = quantas vezes a onda é mais longa que o desenho base:
 * 1 = curtas; acima de ~1.5 começam a achatar; ~3 já parece uma rampa reta.
 * Para ondas MAIORES sem achatar, aumente a ALTURA da faixa (.ripples) no
 * CSS de quem usa: o ladrilho acompanha a altura e cresce por igual.
 */
export const RIPPLE_STRETCH = 1.3;
export const RIPPLE_WAVE = 176 * RIPPLE_STRETCH; // comprimento de 1 onda (unidades)
export const RIPPLE_BOX_H = 28; // altura do quadro (unidades)

/*
 * Ladrilho de UMA onda, em preto (só a forma importa: vira máscara).
 * dy = quanto a camada desce (0, 3, 5, 7), como as 4 camadas de antes.
 * Começa e termina em y = 44 com a curva na horizontal → os ladrilhos
 * repetidos lado a lado se encaixam sem emenda.
 */
export function rippleTile(dy = 0) {
  const k = RIPPLE_STRETCH;
  const [c1, c2, half] = [30 * k, 58 * k, 88 * k]; // pontos de controle da curva
  const y = 44 + dy;
  const d = `M0 ${y}c${c1} 0 ${c2}-18 ${half}-18s${c2} 18 ${half} 18V60H0z`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 24 ${RIPPLE_WAVE} ${RIPPLE_BOX_H}' preserveAspectRatio='none'><path d='${d}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
