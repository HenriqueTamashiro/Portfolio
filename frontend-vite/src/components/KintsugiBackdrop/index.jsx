import { Backdrop } from "./styled";

/*
 * Fundo "mármore kintsugi" (marble.webp, do Figma): papel com aquarela azul
 * nos cantos e rachaduras reparadas com ouro. Fica atrás do conteúdo e
 * cobre a área toda, como object-fit: cover.
 *
 * fade → o mármore ocupa só o topo e se dissolve no papel (Projetos, Contato)
 */
export default function KintsugiBackdrop({ fade = false }) {
  return <Backdrop aria-hidden="true" $fade={fade} />;
}
