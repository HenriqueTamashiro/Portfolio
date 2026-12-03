import emblem from "../../assets/imgs/kintsugi/emblem.webp";
import { StyledFooter } from "./styled";

/*
 * Rodapé (print do Sobre no Figma):
 *   faixa de aquarela → fio de ouro com o emblema no meio → barra azul
 */
export default function Footer() {
  return (
    <StyledFooter>
      <div className="wash" aria-hidden="true" />

      <div className="seam" aria-hidden="true">
        <img src={emblem} alt="" draggable="false" />
      </div>

      <div className="bar">
        <p className="text-container">
          © 2026 Tamashiro Dev. Todos os direitos reservados.
        </p>
        <div className="icon-container">
          <a
            href="https://www.linkedin.com/in/henrique-tamashiro/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin" />
          </a>
          <a
            href="https://github.com/HenriqueTamashiro"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="bi bi-github" />
          </a>
        </div>
      </div>
    </StyledFooter>
  );
}
