import { css } from "styled-components";
// Ilustrações: cada uma tem uma versão "-dark" recolorida (azul → turquesa,
// espuma → verde-água, ouro intacto) para acompanhar o mármore escuro.
import marble from "../../assets/imgs/kintsugi/marble.webp";
import waveGreat from "../../assets/imgs/kintsugi/wave-great.webp";
import waveGreatSm from "../../assets/imgs/kintsugi/wave-great-720.webp";
import waveRight from "../../assets/imgs/kintsugi/wave-right.webp";
import waveRightSm from "../../assets/imgs/kintsugi/wave-right-760.webp";
import waveSmall from "../../assets/imgs/kintsugi/wave-small.webp";
import waveSmallSm from "../../assets/imgs/kintsugi/wave-small-420.webp";
import waveCurl from "../../assets/imgs/kintsugi/wave-curl.webp";
import waveCurlSm from "../../assets/imgs/kintsugi/wave-curl-420.webp";
import wavePair from "../../assets/imgs/kintsugi/wave-pair.webp";
import waveSolo from "../../assets/imgs/kintsugi/wave-solo.webp";
import fuji from "../../assets/imgs/kintsugi/fuji.webp";
import fujiSm from "../../assets/imgs/kintsugi/fuji-480.webp";
import fujiLg from "../../assets/imgs/kintsugi/fuji-1400.webp";
import kanji from "../../assets/imgs/kintsugi/kanji-tamashiro.webp";
import kanjiSm from "../../assets/imgs/kintsugi/kanji-tamashiro-400.webp";
import profile from "../../assets/imgs/kintsugi/profile.webp"; // blazer marinho
import profileDark from "../../assets/imgs/kintsugi/profile-dark.webp"; // terno verde
import marbleDark from "../../assets/imgs/kintsugi/marble-dark.webp";
import waveGreatDark from "../../assets/imgs/kintsugi/wave-great-dark.webp";
import waveGreatSmDark from "../../assets/imgs/kintsugi/wave-great-720-dark.webp";
import waveRightDark from "../../assets/imgs/kintsugi/wave-right-dark.webp";
import waveRightSmDark from "../../assets/imgs/kintsugi/wave-right-760-dark.webp";
import waveSmallDark from "../../assets/imgs/kintsugi/wave-small-dark.webp";
import waveSmallSmDark from "../../assets/imgs/kintsugi/wave-small-420-dark.webp";
import waveCurlDark from "../../assets/imgs/kintsugi/wave-curl-dark.webp";
import waveCurlSmDark from "../../assets/imgs/kintsugi/wave-curl-420-dark.webp";
import wavePairDark from "../../assets/imgs/kintsugi/wave-pair-dark.webp";
import waveSoloDark from "../../assets/imgs/kintsugi/wave-solo-dark.webp";
import fujiDark from "../../assets/imgs/kintsugi/fuji-dark.webp";
import fujiSmDark from "../../assets/imgs/kintsugi/fuji-480-dark.webp";
import fujiLgDark from "../../assets/imgs/kintsugi/fuji-1400-dark.webp";
import kanjiDark from "../../assets/imgs/kintsugi/kanji-tamashiro-dark.webp";
import kanjiSmDark from "../../assets/imgs/kintsugi/kanji-tamashiro-400-dark.webp";

/*
 * Tema "Kintsugi" em dois modos com AS MESMAS CHAVES:
 *   claro  → papel washi + índigo (ondas) + ouro
 *   escuro → mármore petróleo + turquesa + ouro (inspirado na arte da
 *            árvore dourada sobre malaquita)
 *
 * Os componentes só leem theme.palette.x / theme.rgb.x; quem troca é o
 * <ThemeProvider> (App.jsx). Os nomes da paleta descrevem o PAPEL da cor
 * no modo claro: no escuro, `paper` continua sendo "o fundo" (agora
 * petróleo) e `navy` continua sendo "o texto" (agora creme).
 */

const lightPalette = {
  // Calibrada a partir dos próprios assets (espuma, nav, emblema, ondas, Fuji)
  paper: "#faf7ef", // fundo da página = espuma das ondas
  paperDeep: "#f1eadb",
  ivory: "#fffdf8", // superfície de cartões
  navy: "#0a2c60", // texto principal
  indigo: "#05213f", // fundos profundos (mídia, overlay)
  blue: "#1d5ba3", // destaque (link ativo)
  mist: "#c7d0dd",
  gold: "#c0913a",
  goldLight: "#dcb363",
  goldDark: "#8f6624", // ouro para TEXTO pequeno (contraste ≥ 4.5:1)
  ink: "#55657f", // texto secundário
  line: "#ddd3bf",
  highlight: "#ffffff", // brilho no centro de medalhões e discos
  onAccent: "#ffffff", // texto sobre botão dourado
  barTop: "#3f73ad", // rodapé
  barBottom: "#1d5ba3",
  onBar: "#fffdf8", // texto e ícones sobre a barra do rodapé
  discMid: "#eef1f5", // meio do degradê do disco do retrato
  glowWarm: "#fffaf0", // luzes difusas do fundo do body
  glowCool: "#e9eef5",
  heroGlow: "#ffffffb3", // halo atrás do texto do Hero
};

const darkPalette = {
  paper: "#0a2024", // petróleo profundo
  paperDeep: "#0e2a2f",
  ivory: "#11323a", // cartões: um degrau mais claros que o fundo
  navy: "#ece4cf", // creme (texto)
  indigo: "#061518",
  blue: "#4cbcb0", // turquesa da malaquita
  mist: "#2a5a5f",
  gold: "#d6a548",
  goldLight: "#f1cd7a",
  goldDark: "#e2b65c", // no escuro o ouro de texto precisa ser MAIS claro
  ink: "#a3bdb8",
  line: "#24494e",
  highlight: "#1b444b",
  onAccent: "#0a2024",
  barTop: "#123c42",
  barBottom: "#0a2327",
  onBar: "#ece4cf",
  discMid: "#163a41",
  glowWarm: "#d6a5481a",
  glowCool: "#4cbcb014",
  heroGlow: "#061518a6",
};

/* Mesmas chaves nos dois modos: o componente lê theme.images.fuji e recebe a
   versão do modo atual, sem saber qual é */
const lightImages = {
  marble,
  profile,
  waveGreat,
  waveGreatSm,
  waveRight,
  waveRightSm,
  waveSmall,
  waveSmallSm,
  waveCurl,
  waveCurlSm,
  wavePair,
  waveSolo,
  fuji, // 960px
  fujiSm, // 480px
  fujiLg, // 1400px (Hero em telas grandes ou de alta densidade)
  kanji,
  kanjiSm,
};

const darkImages = {
  marble: marbleDark,
  profile: profileDark,
  waveGreat: waveGreatDark,
  waveGreatSm: waveGreatSmDark,
  waveRight: waveRightDark,
  waveRightSm: waveRightSmDark,
  waveSmall: waveSmallDark,
  waveSmallSm: waveSmallSmDark,
  waveCurl: waveCurlDark,
  waveCurlSm: waveCurlSmDark,
  wavePair: wavePairDark,
  waveSolo: waveSoloDark,
  fuji: fujiDark,
  fujiSm: fujiSmDark,
  fujiLg: fujiLgDark,
  kanji: kanjiDark,
  kanjiSm: kanjiSmDark,
};

/* "#0a2c60" → "10, 44, 96": para usar em rgba(${theme.rgb.navy}, 0.2) */
const toRgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");

function makeTheme(name, palette, { images, shadow }) {
  const rgb = Object.fromEntries(
    Object.entries(palette)
      .filter(([, v]) => v.length === 7) // só cores opacas #rrggbb
      .map(([k, v]) => [k, toRgb(v)]),
  );
  rgb.shadow = shadow; // sombra: azul-marinho no claro, preto no escuro

  return {
    name,
    mode: name === "kintsugi-dark" ? "dark" : "light",
    palette,
    rgb,
    images,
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
      primaryColorOpt: `${palette.paperDeep}fc`,
      primaryDarkColorOpt: `${palette.paper}c7`,
      primaryLightColorOpt: `${palette.ivory}f6`,

      /* Surface / Card backgrounds */
      tagsDarkColor: palette.paperDeep,
      primaryLightColor: palette.paperDeep,
      secundaryLightColor: `${palette.navy}0a`,
      cardBackground: palette.ivory,
      cardBorder: `${palette.navy}1f`,
      cardBorderHover: `${palette.gold}88`,

      /* Shadows */
      boxShadowLightColor: `${palette.gold}33 0 0 12px 2px`,
      boxShadowMenuLightColor: `rgba(${shadow}, 0.13) 0 0 8px 1px`,
      boxShadowTeal: ` 0 8px 32px rgba(${shadow}, 0.12)`,
      boxShadowPurple: ` 0 8px 32px rgba(${toRgb(palette.gold)}, 0.18)`,

      secundaryDarkColor: palette.paperDeep,
      windowBackground: `${palette.ivory}cc`,
      windowBackgroundOpt: palette.paperDeep,
      inputBackground: palette.ivory,

      /* Glows / Accents */
      secundaryGlow: palette.blue,
      primaryGlow: palette.blue,
      tealGlow: palette.gold,
      purpleGlow: palette.navy,

      /* Borders */
      primaryBorder: palette.line,
      borderAccent: `${palette.gold}55`,

      /* Menu */
      menuLightColor: palette.navy,
      menuDarkColor: palette.indigo,
      menuLightColorOpt: `${palette.blue}14`,

      /* Text */
      textColor: palette.navy,
      textMuted: palette.ink,
      textAccent: palette.blue,

      hotColor: name === "kintsugi-dark" ? "#ff8a80" : "#b3261e",

      gradients: {
        primary: css`
          background: linear-gradient(
            135deg,
            ${palette.paper} 0%,
            ${palette.paperDeep} 100%
          );
        `,
        gold: `linear-gradient(100deg, ${palette.goldDark} 0%, ${palette.goldLight} 45%, ${palette.gold} 60%, ${palette.goldDark} 100%)`,
      },
    },
  };
}

export const kintsugiTheme = makeTheme("kintsugi", lightPalette, {
  images: lightImages,
  shadow: "10, 44, 96",
});

export const kintsugiDarkTheme = makeTheme("kintsugi-dark", darkPalette, {
  images: darkImages,
  shadow: "0, 0, 0",
});
