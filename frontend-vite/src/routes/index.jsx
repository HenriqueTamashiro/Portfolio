import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AppLayout from "../layout/Loading/index";
import { useWaveTransition } from "../components/WaveTransition/context";

/*
 * Code splitting: a Home (porta de entrada) vem no JS principal; as outras
 * páginas viram arquivos separados, baixados só quando necessários.
 *
 * lazy(() => import(...)) devolve um componente que, no 1º render, busca o
 * arquivo da página e "suspende" até ele chegar (o <Suspense> abaixo segura
 * esse momento; a onda da transição já está cobrindo a tela).
 */
const loadAbout = () => import("../pages/About");
const loadProjects = () => import("../pages/Projects");
const loadContact = () => import("../pages/Contact");

const About = lazy(loadAbout);
const Projects = lazy(loadProjects);
const Contact = lazy(loadContact);

// key por rota: sem ela o React reaproveita o MESMO AppLayout entre páginas
// (mesmo tipo, mesma posição) e o estado de loading "vaza" de uma para outra.
export default function AppRoutes() {
  const { phase } = useWaveTransition();

  // Pré-carrega as páginas quando o site fica ocioso depois do splash:
  // a 1ª navegação não espera download (import() repetido usa o cache).
  useEffect(() => {
    if (phase !== "idle") return undefined;
    const prefetch = () => {
      loadAbout();
      loadProjects();
      loadContact();
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 1500);
    return () => clearTimeout(id);
  }, [phase]);

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout key="home">{(progress) => <Home progress={progress} />}</AppLayout>
          }
        />
        <Route
          path="/about"
          element={
            <AppLayout key="about">{(progress) => <About progress={progress} />}</AppLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <AppLayout key="projects">
              {(progress) => <Projects progress={progress} />}
            </AppLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <AppLayout key="contact">{(progress) => <Contact progress={progress} />}</AppLayout>
          }
        />
      </Routes>
    </Suspense>
  );
}
