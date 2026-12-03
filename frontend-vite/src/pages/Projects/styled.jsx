import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

export const Content = styled.div`
  position: relative;
  isolation: isolate;
  color: ${({ theme }) => theme.palette.navy};

  .page-body {
    position: relative;
    z-index: 1;
    padding: calc(64px + clamp(3rem, 7vw, 5rem)) 0 clamp(2rem, 5vw, 3rem);
  }

  &.hide {
    opacity: 0;
  }

  &.show {
    opacity: 1;
    transition: opacity 0.25s ease;
  }
`;

export const Holder = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 2.2fr) minmax(280px, 1fr);
  gap: clamp(1.25rem, 2.5vw, 2rem);
  align-items: start;

  /* ---------- Projeto em destaque ---------- */
  .mainProject {
    position: relative;
    background: ${({ theme }) => theme.palette.ivory};
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    overflow: hidden;
    scroll-margin-top: 80px; /* não fica escondido atrás do header fixo */
  }

  .mainProject::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 2;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .mediaContainer {
    aspect-ratio: 16 / 9;
    background: ${({ theme }) => theme.palette.indigo};
    border-bottom: 1px solid ${({ theme }) => theme.palette.line};
    animation: ${fadeIn} 0.5s ease;
  }

  .mediaContainer video,
  .mediaContainer img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .body {
    padding: clamp(1.4rem, 3vw, 2.2rem);
  }

  .project-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .date {
    margin: 0 0 0.4rem;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .project-header h2 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.palette.navy};
  }

  .repo-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .github {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.85em 1.4em;
    border: 1px solid ${({ theme }) => theme.palette.navy};
    border-radius: 4px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    text-decoration: none;
    color: ${({ theme }) => theme.palette.navy};
    transition:
      background 0.25s ease,
      color 0.25s ease;
  }

  .github:hover {
    background: ${({ theme }) => theme.palette.navy};
    color: ${({ theme }) => theme.palette.ivory};
  }

  .tagContainer {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 1.1rem;
    padding-bottom: 1.4rem;
    border-bottom: 1px solid ${({ theme }) => theme.palette.line};
  }

  .tagIcon {
    width: 34px;
    height: 34px;
    padding: 6px;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.palette.gold}66;
    background: ${({ theme }) => theme.palette.paper};
    color: ${({ theme }) => theme.palette.navy};
  }

  .sections {
    display: grid;
    gap: 1.6rem;
    margin-top: 1.6rem;
  }

  /* Cada seção do texto: título com losango de ouro */
  .description h3 {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0 0 0.55rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: 1.15rem;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.palette.navy};
  }

  .description h3::before {
    content: "";
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    transform: rotate(45deg);
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .description p {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.95rem;
    font-weight: 300;
    line-height: 1.8;
    white-space: pre-line;
    color: ${({ theme }) => theme.palette.ink};
  }

  /* ---------- Lista lateral ---------- */
  .sideMenu {
    position: sticky;
    top: 88px;
    padding: 1.4rem 1.2rem;
    background: ${({ theme }) => theme.palette.ivory}e6;
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-radius: 4px;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
  }

  .side-title {
    margin: 0 0 1rem;
    padding-bottom: 0.8rem;
    border-bottom: 1px solid ${({ theme }) => theme.palette.line};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
    text-align: center;
  }

  .projectList {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.6rem;
  }

  .projectItem {
    all: unset;
    box-sizing: border-box;
    width: 100%;
    cursor: pointer;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.9rem;
    padding: 0.9rem 0.9rem 0.9rem 1rem;
    border: 1px solid transparent;
    border-left: 2px solid transparent;
    border-radius: 4px;
    transition:
      background 0.25s ease,
      border-color 0.25s ease;
  }

  .projectItem:hover {
    background: ${({ theme }) => theme.palette.paper};
    border-color: ${({ theme }) => theme.palette.line};
  }

  .projectItem:focus-visible {
    outline: 2px solid ${({ theme }) => theme.palette.gold};
    outline-offset: 2px;
  }

  .projectItem.active {
    background: ${({ theme }) => theme.palette.paperDeep};
    border-color: ${({ theme }) => theme.palette.line};
    border-left-color: ${({ theme }) => theme.palette.gold};
  }

  .num {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.5rem;
    line-height: 1;
    color: ${({ theme }) => theme.palette.gold};
  }

  .info {
    display: grid;
    gap: 0.25rem;
    min-width: 0;
  }

  .item-title {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.02rem;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.palette.navy};
  }

  .item-date {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .item-preview {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.82rem;
    line-height: 1.55;
    color: ${({ theme }) => theme.palette.ink};
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- Tablet/celular: lista em cima, rolando na horizontal ---------- */
  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    .sideMenu {
      order: -1;
      position: static;
      max-height: none;
      padding: 1rem;
    }

    /* Lista vertical compacta (antes era um carrossel lateral que deixava o
       próximo item cortado na borda): só número, título e data */
    .projectList {
      gap: 0.25rem;
    }

    .projectItem {
      padding: 0.6rem 0.75rem;
      align-items: center;
    }

    .item-preview {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .mediaContainer {
      animation: none;
    }
  }
`;
