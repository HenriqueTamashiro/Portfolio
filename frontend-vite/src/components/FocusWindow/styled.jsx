import styled from "styled-components";

export const Focus = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;

  /* Fundo: azul-índigo translúcido com desfoque */
  .overlay {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    display: grid;
    justify-items: center;
    padding: clamp(5rem, 10vh, 6rem) 4vw 3rem;
    background: rgba(${({ theme }) => theme.rgb.indigo}, 0.55);
    backdrop-filter: blur(4px);
  }

  /* Entrada: sobe e aparece */
  .article,
  .article-active {
    width: min(900px, 100%);
    height: fit-content;
  }

  .article {
    opacity: 0;
    transform: translateY(40px);
  }

  .article-active {
    opacity: 1;
    transform: none;
    transition:
      opacity 0.6s ease,
      transform 0.6s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .article-active {
      transition: none;
    }
  }
`;

export const FocusArticle = styled.article`
  position: relative;
  background: ${({ theme }) => theme.palette.ivory};
  border: 1px solid ${({ theme }) => theme.palette.line};
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 30px 70px rgba(${({ theme }) => theme.rgb.indigo}, 0.35);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 3;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .close {
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
    z-index: 3;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.palette.gold}99;
    background: ${({ theme }) => theme.palette.ivory};
    color: ${({ theme }) => theme.palette.navy};
    font-size: 1rem;
    cursor: pointer;
    transition:
      background 0.25s ease,
      color 0.25s ease;
  }

  .close:hover {
    background: ${({ theme }) => theme.palette.navy};
    color: ${({ theme }) => theme.palette.ivory};
  }

  .media {
    aspect-ratio: 16 / 9;
    background: ${({ theme }) => theme.palette.indigo};
    border-bottom: 1px solid ${({ theme }) => theme.palette.line};
  }

  .media img,
  .media video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .body {
    padding: clamp(1.4rem, 3.5vw, 2.4rem);
  }

  .date {
    margin: 0 0 0.4rem;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  h2 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.palette.navy};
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
`;
