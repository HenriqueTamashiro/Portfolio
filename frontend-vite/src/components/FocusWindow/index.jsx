import { useEffect, useState, useRef } from "react";
import ReactPlayer from "react-player";
import { Focus, FocusArticle } from "./styled";
import ProjectTagIcon from "../ProjectTagIcon";
import Icon from "../Icon";
import { useTheme } from "styled-components";
import { themedMedia } from "../../assets/Media/Videos";

export default function FocusWindow({ onOff, post, onClose }) {
  const { mode } = useTheme(); // "light" | "dark" (placeholder escuro)
  const [load, setLoad] = useState(false);
  const windowRef = useRef(null);

  useEffect(() => {
    if (onOff) {
      document.body.style.overflow = "hidden";
      const timing = setTimeout(() => {
        setLoad(true);
        windowRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);
      return () => clearTimeout(timing);
    } else {
      document.body.style.overflow = "auto";
      setLoad(false);
    }
  }, [onOff]);

  // Esc fecha o modal
  useEffect(() => {
    if (!onOff) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOff, onClose]);

  if (!onOff) return null;

  return (
    <Focus ref={windowRef}>
      {/* Clique no fundo fecha; clique dentro do artigo não (stopPropagation) */}
      <div className="overlay" onClick={onClose}>
        <div className={load ? "article-active" : "article"}>
          <FocusArticle
            role="dialog"
            aria-modal="true"
            aria-label={post.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close"
              onClick={onClose}
              aria-label="Fechar"
            >
              <Icon name="x-lg" />
            </button>

            <div className="media">
              {/\.(mp4|webm|ogg)$/i.test(post.img) ? (
                <ReactPlayer
                  light={post.poster ?? false}
                  autoPlay={false}
                  controls
                  width="100%"
                  height="100%"
                  src={post.img}
                />
              ) : (
                <img src={themedMedia(post.img, mode)} alt={post.title} />
              )}
            </div>

            <div className="body">
              <p className="date">
                {post.created_at?.toLocaleDateString("pt-BR")}
              </p>
              <h2>{post.title}</h2>

              <div className="tagContainer">
                {post.tags.map((tag) => (
                  <ProjectTagIcon key={tag} tag={tag} />
                ))}
              </div>

              <div className="sections">
                {post.text.map((nest) => (
                  <section key={nest.title} className="description">
                    <h3>{nest.title}</h3>
                    <p>{nest.content}</p>
                  </section>
                ))}
              </div>
            </div>
          </FocusArticle>
        </div>
      </div>
    </Focus>
  );
}
