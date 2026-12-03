import { css } from "styled-components";

/*
 * Tema "Kintsugi": papel washi + índigo (ondas) + ouro (as rachaduras reparadas).
 * Mantém TODAS as chaves do themeTeste para que os componentes antigos
 * (Cards, Timeline, TechGrid, Footer...) troquem de visual sem serem reescritos.
 */
const palette = {
  // Calibrada a partir dos próprios assets (espuma, nav, emblema, ondas, Fuji)
  paper: "#faf7ef", // = espuma das ondas → as imagens se fundem ao fundo
  paperDeep: "#f1eadb",
  ivory: "#fffdf8",
  navy: "#0a2c60", // texto da nav do Figma (#062c62)
  indigo: "#05213f", // miolo escuro das ondas (#02264b)
  blue: "#1d5ba3", // "HOME" ativo
  mist: "#c7d0dd", // aquarela do Fuji
  gold: "#c0913a", // emblema (#cf9a3c), um tom abaixo para contraste no papel
  goldLight: "#dcb363",
  goldDark: "#8f6624", // ouro para TEXTO pequeno (contraste ≥ 4.5:1 no papel)
  ink: "#55657f",
  line: "#ddd3bf",
};

export const kintsugiTheme = {
  name: "kintsugi",
  palette,
  /*
   * Mesma base tipográfica do projeto da Tatiana:
   *   display → Marcellus (só peso 400): títulos, logotipos, nomes
   *   sans    → Montserrat 300–600: textos (300), menu (500), botões (600)
   * `serif` ficou como apelido de `display` para não quebrar referências antigas.
   */
  fonts: {
    display: `"Marcellus", Georgia, serif`,
    serif: `"Marcellus", Georgia, serif`,
    sans: `"Montserrat", Helvetica, Arial, sans-serif`,
  },
  colors: {
    /* Backgrounds */
    primaryColor: palette.paperDeep,
    primaryDarkColor: palette.paper,
    primaryColorOpt: "#f1eadbfc",
    primaryDarkColorOpt: "#faf7efc7",
    primaryLightColorOpt: "#fffdf8f6",

    /* Surface / Card backgrounds */
    tagsDarkColor: "#ece5d6",
    primaryLightColor: "#e6dfcf",
    secundaryLightColor: "#0a2c600a",
    cardBackground: palette.ivory,
    cardBorder: "#0a2c601f",
    cardBorderHover: "#c0913a88",

    /* Shadows */
    boxShadowLightColor: "#c0913a33 0 0 12px 2px",
    boxShadowMenuLightColor: "#0a2c6022 0 0 8px 1px",
    boxShadowTeal: " 0 8px 32px rgba(10, 44, 96, 0.12)",
    boxShadowPurple: " 0 8px 32px rgba(192, 145, 58, 0.18)",

    /* "Dark" surfaces — aqui viram tons de papel mais fundos */
    secundaryDarkColor: "#efe9dc",
    windowBackground: "#fffdf8cc",
    windowBackgroundOpt: palette.paperDeep,
    inputBackground: palette.ivory,

    /* Glows / Accents: azul das ondas + ouro do kintsugi */
    secundaryGlow: palette.blue,
    primaryGlow: palette.blue,
    tealGlow: palette.gold,
    purpleGlow: palette.navy,

    /* Borders */
    primaryBorder: palette.line,
    borderAccent: "#c0913a55",

    /* Menu */
    menuLightColor: palette.navy,
    menuDarkColor: palette.indigo,
    menuLightColorOpt: "#1d5ba314",

    /* Text */
    textColor: palette.navy,
    textMuted: palette.ink,
    textAccent: palette.blue,

    hotColor: "#b3261e",

    gradients: {
      primary: css`
        background: linear-gradient(135deg, ${palette.paper} 0%, ${palette.paperDeep} 100%);
      `,
      gold: `linear-gradient(100deg, ${palette.goldDark} 0%, ${palette.goldLight} 45%, ${palette.gold} 60%, ${palette.goldDark} 100%)`,
    },
  },
};
