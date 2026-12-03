import { useEffect, useId, useRef, useState } from "react";
import WaveLink from "../WaveTransition/WaveLink";
import { useWaveTransition } from "../WaveTransition/context";
import { HeroStyle } from "./styled";
import ornament from "../../assets/imgs/kintsugi/ornament.webp";
import { useTheme } from "styled-components";

/*
 * srcset = "arquivo largura-real w"; sizes = largura exibida (CSS).
 * O navegador multiplica sizes pela densidade da tela e baixa a menor
 * versão que basta: celular → as versões pequenas, desktop → as grandes.
 * Os sizes espelham as larguras de ./styled.jsx (.kanji, .wave-slot, .fuji).
 */
const KANJI_SIZES = "(max-width: 720px) 200px, 260px";

/* Imagens que precisam estar prontas antes de a onda revelar a Home */
const CRITICAL = ["hero-kanji", "hero-wave-left", "hero-wave-right"];

export default function Hero({ progress }) {
  // Ilustrações do modo atual (claro: índigo; escuro: turquesa) — ver themes/kintsugi.jsx
  const { images } = useTheme();
  const {
    kanji,
    kanjiSm,
    fuji,
    fujiSm,
    fujiLg,
    waveGreat: waveLeft, // renomeia: aqui ela é a onda da esquerda
    waveGreatSm: waveLeftSm,
    waveRight,
    waveRightSm,
  } = images;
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
        <img
          className="fuji"
          src={fuji}
          srcSet={`${fujiSm} 480w, ${fuji} 960w, ${fujiLg} 1400w`}
          sizes="(max-width: 720px) 118vw, min(84vw, 1080px)" /* = larguras de ./styled.jsx */
          width="1400"
          height="599"
          alt=""
          draggable="false"
        />
      </div>

      <div className="content">
        <p className="eyebrow">
          Henrique Tamashiro · Forward Deployed Engineer
        </p>

        <div className="kanji">
          <img
            src={kanji}
            srcSet={`${kanjiSm} 400w, ${kanji} 520w`}
            sizes={KANJI_SIZES}
            fetchPriority="high" /* LCP: baixa antes das outras imagens */
            alt="玉城 — Tamashiro"
            width="790"
            height="1003"
            draggable="false"
            {...track("hero-kanji")}
          />
        </div>

        <h1 className="logotype">Tamashiro Dev</h1>

        <img
          className="ornament"
          src={ornament}
          width="600"
          height="55"
          alt=""
          aria-hidden="true"
        />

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
            srcSet={`${waveLeftSm} 720w, ${waveLeft} 1280w`}
            sizes="(max-width: 720px) 64vw, min(44vw, 640px)"
            width="1280"
            height="936"
            alt=""
            draggable="false"
            {...track("hero-wave-left")}
          />
        </div>
        <div className="wave-slot right">
          <img
            src={waveRight}
            srcSet={`${waveRightSm} 760w, ${waveRight} 1331w`}
            sizes="(max-width: 720px) 68vw, min(48vw, 700px)"
            width="1331"
            height="836"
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
