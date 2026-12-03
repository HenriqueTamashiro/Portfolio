import { useEffect } from "react";
import SectionTitle from "../SectionTitle";
import { useTheme } from "styled-components";
import { Content } from "./styled";

const principles = [
  {
    title: "Design responsivo",
    text: "Design responsivo e mobile-first, com foco em usabilidade, adaptação progressiva de layout e componentes reutilizáveis em React.",
  },
  {
    title: "Padrões de arquitetura",
    text: "Aplicação de padrões arquiteturais consolidados como Client-Server, REST e MVC, com separação de responsabilidades e código escalável.",
  },
  {
    title: "Otimização",
    text: "Aplicações otimizadas com foco em performance, controle de carregamento, renderização eficiente e melhor experiência do usuário.",
  },
  {
    title: "Infraestrutura",
    text: "Infraestrutura com Nginx como servidor e reverse proxy, aplicações Node.js em ambiente Linux e deploy em cloud.",
  },
];

/*
 * Rachadura vertical: um caminho em zigue-zague esticado na altura da lista.
 * `preserveAspectRatio="none"` estica o desenho; `vector-effect` mantém a
 * espessura do traço igual mesmo esticado.
 */
const CRACK =
  "M10 0 L12 60 L8 130 L13 210 L9 290 L11 360 L6 440 L12 520 L10 600 L14 680 L8 760 L11 840 L9 920 L10 1000";

export default function Timeline() {
  const { waveSmall, waveSmallSm, waveCurl, waveCurlSm } = useTheme().images;
  // Revela cada etapa quando entra na tela, uma depois da outra
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.index) || 0;
          setTimeout(() => {
            entry.target.classList.add("showSection");
            entry.target.classList.remove("hiddenSection");
          }, index * 120);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );

    document.querySelectorAll(".principle").forEach((item, index) => {
      item.dataset.index = index;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Content>
      <img
        className="deco deco-left"
        src={waveSmall}
        srcSet={`${waveSmallSm} 420w, ${waveSmall} 680w`}
        sizes="clamp(180px, 22vw, 340px)"
        width="680"
        height="444"
        loading="lazy" /* abaixo da dobra: não disputa banda com o Hero */
        alt=""
        aria-hidden="true"
      />
      <img
        className="deco deco-right"
        src={waveCurl}
        srcSet={`${waveCurlSm} 420w, ${waveCurl} 640w`}
        sizes="clamp(180px, 20vw, 320px)"
        width="640"
        height="433"
        loading="lazy"
        alt=""
        aria-hidden="true"
      />

      <SectionTitle numeral="弐" kicker="Como eu trabalho" title="Princípios" />

      <div className="principles">
        <svg
          className="crack"
          viewBox="0 0 20 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="tl-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dcb363" stopOpacity="0" />
              <stop offset="0.08" stopColor="#c0913a" />
              <stop offset="0.5" stopColor="#dcb363" />
              <stop offset="0.92" stopColor="#8f6624" />
              <stop offset="1" stopColor="#8f6624" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={CRACK}
            stroke="url(#tl-gold)"
            strokeWidth="2.5"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={CRACK}
            stroke="#f3dc9e"
            strokeWidth="0.8"
            fill="none"
            vectorEffect="non-scaling-stroke"
            opacity="0.7"
          />
        </svg>

        <ol className="steps">
          {principles.map((item, i) => (
            <li
              key={item.title}
              className={`principle hiddenSection ${i % 2 ? "right" : "left"}`}
            >
              <span className="node" aria-hidden="true" />
              <article className="card">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Content>
  );
}
