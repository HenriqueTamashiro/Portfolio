import { StyledCards, Articles } from "./styled";
import { Posts } from "../../Placeholder/data.jsx";
import { useEffect } from "react";
import ProjectTagIcon from "../ProjectTagIcon";
import LazyVideo from "../LazyVideo";
import Icon from "../Icon";
import { useTheme } from "styled-components";
import { themedMedia } from "../../assets/Media/Videos";

const isVideo = (src = "") => /\.(mp4|webm|ogg)$/i.test(src);

export default function Cards({
  setContent,
  setFocus,
  setCardid,
  cardRef,
  progress,
}) {
  const { mode } = useTheme(); // "light" | "dark" (placeholder escuro)
  const PREVIEW_MAX = 140;

  function abbreviate(text, max = PREVIEW_MAX) {
    if (!text) return "";
    const cleanText = text.replace(/\s+/g, " ").trim();
    if (cleanText.length <= max) return cleanText;
    const sliced = cleanText.slice(0, max).replace(/\s+\S*$/, "");
    return `${sliced}...`;
  }

  const sortedPosts = [...Posts].sort((a, b) => {
    return new Date(b.created_at) - new Date(a.created_at);
  });

  const slicedPosts = sortedPosts.slice(0, 3);

  function handleClick(id) {
    const posts = Posts.find((post) => post.id === id);
    setContent(posts);
    setFocus(true);
    setCardid(id);
  }

  useEffect(() => {
    progress.start();
    return () => {
      progress.reset();
    };
  }, []);

  useEffect(() => {
    slicedPosts.forEach((post) => {
      progress.register(`media-${post.id}`);
      // Vídeo só baixa quando aparece na tela (LazyVideo): não segura o loading
      if (isVideo(post.img)) progress.done(`media-${post.id}`);
    });
  }, []);

  return (
    <StyledCards>
      {slicedPosts.map((post) => (
        <Articles
          key={post.id}
          ref={(domElement) => (cardRef.current[post.id] = domElement)}
        >
          <div className="cards">
            <div className="article-tittle">
              <h1>{post.title}</h1>
            </div>

            <div className="tagContainer">
              {post.tags.map((tag, i) => (
                <ProjectTagIcon key={i} tag={tag} />
              ))}
            </div>
            <div className="mediaContainer">
              {isVideo(post.img) ? (
                <LazyVideo
                  className="videoContainer"
                  src={post.img}
                  poster={post.poster}
                  onClick={() => handleClick(post.id)}
                />
              ) : (
                <img
                  className="imageContainer"
                  src={themedMedia(post.img, mode)}
                  alt={post.title}
                  onClick={() => handleClick(post.id)}
                  onLoad={() => progress.done(`media-${post.id}`)}
                  onError={() => progress.done(`media-${post.id}`)}
                />
              )}
            </div>
            <div className="postedContainer">
              <div className="posted">
                {post.created_at?.toLocaleDateString("pt-BR")}
              </div>
            </div>

            <div className="article-content">
              <p>{abbreviate(post.textPreview)}</p>
            </div>

            <div className="buttonContainer">
              {post.link ? (
                <a
                  href={post.link}
                  className="tab"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="github" />
                  <span className="label">Github</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="tab tab-disabled"
                  disabled
                  aria-label="Link do Github indisponível"
                >
                  <Icon name="github" />
                  <span className="label">Github</span>
                </button>
              )}
              <button
                onClick={() => handleClick(post.id)}
                className="buttn outline"
              >
                Veja mais
              </button>
            </div>
          </div>
        </Articles>
      ))}
    </StyledCards>
  );
}
