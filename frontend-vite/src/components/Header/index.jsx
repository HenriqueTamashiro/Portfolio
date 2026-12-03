import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Nav } from "./styled";
import WaveLink from "../WaveTransition/WaveLink";
import emblem from "../../assets/imgs/kintsugi/emblem.webp";
import Icon from "../Icon";
import { useColorMode } from "../../styles/colorMode";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Sobre" },
  { to: "/projects", label: "Projetos" },
  { to: "/contact", label: "Contato" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { mode, toggle } = useColorMode();
  const isDark = mode === "dark";

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Sombra/blur só depois que a página rola: no topo o header "flutua" no papel
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A onda (WaveTransition) já indica o carregamento; aqui só fecha o menu.
  function handleNavigate() {
    setIsMenuOpen(false);
  }

  return (
    <Nav className={scrolled ? "scrolled" : undefined}>
      <WaveLink
        to="/"
        className="brand"
        onClick={handleNavigate}
        aria-label="Tamashiro Dev — início"
        end
      >
        <img src={emblem} alt="" width="40" height="40" />
        <span>Tamashiro</span>
      </WaveLink>

      <div className="desktop-links">
        {links.map((link) => (
          <WaveLink
            key={link.to}
            to={link.to}
            className="nav-link"
            onClick={handleNavigate}
            end
          >
            {link.label}
          </WaveLink>
        ))}
      </div>

      {/* Mostra o ícone do modo para o qual o clique LEVA */}
      <button
        type="button"
        className="mode-toggle"
        onClick={toggle}
        aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
        title={isDark ? "Modo claro" : "Modo escuro"}
      >
        <Icon name={isDark ? "sun" : "moon-stars"} />
      </button>

      <WaveLink to="/contact" className="cta" onClick={handleNavigate}>
        Vamos conversar
      </WaveLink>

      <button
        className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
        type="button"
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        {links.map((link) => (
          <WaveLink
            key={`mobile-${link.to}`}
            to={link.to}
            className="nav-link"
            onClick={handleNavigate}
            end
          >
            {link.label}
          </WaveLink>
        ))}
        <WaveLink to="/contact" className="cta" onClick={handleNavigate}>
          Vamos conversar
        </WaveLink>
      </div>
    </Nav>
  );
}
