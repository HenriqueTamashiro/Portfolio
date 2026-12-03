/*
 * Ícones do Bootstrap Icons como SVG (só os usados entram no build), no lugar
 * da fonte bootstrap-icons (~131 kB com os 2000+ ícones).
 *
 * <Icon name="github" />  → <svg width="1em" height="1em" fill="currentColor">
 *
 * 1em = o font-size do elemento pai: o ícone cresce com o texto ao redor.
 * fill="currentColor" (já vem no SVG) = a cor do texto (color) do pai.
 */
import Github from "bootstrap-icons/icons/github.svg?react";
import Linkedin from "bootstrap-icons/icons/linkedin.svg?react";
import XLg from "bootstrap-icons/icons/x-lg.svg?react";
import EnvelopeAt from "bootstrap-icons/icons/envelope-at.svg?react";
import Telephone from "bootstrap-icons/icons/telephone.svg?react";
import Typescript from "bootstrap-icons/icons/typescript.svg?react";
import Javascript from "bootstrap-icons/icons/javascript.svg?react";
import MoonStars from "bootstrap-icons/icons/moon-stars.svg?react";
import Sun from "bootstrap-icons/icons/sun.svg?react";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  "x-lg": XLg,
  "envelope-at": EnvelopeAt,
  telephone: Telephone,
  typescript: Typescript,
  javascript: Javascript,
  "moon-stars": MoonStars,
  sun: Sun,
};

export default function Icon({ name, className = "icon", ...rest }) {
  const Svg = ICONS[name];
  if (!Svg) return null;

  // aria-hidden: decorativo; quem usa coloca aria-label no link/botão
  return (
    <Svg
      className={className}
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}
