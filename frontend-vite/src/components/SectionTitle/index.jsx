import ornament from "../../assets/imgs/kintsugi/ornament.webp";
import { TitleStyle } from "./styled";

/*
 * Cabeçalho padrão das seções da Home:
 *   numeral japonês formal (壱, 弐, 参…) → kicker em caixa alta → título → ornamento
 *
 * <SectionTitle numeral="壱" kicker="Stack" title="Tecnologias">
 *   texto de apoio opcional
 * </SectionTitle>
 */
export default function SectionTitle({ numeral, kicker, title, children }) {
  return (
    <TitleStyle>
      {numeral && (
        <span className="numeral" aria-hidden="true">
          {numeral}
        </span>
      )}
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>{title}</h2>
      <img className="ornament" src={ornament} width="600" height="55" alt="" aria-hidden="true" />
      {children && <p className="subtitle">{children}</p>}
    </TitleStyle>
  );
}
