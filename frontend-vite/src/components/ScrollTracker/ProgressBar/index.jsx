import { useEffect, useRef } from "react";
import { StyledBar } from "./styled";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";

/*
 * Antes: setState a cada evento de scroll (re-render do React) + troca de
 * stroke-dashoffset (repintura do SVG) em TODO quadro da rolagem.
 * Agora: no máximo 1 atualização por quadro (requestAnimationFrame), direto no
 * DOM, e só com transform: scaleX → a GPU estica a camada, sem repintar.
 */
export default function ProgressBar() {
  const fillRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    let frame = 0;
    const update = () => {
      frame = 0;
      const maxScroll =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    // Vários eventos de scroll no mesmo quadro → uma única atualização
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return createPortal(
    <StyledBar aria-hidden="true">
      <div className="progress-bar">
        <svg
          className="progress-svg"
          viewBox="0 0 900 10"
          preserveAspectRatio="none"
        >
          <path className="bgBar" d="M0 5 L900 5" />
        </svg>
        <svg
          ref={fillRef}
          className="progress-svg fill"
          viewBox="0 0 900 10"
          preserveAspectRatio="none"
        >
          <path className="bar" d="M0 5 L900 5" />
        </svg>
      </div>
    </StyledBar>,
    document.body
  );
}
