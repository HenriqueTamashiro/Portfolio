import styled from "styled-components";

export const StyledCards = styled.div`
  display: contents;
`;

export const Articles = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.palette.ivory};
  border: 1px solid ${({ theme }) => theme.palette.line};
  border-radius: 4px;
  overflow: hidden;
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    transform 0.35s ease;

  /* Fio de ouro no topo, como os cartões do Sobre */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 2;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  &:hover {
    border-color: ${({ theme }) => theme.palette.gold}88;
    box-shadow: 0 18px 36px rgba(${({ theme }) => theme.rgb.shadow}, 0.1);
    transform: translateY(-5px);
  }

  .cards {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  /* ---------- Mídia no topo ---------- */
  .mediaContainer {
    order: -1; /* a mídia vem primeiro visualmente, sem mudar o JSX */
    position: relative;
    aspect-ratio: 16 / 9;
    width: 100%;
    overflow: hidden;
    background: ${({ theme }) => theme.palette.paperDeep};
    border-bottom: 1px solid ${({ theme }) => theme.palette.line};
  }

  .mediaContainer img,
  .mediaContainer video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    cursor: pointer;
    transition: transform 0.6s ease;
  }

  &:hover .mediaContainer img,
  &:hover .mediaContainer video {
    transform: scale(1.04);
  }

  /* ---------- Título, data e tags ---------- */
  .article-tittle {
    padding: 0.35rem 1.4rem 0;
  }

  .article-tittle h1 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.15rem, 1.6vw, 1.3rem);
    line-height: 1.3;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.palette.navy};
  }

  /* Data logo abaixo da mídia (order -1, depois dela no DOM) */
  .postedContainer {
    order: -1;
    padding: 1.2rem 1.4rem 0;
  }

  .posted {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .tagContainer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 0.8rem 1.4rem 0;
  }

  .tagIcon {
    width: 20px;
    height: 20px;
    color: ${({ theme }) => theme.palette.navy};
    opacity: 0.7;
    transition:
      opacity 0.2s ease,
      color 0.2s ease;
  }

  .tagIcon:hover {
    opacity: 1;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  /* ---------- Texto ---------- */
  .article-content {
    flex: 1;
    padding: 0.8rem 1.4rem 1.2rem;
  }

  .article-content p {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.7;
    color: ${({ theme }) => theme.palette.ink};
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- Ações ---------- */
  .buttonContainer {
    display: flex;
    align-items: stretch;
    margin-top: auto;
    border-top: 1px solid ${({ theme }) => theme.palette.line};
  }

  .tab,
  .buttn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.95rem 1.2rem;
    border: 0;
    background: transparent;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition:
      background 0.25s ease,
      color 0.25s ease;
  }

  .tab {
    color: ${({ theme }) => theme.palette.navy};
    border-right: 1px solid ${({ theme }) => theme.palette.line};
  }

  .tab .icon {
    font-size: 0.95rem;
  }

  .tab:hover {
    background: ${({ theme }) => theme.palette.navy};
    color: ${({ theme }) => theme.palette.ivory};
  }

  .tab.tab-disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  .tab.tab-disabled:hover {
    background: transparent;
    color: ${({ theme }) => theme.palette.navy};
  }

  .buttn {
    flex: 1;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  .buttn::after {
    content: "→";
    font-size: 0.9rem;
    letter-spacing: 0;
    transition: transform 0.25s ease;
  }

  .buttn:hover {
    background: ${({ theme }) => theme.palette.gold}14;
  }

  .buttn:hover::after {
    transform: translateX(4px);
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    .mediaContainer img,
    .mediaContainer video {
      transition: none;
    }
  }
`;
