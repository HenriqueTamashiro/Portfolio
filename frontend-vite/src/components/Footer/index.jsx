import emblem from "../../assets/imgs/kintsugi/emblem.webp";
import { useTheme } from "styled-components";
import { StyledFooter } from "./styled";
import Icon from "../Icon";
import Ripples from "../Ripples";

/*
 * Rodapé com o mesmo mar da base do Hero:
 *   ondas grandes nas laterais + linhas de água em camadas (paralaxe)
 *   → a última camada tem a cor da barra azul, então o mar "vira" o rodapé
 *   → emblema sobre a junção → barra com direitos e redes
 */
export default function Footer() {
  // Mesmas ondas do Hero, na versão do modo atual (ver themes/kintsugi.jsx)
  const { waveGreat: waveLeft, waveGreatSm: waveLeftSm, waveRight, waveRightSm } =
    useTheme().images;

  return (
    <StyledFooter>
      <div className="sea" aria-hidden="true">
        <img
          className="wave left"
          src={waveLeft}
          srcSet={`${waveLeftSm} 720w, ${waveLeft} 1280w`}
          sizes="280px"
          width="1280"
          height="936"
          alt=""
          draggable="false"
          loading="lazy"
        />
        <img
          className="wave right"
          src={waveRight}
          srcSet={`${waveRightSm} 760w, ${waveRight} 1331w`}
          sizes="350px"
          width="1331"
          height="836"
          alt=""
          draggable="false"
          loading="lazy"
        />

        <Ripples />
      </div>

      <div className="bar">
        <img className="emblem" src={emblem} alt="" aria-hidden="true" />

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
            <Icon name="linkedin" />
          </a>
          <a
            href="https://github.com/HenriqueTamashiro"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" />
          </a>
        </div>
      </div>
    </StyledFooter>
  );
}
