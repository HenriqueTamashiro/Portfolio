import styled from "styled-components";

export const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  height: 64px;
  width: 100%;
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 40px);
  padding: 0 clamp(16px, 4vw, 56px);
  z-index: 99;
  background: rgba(${({ theme }) => theme.rgb.paper}, 0.877);
  backdrop-filter: blur(10px);
  transition:
    background 0.35s ease,
    box-shadow 0.35s ease;

  /* Fio de ouro na base, mais forte no centro */
  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.palette.gold}66 20%,
      ${({ theme }) => theme.palette.gold}aa 50%,
      ${({ theme }) => theme.palette.gold}66 80%,
      transparent
    );
    opacity: 1;
    transition: opacity 0.35s ease;
  }

  &.scrolled {
    background: rgba(${({ theme }) => theme.rgb.paper}, 0.9);
    box-shadow: 0 6px 24px rgba(${({ theme }) => theme.rgb.shadow}, 0.06);
  }
  &.scrolled::after {
    opacity: 1;
  }

  /*
   * Celular/tablet: o blur de um cabeçalho FIXO é refeito pela GPU a cada
   * quadro da rolagem (o conteúdo atrás dele muda sempre) → pesa em GPU fraca.
   * Sem blur, o fundo um pouco mais opaco esconde o conteúdo do mesmo jeito.
   * (Depois do .scrolled para valer também no estado rolado.)
   */
  @media (hover: none) and (pointer: coarse) {
    &,
    &.scrolled {
      backdrop-filter: none;
      background: rgba(${({ theme }) => theme.rgb.paper}, 0.95);
    }
  }

  a {
    text-decoration: none;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid ${({ theme }) => theme.palette.blue};
    outline-offset: 3px;
    border-radius: 4px;
  }

  /* ---------- Marca ---------- */
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .brand img {
    width: 40px;
    height: 40px;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .brand:hover img {
    transform: rotate(72deg); /* 1 pétala = 360° / 5 */
  }

  .brand span {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 0.95rem;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  /* ---------- Links (Figma: serifa, caixa alta, azul-marinho) ---------- */
  .desktop-links {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(8px, 3vw, 52px);
    flex: 1;
    height: 100%;
  }

  .nav-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 100%;
    padding: 0 4px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.navy};
    transition: color 0.25s ease;
  }

  /* Sublinhado dourado com losango central — aparece no hover e fica no ativo */
  .nav-link::after,
  .nav-link::before {
    content: "";
    position: absolute;
    left: 50%;
    pointer-events: none;
    transition:
      transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1),
      opacity 0.35s ease;
  }

  .nav-link::after {
    bottom: 14px;
    width: 100%;
    height: 1.5px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.palette.gold} 15%,
      ${({ theme }) => theme.palette.gold} 85%,
      transparent
    );
    transform: translateX(-50%) scaleX(0);
  }

  .nav-link::before {
    bottom: 11.5px;
    width: 7px;
    height: 7px;
    background: ${({ theme }) => theme.palette.gold};
    transform: translateX(-50%) rotate(45deg) scale(0);
  }

  .nav-link:hover {
    color: ${({ theme }) => theme.palette.blue};
  }
  .nav-link:hover::after {
    transform: translateX(-50%) scaleX(0.6);
  }

  .nav-link.active {
    color: ${({ theme }) => theme.palette.blue};
  }
  .nav-link.active::after {
    transform: translateX(-50%) scaleX(1);
  }
  .nav-link.active::before {
    transform: translateX(-50%) rotate(45deg) scale(1);
  }

  /* ---------- CTA "Vamos conversar" ---------- */
  .cta {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    padding: 0.5em 1.3em;
    border: 1.5px solid ${({ theme }) => theme.palette.gold};
    border-radius: 6px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.75rem; /* 12px: mínimo legível */
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
    background: rgba(${({ theme }) => theme.rgb.ivory}, 0.6);
    transition:
      background 0.3s ease,
      color 0.3s ease,
      box-shadow 0.3s ease;
  }

  .cta:hover,
  .cta.active {
    background: ${({ theme }) => theme.palette.gold};
    color: ${({ theme }) => theme.palette.onAccent};
    box-shadow: 0 6px 18px rgba(${({ theme }) => theme.rgb.gold}, 0.3);
  }

  /* ---------- Mobile ---------- */
  /* Sol/lua: mesmo "moldura de ouro" do botão de menu */
  .mode-toggle {
    flex-shrink: 0;
    display: inline-grid;
    place-items: center;
    width: 42px;
    height: 42px;
    padding: 0;
    border: 1.5px solid ${({ theme }) => theme.palette.gold}88;
    border-radius: 8px;
    background: rgba(${({ theme }) => theme.rgb.ivory}, 0.6);
    color: ${({ theme }) => theme.palette.goldDark};
    font-size: 1.05rem;
    cursor: pointer;
    transition:
      background 0.25s ease,
      color 0.25s ease,
      transform 0.4s ease;
  }

  .mode-toggle:hover {
    background: ${({ theme }) => theme.palette.gold};
    color: ${({ theme }) => theme.palette.onAccent};
    transform: rotate(-18deg);
  }

  .menu-toggle {
    display: none;
    width: 42px;
    height: 42px;
    border: 1.5px solid ${({ theme }) => theme.palette.gold}88;
    border-radius: 8px;
    background: rgba(${({ theme }) => theme.rgb.ivory}, 0.7);
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
  }

  .menu-toggle span {
    width: 18px;
    height: 1.5px;
    background: ${({ theme }) => theme.palette.navy};
    transition: 220ms ease;
    transform-origin: center;
  }

  .menu-toggle.open span:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
  }
  .menu-toggle.open span:nth-child(2) {
    opacity: 0;
  }
  .menu-toggle.open span:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
  }

  .mobile-menu {
    display: none;
  }

  @media (max-width: 900px) {
    .desktop-links,
    > .cta {
      display: none;
    }

    .menu-toggle {
      display: inline-flex;
    }

    /* No celular: sol/lua empurra para a direita, ao lado do menu */
    .mode-toggle {
      margin-left: auto;
    }

    .mobile-menu {
      position: absolute;
      top: 72px;
      right: 16px;
      width: min(260px, calc(100% - 32px));
      display: flex;
      flex-direction: column;
      padding: 0.5rem;
      gap: 0.25rem;
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      pointer-events: none;
      border-radius: 12px;
      background: rgba(${({ theme }) => theme.rgb.ivory}, 0.97);
      border: 1px solid ${({ theme }) => theme.palette.gold}55;
      box-shadow: 0 16px 40px rgba(${({ theme }) => theme.rgb.shadow}, 0.14);
      transition:
        max-height 260ms ease,
        opacity 200ms ease;
    }

    .mobile-menu.open {
      max-height: 400px;
      opacity: 1;
      pointer-events: auto;
    }

    /* No menu mobile, links maiores em Marcellus (como no projeto da Tatiana) */
    .mobile-menu .nav-link {
      height: auto;
      padding: 0.8rem 1rem;
      border-radius: 8px;
      font-family: ${({ theme }) => theme.fonts.display};
      font-size: 1.15rem;
      font-weight: 400;
      letter-spacing: 0.12em;
    }

    .mobile-menu .nav-link::after,
    .mobile-menu .nav-link::before {
      display: none;
    }

    .mobile-menu .nav-link.active {
      background: ${({ theme }) => theme.colors.menuLightColorOpt};
    }

    .mobile-menu .cta {
      justify-content: center;
      margin-top: 0.4rem;
    }
  }
`;
