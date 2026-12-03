import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";
import PageWrapper from "../components/LoaderWrapper";

import AppLayout from "../layout/Loading/index";

// key por rota: sem ela o React reaproveita o MESMO AppLayout entre páginas
// (mesmo tipo, mesma posição) e o estado de loading "vaza" de uma para outra.
export default function AppRoutes() {
  return (
    <Routes>
      {/*Rotas*/}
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
  );
}
