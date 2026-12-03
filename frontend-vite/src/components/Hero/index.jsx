import { useEffect, useId, useRef, useState } from "react";
import WaveLink from "../WaveTransition/WaveLink";
import { useWaveTransition } from "../WaveTransition/context";
import { HeroStyle } from "./styled";
import kanji from "../../assets/imgs/kintsugi/kanji-tamashiro.webp";
import fuji from "../../assets/imgs/kintsugi/fuji.webp";
import ornament from "../../assets/imgs/kintsugi/ornament.webp";
import waveLeft from "../../assets/imgs/kintsugi/wave-great.webp";
import waveRight from "../../assets/imgs/kintsugi/wave-right.webp";

/* Imagens que precisam estar prontas antes de a onda revelar a Home */
const CRITICAL = ["hero-kanji", "hero-wave-left", "hero-wave-right"];

export default function Hero({ progress }) {
  const waveId = useId().replace(/:/g, ""); // ids de SVG não aceitam ":"
  const imgs = useRef({});
  // Animações de entrada só começam quando o loading (splash ou mar) sai da frente
  const { phase } = useWaveTransition();
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (["splash-out", "revealing", "idle"].includes(phase)) setLive(true);
  }, [phase]);

  // Registra as imagens e, se já vierem do cache (complete === true),
  // marca como prontas na hora — o onLoad pode ter disparado antes do efeito.
  useEffect(() => {
    if (!progress) return;
    progress.register(...CRITICAL);
    // Próximo frame: roda depois do progress.start() da Home (efeito do pai
    // executa após o do filho e zeraria o status "Success").
    const frame = requestAnimationFrame(() => {
      CRITICAL.forEach((id) => {
        if (imgs.current[id]?.complete) progress.done(id);
      });
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const track = (id) => ({
    ref: (el) => {
      imgs.current[id] = el;
    },
    onLoad: () => progress?.done(id),
    onError: () => progress?.done(id),
  });

  return (
    <HeroStyle className={live ? "live" : undefined}>
      <div className="sky" aria-hidden="true">
        <img className="fuji" src={fuji} alt="" draggable="false" />
      </div>

      <div className="content">
        <p className="eyebrow">
          Henrique Tamashiro · Forward Deployed Engineer
        </p>

        <div className="kanji">
          <img
            src={kanji}
            alt="玉城 — Tamashiro"
            width="790"
            height="1003"
            draggable="false"
            {...track("hero-kanji")}
          />
        </div>

        <h1 className="logotype">Tamashiro Dev</h1>

        <img className="ornament" src={ornament} alt="" aria-hidden="true" />

        <p className="tagline">
          Desenvolvendo soluções digitais
          <br />
          com propósito e excelência
        </p>

        <div className="buttons">
          <WaveLink to="/projects" className="btn solid">
            Ver projetos
          </WaveLink>
          <WaveLink to="/contact" className="btn gold">
            Vamos conversar
          </WaveLink>
        </div>
      </div>

      <div className="sea" aria-hidden="true">
        <div className="wave-slot left">
          <img
            src={waveLeft}
            alt=""
            draggable="false"
            {...track("hero-wave-left")}
          />
        </div>
        <div className="wave-slot right">
          <img
            src={waveRight}
            alt=""
            draggable="false"
            {...track("hero-wave-right")}
          />
        </div>

        <svg
          className="ripples"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id={waveId}
              d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
            />
          </defs>
          <g className="parallax">
            <use href={`#${waveId}`} x="48" y="0" />
            <use href={`#${waveId}`} x="48" y="3" />
            <use href={`#${waveId}`} x="48" y="5" />
            <use href={`#${waveId}`} x="48" y="7" />
          </g>
        </svg>
      </div>
    </HeroStyle>
  );
}
