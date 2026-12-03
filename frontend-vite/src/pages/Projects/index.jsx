import { useEffect, useMemo, useRef, useState } from "react";
import Footer from "../../components/Footer";
import LoaderWrapper from "../../components/LoaderWrapper";
import KintsugiBackdrop from "../../components/KintsugiBackdrop";
import SectionTitle from "../../components/SectionTitle";
import { Posts } from "../../Placeholder/data.jsx";
import ProjectTagIcon from "../../components/ProjectTagIcon";
import LazyVideo from "../../components/LazyVideo";
import { Content, Holder } from "./styled";
import Icon from "../../components/Icon";
import { useTheme } from "styled-components";
import { themedMedia } from "../../assets/Media/Videos";

const isVideo = (src = "") => /\.(mp4|webm|ogg)$/i.test(src);
const formatDate = (date) => (date ? new Date(date).toLocaleDateString("pt-BR") : "");

// Mais recente primeiro (fora do componente: não recalcula a cada render)
const sortedPosts = [...Posts].sort(
  (a, b) => new Date(b.created_at) - new Date(a.created_at),
);

export default function Projects({ progress }) {
  const { mode } = useTheme(); // "light" | "dark" (placeholder escuro)
  const [isVisible, setIsVisible] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(
    sortedPosts[0]?.id ?? null,
  );
  const mainRef = useRef(null);

  const activeProject = useMemo(
    () => Posts.find((post) => post.id === activeProjectId) ?? sortedPosts[0],
    [activeProjectId],
  );

  // [] = só na montagem. Com [progress] rodava a cada render, porque
  // useLoading() devolve um objeto novo sempre → ciclo reset/start/done.
  useEffect(() => {
    progress.start();
    return () => progress.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    progress.register("projects-initial-render");
    progress.done("projects-initial-render");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setIsVisible(progress.status === "Success");
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [progress.status]);

  function selectProject(id) {
    setActiveProjectId(id);
    // No celular a lista fica acima do projeto: leva o leitor até ele
    if (window.matchMedia("(max-width: 900px)").matches) {
      mainRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (!activeProject) return null;

  return (
    <LoaderWrapper progress={progress}>
      <Content className={isVisible ? "show" : "hide"}>
        <KintsugiBackdrop fade />

        <div className="page-body">
          <SectionTitle numeral="参" kicker="Portfólio" title="Projetos">
            Escolha um projeto na lista para ver os detalhes, a arquitetura e as
            decisões técnicas.
          </SectionTitle>

          <Holder>
            <article className="mainProject" ref={mainRef}>
              {/* key: troca de projeto recria a mídia (vídeo recomeça + fade) */}
              <div className="mediaContainer" key={activeProject.id}>
                {isVideo(activeProject.img) ? (
                  <LazyVideo
                    src={activeProject.img}
                    poster={activeProject.poster}
                  />
                ) : (
                  <img
                    src={themedMedia(activeProject.img, mode)}
                    alt={activeProject.title}
                  />
                )}
              </div>

              <div className="body">
                <header className="project-header">
                  <div>
                    <p className="date">{formatDate(activeProject.created_at)}</p>
                    <h2>{activeProject.title}</h2>
                  </div>

                  {/* repos (frontend + backend) ou o link único */}
                  {(activeProject.repos?.length || activeProject.link) && (
                    <div className="repo-links">
                      {(activeProject.repos ?? [
                        { label: "Ver no GitHub", url: activeProject.link },
                      ]).map((repo) => (
                        <a
                          key={repo.url}
                          className="github"
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Icon name="github" /> {repo.label}
                        </a>
                      ))}
                    </div>
                  )}
                </header>

                <div className="tagContainer">
                  {activeProject.tags?.map((tag) => (
                    <ProjectTagIcon key={tag} tag={tag} />
                  ))}
                </div>

                <div className="sections">
                  {activeProject.text?.map((section) => (
                    <section key={section.title} className="description">
                      <h3>{section.title}</h3>
                      <p>{section.content}</p>
                    </section>
                  ))}
                </div>
              </div>
            </article>

            <aside className="sideMenu">
              <h2 className="side-title">Todos os projetos</h2>
              <ol className="projectList">
                {sortedPosts.map((post, i) => (
                  <li key={post.id}>
                    <button
                      type="button"
                      className={`projectItem ${post.id === activeProject.id ? "active" : ""}`}
                      aria-current={post.id === activeProject.id ? "true" : undefined}
                      onClick={() => selectProject(post.id)}
                    >
                      <span className="num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="info">
                        <span className="item-title">{post.title}</span>
                        <span className="item-date">
                          {formatDate(post.created_at)}
                        </span>
                        <span className="item-preview">{post.textPreview}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          </Holder>
        </div>
      </Content>
      <Footer />
    </LoaderWrapper>
  );
}
