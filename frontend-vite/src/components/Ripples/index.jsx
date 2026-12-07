import { RippleStyle, RIPPLE_LAYERS } from "./styled";

/*
 * 4 camadas de onda, da mais ao fundo para a da frente.
 * Quem usa define posição/altura (className, padrão "ripples") e a cor de
 * cada camada:  .ripples > :nth-child(n) { background-color: ... }
 */
export default function Ripples({ className = "ripples" }) {
  return (
    <RippleStyle className={className} aria-hidden="true">
      {Array.from({ length: RIPPLE_LAYERS }, (_, i) => (
        <span key={i} />
      ))}
    </RippleStyle>
  );
}
