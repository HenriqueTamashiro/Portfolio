import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { WaveTransitionContext } from "./context";
import { Overlay } from "./styled";
import emblem from "../../assets/imgs/kintsugi/emblem.webp";
import { useTheme } from "styled-components";

/* Precisam bater com as durações das animações em ./styled.jsx */
const COVER_MS = 1100; // mar entra e cobre a tela
const REVEAL_MS = 1200; // mar segue viagem e revela a página nova
const MIN_HOLD_MS = 350; // tempo mínimo coberto (evita "piscar")
const MAX_HOLD_MS = 2600; // se a página nunca avisar que carregou, revela assim mesmo
const SPLASH_MIN_MS = 300; // splash fica pelo menos isso (não "pisca"); era 900, encurtado pelo LCP
const SPLASH_OUT_MS = 400; // fade de saída do splash (= animação splashOut em ./styled.jsx)
const QUIET_MS = 1500; // a onda (~1 MB) só começa a baixar após esse tempo sem rolagem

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
  const wave = useTheme().images.waveSolo; // onda da transição no modo atual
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

  /*
   * A onda (~1 MB, 5600px) só é usada na 1ª troca de página. Baixá-la junto com a
   * abertura disputava banda com o kanji do Hero (o LCP). Agora ela entra
   * no DOM só quando o site fica ocioso depois do splash, e é decodificada
   * nesse momento: a 1ª transição continua sem engasgo.
   */
  /*
   * E só quando a página está QUIETA: cada rolagem adia a carga por mais
   * QUIET_MS. No celular em 4G o download (~5s) + a decodificação (imagem de
   * ~41 MB descomprimida) caíam bem na 1ª rolagem logo abaixo do Hero → engasgo.
   * Clicar num link antes disso carrega na hora (ver navigateTo).
   */
  const [waveLoaded, setWaveLoaded] = useState(false);
  useEffect(() => {
    if (waveLoaded || phase !== "idle") return undefined;
    const load = () => {
      const img = new Image();
      img.src = wave;
      img.decode?.().catch(() => {});
      setWaveLoaded(true);
    };
    let timer;
    let idleId;
    const cancel = () => {
      clearTimeout(timer);
      if (idleId) window.cancelIdleCallback?.(idleId);
    };
    // Reinicia a contagem a cada rolagem; depois de QUIET_MS parado, espera o
    // navegador ficar ocioso (requestIdleCallback; o Safari não tem → direto)
    const schedule = () => {
      cancel();
      timer = setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idleId = window.requestIdleCallback(load, { timeout: 2000 });
        } else {
          load();
        }
      }, QUIET_MS);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancel();
      window.removeEventListener("scroll", schedule);
    };
  }, [phase, waveLoaded, wave]);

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
      setWaveLoaded(true); // clique antes do "ocioso": carrega a onda já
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
          {waveLoaded && (
            <img
              src={wave}
              width="5600"
              height="1840"
              alt=""
              draggable="false"
            />
          )}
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
