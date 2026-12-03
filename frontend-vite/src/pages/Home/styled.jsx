import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  /* o Hero já desconta a altura do header (64px) por dentro */
`;

export const Holder = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  align-items: center;
  justify-items: center;
  gap: 1.5rem;
  width: min(1100px, 90vw);
  margin: 28px auto 16px;
  min-height: auto;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    min-height: auto;
    padding: 2.5rem 0 2rem;
  }
`;

export const HolderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  .divPicture {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .profilePicture {
    width: clamp(280px, 24vw, 380px);
    height: clamp(280px, 24vw, 380px);
    border-radius: 50%;
    object-fit: cover;
    position: relative;
    z-index: 2;
    border: 2px solid ${({ theme }) => theme.colors.primaryBorder};
    box-shadow:
      0 0 40px ${({ theme }) => theme.colors.primaryGlow}33,
      inset 0 0 20px ${({ theme }) => theme.colors.primaryGlow}22;
  }

  .lessBgPict,
  .greaterBgPict {
    position: absolute;
    z-index: 1;
    opacity: 0.4;
  }

  .lessBgPict {
    left: -30px;
    top: -20px;
  }

  .greaterBgPict {
    right: -30px;
    bottom: -20px;
  }
`;

export const SectorStyled = styled.div`
  grid-column: 1 / -1;
  width: 100%;
`;

export const SectionView = styled.div`
  width: 100%;
`;

export const SubSector = styled.div`
  width: 100%;
`;

export const Content = styled.div`
  width: min(1150px, 90vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
`;

/* Seção "Projetos recentes": título + cards + link para a página completa */
export const ProjectsSection = styled.section`
  position: relative;
  padding: clamp(4rem, 9vw, 6rem) 0 clamp(2rem, 5vw, 3rem);

  .more {
    display: flex;
    justify-content: center;
    margin-top: clamp(2.25rem, 5vw, 3rem);
  }

  .more-link {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 1.05em 2em;
    border: 1px solid ${({ theme }) => theme.palette.gold};
    border-radius: 4px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    text-decoration: none;
    color: ${({ theme }) => theme.palette.goldDark};
    background: rgba(${({ theme }) => theme.rgb.ivory}, 0.7);
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  .more-link::after {
    content: "→";
    letter-spacing: 0;
    transition: transform 0.3s ease;
  }

  .more-link:hover {
    background: ${({ theme }) => theme.palette.gold};
    color: ${({ theme }) => theme.palette.ivory};
  }

  .more-link:hover::after {
    transform: translateX(4px);
  }
`;
