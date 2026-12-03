import styled from "styled-components";
import { seigaiha } from "../../styles/patterns";

export const StyledFooter = styled.footer`
  position: relative;
  width: 100%;
  margin-top: clamp(2rem, 5vw, 4rem);

  /* Faixa de aquarela azul-clara com seigaiha quase invisível */
  .wash {
    height: clamp(56px, 8vw, 84px);
    ${({ theme }) => seigaiha("#e6ecf3", `${theme.palette.blue}14`, 70)}
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 70%);
    mask-image: linear-gradient(180deg, transparent 0%, #000 70%);
  }

  /* Fio de ouro com o emblema centralizado sobre ele */
  .seam {
    position: relative;
    height: 2px;
    background: ${({ theme }) => theme.colors.gradients.gold};
  }

  .seam img {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 30px;
    height: 30px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: ${({ theme }) => theme.palette.paper};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.palette.paper};
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.9rem 1.6rem;
    padding: 1.1rem 1.25rem 1.2rem;
    background: linear-gradient(
      180deg,
      #3f73ad 0%,
      ${({ theme }) => theme.palette.blue} 100%
    );
    color: ${({ theme }) => theme.palette.ivory};
  }

  .text-container {
    margin: 0;
    text-align: center;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 0.9rem;
    letter-spacing: 0.06em;
  }

  .icon-container {
    display: flex;
    gap: 0.6rem;
  }

  .icon-container a {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid rgba(255, 253, 248, 0.45);
    color: ${({ theme }) => theme.palette.ivory};
    font-size: 0.95rem;
    text-decoration: none;
    transition:
      background 0.25s ease,
      border-color 0.25s ease,
      color 0.25s ease;
  }

  .icon-container a:hover {
    background: ${({ theme }) => theme.palette.ivory};
    border-color: ${({ theme }) => theme.palette.ivory};
    color: ${({ theme }) => theme.palette.blue};
  }
`;
