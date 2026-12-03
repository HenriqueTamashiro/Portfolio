import agendaVideo from "./agenda-video.mp4";
import apiVideo from "./api-video.mp4";
// Capas: 1º quadro mostrado antes do vídeo carregar (preload="none")
import agendaPoster from "./agenda-video-poster.webp";
import apiPoster from "./api-video-poster.webp";
// Placeholder dos projetos que ainda não têm gravação (troque pelo vídeo real)
import videoEmBreve from "./video-em-breve.webp";
import videoEmBreveDark from "./video-em-breve-dark.webp";
import expressIcon from "../../imgs/express-svgrepo.svg";
import nodeIcon from "../../imgs/iconSizeNode.svg";
import mysqlIcon from "../../imgs/mysql-svgrepo.svg";
import reduxIcon from "../../imgs/reduxSVG.svg";
import axiosIcon from "../../imgs/axiosSVG.svg";

export {
  agendaVideo,
  apiVideo,
  agendaPoster,
  apiPoster,
  videoEmBreve,
  videoEmBreveDark,
  expressIcon,
  nodeIcon,
  mysqlIcon,
  reduxIcon,
  axiosIcon,
};

/*
 * O data.jsx sempre aponta para o placeholder claro; no modo escuro ele é
 * trocado aqui pela versão escura. Vídeos/imagens reais passam intactos.
 *
 *   themedMedia(post.img, theme.mode)  // "dark" + placeholder → versão escura
 */
export function themedMedia(src, mode) {
  return mode === "dark" && src === videoEmBreve ? videoEmBreveDark : src;
}
