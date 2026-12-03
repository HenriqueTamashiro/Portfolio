import { useId } from "react";
import { RIPPLE_VIEW_W, ripplePath } from "./shape";

const PATH = ripplePath(); // calculado 1x (não muda entre renders)

/*
 * 4 camadas da mesma onda, deslocadas para baixo (y) — quem usa define a cor
 * de cada camada (.parallax > use:nth-child(n)), a altura e a animação.
 *
 * preserveAspectRatio "slice": escala IGUAL em x e y (como object-fit: cover).
 * Antes era "none", que esticava só na horizontal: em telas largas cada onda
 * ficava ~2000px × 50px e virava uma rampa reta.
 */
export default function Ripples({ className = "ripples" }) {
  const id = `ripple-${useId().replace(/:/g, "")}`; // ids de SVG não aceitam ":"
  return (
    <svg
      className={className}
      viewBox={`0 24 ${RIPPLE_VIEW_W} 28`}
      preserveAspectRatio="xMidYMin slice"
      shapeRendering="auto"
    >
      <defs>
        <path id={id} d={PATH} />
      </defs>
      <g className="parallax">
        <use href={`#${id}`} x="48" y="0" />
        <use href={`#${id}`} x="48" y="3" />
        <use href={`#${id}`} x="48" y="5" />
        <use href={`#${id}`} x="48" y="7" />
      </g>
    </svg>
  );
}
