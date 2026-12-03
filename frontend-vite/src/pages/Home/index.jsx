import { useState, useRef, useEffect, lazy, Suspense } from "react";
import Hero from "../../components/Hero";
// Modal (com react-player) só é baixado no 1º clique em "Veja mais"
const FocusWindow = lazy(() => import("../../components/FocusWindow"));
import Cards from "../../components/Cards";
import Footer from "../../components/Footer";
import LoaderWrapper from "../../components/LoaderWrapper/index";
import Timeline from "../../components/Timeline/index";
import TechGrid from "../../components/TechGrid/index";
import SectionTitle from "../../components/SectionTitle";
import WaveLink from "../../components/WaveTransition/WaveLink";
import { Container, Content, ProjectsSection } from "./styled";

export default function Home({ progress }) {
  const [focus, setFocus] = useState(false);
  // Fica true no 1º clique e não volta: o modal continua montado depois de
  // fechado (é ele que devolve o scroll do body ao fechar)
  const [modalUsed, setModalUsed] = useState(false);
  const openFocus = (value) => {
    if (value) setModalUsed(true);
    setFocus(value);
  };
  const [content, setContent] = useState(null);
  const [cardId, setCardid] = useState(null);
  const [visibility, setVisibility] = useState(false);
  const cardRef = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("showSection");
            entry.target.classList.remove("hiddenSection");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -1% 0px",
      },
    );
    const sections = document.querySelectorAll("section");
    sections.forEach((sec, index) => {
      sec.classList.add("baseSection");
      if (index !== 0) sec.classList.add("hiddenSection");
      observer.observe(sec);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    progress.start();
    return () => progress.reset();
  }, []);

  useEffect(() => {
    if (progress.status === "Success") {
      setVisibility(true);
    } else {
      setVisibility(false);
    }
    if (progress.status !== "Success") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [progress.status]);

  return (
    <LoaderWrapper progress={progress}>
      <Container className={visibility ? "show" : "hide"}>
        {modalUsed && (
          // Suspense: enquanto o código do modal chega, não mostra nada
          <Suspense fallback={null}>
            <FocusWindow
              onOff={focus}
              post={content}
              onClose={() => {
                setFocus(false);
                cardRef.current[cardId]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
            />
          </Suspense>
        )}

        {/* HERO */}
        <section className="hiddenSection">
          <Hero progress={progress} />
        </section>

        {/* STACK + TRAJETÓRIA */}
        <section className="hiddenSection">
          <TechGrid />
          <Timeline />
        </section>

        {/* PROJETOS */}
        <ProjectsSection className="hiddenSection">
          <SectionTitle numeral="参" kicker="Portfólio" title="Projetos recentes" />
          <Content>
            <Cards
              setContent={setContent}
              setFocus={openFocus}
              setCardid={setCardid}
              cardRef={cardRef}
              progress={progress}
            />
          </Content>
          <div className="more">
            <WaveLink to="/projects" className="more-link">
              Ver todos os projetos
            </WaveLink>
          </div>
        </ProjectsSection>

        {/* FOOTER */}
        <section className="hiddenSection">
          <Footer />
        </section>
      </Container>
    </LoaderWrapper>
  );
}
