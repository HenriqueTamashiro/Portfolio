import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { WaveTransitionContext } from "./context";
import { Overlay } from "./styled";
import emblem from "../../assets/imgs/kintsugi/emblem.webp";
import wave from "../../assets/imgs/kintsugi/wave-solo.webp";

/* Precisam bater com as durações das animações em ./styled.jsx */
const COVER_MS = 1100; // mar entra e cobre a tela
const REVEAL_MS = 1200; // mar segue viagem e revela a página nova
const MIN_HOLD_MS = 350; // tempo mínimo coberto (evita "piscar")
const MAX_HOLD_MS = 2600; // se a página nunca avisar que carregou, revela assim mesmo
const SPLASH_MIN_MS = 900; // splash inicial fica pelo menos isso (não "pisca")
const SPLASH_OUT_MS = 800; // fade de saída do splash

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/*
 * Máquina de estados:
 *
 *  Carga / recarga do site (splash com emblema):
 *    splash ──markReady──▶ splash-out ──(SPLASH_OUT_MS)──▶ idle
 *
 *  Troca de página (uma onda dimensionada para a tela):
 *    idle ──navigateTo──▶ covering ──(COVER_MS)──▶ covered ──markReady──▶ revealing ──(REVEAL_MS)──▶ idle
 *                                        │ troca a rota aqui     ▲ ou MAX_HOLD_MS
 */
export default function WaveTransitionProvider({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [phase, setPhaseState] = useState("splash");
  const phaseRef = useRef("splash"); // leitura síncrona dentro de timeouts
  const coveredAt = useRef(performance.now());
  const timers = useRef([]);
  const revealScheduled = useRef(false); // markReady pode chegar várias vezes

  const setPhase = useCallback((next) => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Decodifica a onda enquanto o splash está na tela: a 1ª transição não engasga.
  useEffect(() => {
    const img = new Image();
    img.src = wave;
    img.decode?.().catch(() => {});
  }, []);

  // Idempotente: só a PRIMEIRA chamada agenda a saída. Chamadas repetidas
  // (páginas que re-renderizam e voltam a "Success") não adiam mais nada.
  const reveal = useCallback(() => {
    const current = phaseRef.current;
    if (revealScheduled.current) return;
    if (current !== "covered" && current !== "splash") return;
    revealScheduled.current = true;

    const isSplash = current === "splash";
    const minHold = isSplash ? SPLASH_MIN_MS : MIN_HOLD_MS;
    const elapsed = performance.now() - coveredAt.current;

    later(
      () => {
        setPhase(isSplash ? "splash-out" : "revealing");
        later(() => setPhase("idle"), isSplash ? SPLASH_OUT_MS : REVEAL_MS);
      },
      Math.max(0, minHold - elapsed),
    );
  }, [later, setPhase]);

  // Rede de segurança: nenhuma página fica presa atrás do loading.
  useEffect(() => {
    if (phase !== "covered" && phase !== "splash") return undefined;
    const id = setTimeout(reveal, MAX_HOLD_MS);
    return () => clearTimeout(id);
  }, [phase, reveal]);

  const navigateTo = useCallback(
    (to) => {
      if (phaseRef.current !== "idle" && phaseRef.current !== "revealing") {
        return; // ignora cliques durante o splash ou com a tela coberta
      }

      if (to === pathname) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (prefersReducedMotion()) {
        navigate(to);
        return;
      }

      clearTimers();
      revealScheduled.current = false;
      setPhase("covering");
      later(() => {
        navigate(to);
        window.scrollTo(0, 0);
        coveredAt.current = performance.now();
        setPhase("covered");
      }, COVER_MS);
    },
    [pathname, navigate, clearTimers, later, setPhase],
  );

  const value = useMemo(
    () => ({ phase, navigateTo, markReady: reveal }),
    [phase, navigateTo, reveal],
  );

  const loading = phase === "splash" || phase === "covered";

  return (
    <WaveTransitionContext.Provider value={value}>
      {children}

      <Overlay data-phase={phase} aria-hidden={phase === "idle"}>
        {/* Entre páginas: véu de mármore + uma onda atravessando a tela */}
        <div className="veil" />
        <div className="wave">
          <img src={wave} alt="" draggable="false" />
        </div>

        {/* Carga / recarga do site: papel washi com o emblema */}
        <div className="splash">
          <div className="seal">
            <img src={emblem} alt="" draggable="false" />
            <span className="brand">Tamashiro Dev</span>
          </div>
        </div>

        <span className="sr-only" role="status">
          {loading ? "Carregando página" : ""}
        </span>
      </Overlay>
    </WaveTransitionContext.Provider>
  );
}
