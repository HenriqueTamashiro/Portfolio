import { useEffect, useRef } from "react";

/*
 * Vídeo "preguiçoso": mostra a capa (poster) e não baixa nada até aparecer
 * na tela. Visível → play (o navegador começa a baixar). Fora da tela → pause.
 *
 * <LazyVideo src={apiVideo} poster={apiPoster} onClick={...} />
 *
 * `...rest` repassa qualquer outra prop (className, onClick, onCanPlay...)
 * para o <video>.
 */
export default function LazyVideo({ src, poster, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    // Quem pediu menos movimento vê só a capa (o controle fica no clique)
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // play() devolve uma Promise que rejeita se o navegador bloquear
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
      {...rest}
    />
  );
}
