import styled from "styled-components";

export const TitleStyle = styled.header`
  position: relative;
  isolation: isolate; /* o z-index: -1 do numeral fica preso aqui dentro */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
  max-width: 640px;

  /* Numeral grande e translúcido atrás do título, como um carimbo */
  .numeral {
    position: absolute;
    top: -0.45em;
    left: 50%;
    transform: translateX(-50%);
    z-index: -1;
    /* Marcellus não tem kanji: usa uma mincho (serifa japonesa) do sistema */
    font-family: "Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif;
    font-size: clamp(5rem, 11vw, 8rem);
    line-height: 1;
    color: ${({ theme }) => theme.palette.gold};
    opacity: 0.1;
    pointer-events: none;
    user-select: none;
  }

  .kicker {
    margin: 0 0 0.7rem;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.32em;
    margin-right: -0.32em; /* compensa o espaço após a última letra */
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  h2 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 400;
    font-size: clamp(1.9rem, 3.6vw, 2.7rem);
    line-height: 1.15;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.palette.navy};
  }

  .ornament {
    width: min(240px, 60vw);
    height: auto;
    margin-top: 0.9rem;
  }

  .subtitle {
    margin: 1rem 0 0;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: clamp(0.95rem, 1.2vw, 1.05rem);
    font-weight: 300;
    line-height: 1.75;
    color: ${({ theme }) => theme.palette.ink};
  }
`;
