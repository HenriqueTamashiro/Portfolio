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

  /*
   * Seções que aparecem ao rolar. Quem já apareceu fica no ESTADO (revealed),
   * e a classe sai do JSX. Antes o observer fazia classList.add("showSection")
   * direto no DOM: ao trocar o tema, o styled-components gera classe nova para
   * <ProjectsSection>, o React reescreve o atributo class e o "showSection"
   * adicionado por fora se perdia → os projetos sumiam.
   */
  const [revealed, setRevealed] = useState(() => new Set());
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.reveal);
          // new Set(prev): estado novo (o React só re-renderiza se a referência mudar)
          setRevealed((prev) => new Set(prev).add(index));
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -1% 0px",
      },
    );
    sectionRefs.current.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Props de cada seção: ref (para o observer), índice e a classe certa
  const reveal = (index) => ({
    ref: (el) => {
      sectionRefs.current[index] = el;
    },
    "data-reveal": index,
    className: `baseSection ${revealed.has(index) ? "showSection" : "hiddenSection"}`,
  });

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
        <section {...reveal(0)}>
          <Hero progress={progress} />
        </section>

        {/* STACK + TRAJETÓRIA */}
        <section {...reveal(1)}>
          <TechGrid />
          <Timeline />
        </section>

        {/* PROJETOS */}
        <ProjectsSection {...reveal(2)}>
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
        <section {...reveal(3)}>
          <Footer />
        </section>
      </Container>
    </LoaderWrapper>
  );
}
