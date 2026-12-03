import styled from "styled-components";

export const WindowLayout = styled.div`
  width: 100%;
  color: ${({ theme }) => theme.palette.navy};

  form {
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
  }

  /* Dois campos lado a lado (Nome | Sobrenome, E-mail | Telefone) */
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.3rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .text-label {
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.goldDark};
  }

  /* Campos em papel, com linha de ouro ao focar */
  input,
  textarea {
    width: 100%;
    padding: 0.8rem 0.9rem;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.95rem;
    font-weight: 400;
    color: ${({ theme }) => theme.palette.navy};
    background: ${({ theme }) => theme.palette.paper};
    border: 1px solid ${({ theme }) => theme.palette.line};
    border-bottom: 1px solid ${({ theme }) => theme.palette.gold}88;
    border-radius: 3px;
    transition:
      border-color 0.25s ease,
      box-shadow 0.25s ease,
      background 0.25s ease;
  }

  textarea {
    min-height: 150px;
    resize: vertical;
    line-height: 1.6;
  }

  input::placeholder,
  textarea::placeholder {
    color: ${({ theme }) => theme.palette.ink};
    opacity: 0.6;
  }

  input:focus,
  textarea:focus {
    outline: none;
    background: ${({ theme }) => theme.palette.ivory};
    border-color: ${({ theme }) => theme.palette.gold};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.palette.gold}26;
  }

  /* Botão sólido azul-marinho, como o "Ver projetos" do Hero */
  button {
    align-self: flex-end;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 1.05em 2em;
    border: 1px solid ${({ theme }) => theme.palette.navy};
    border-radius: 4px;
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.palette.ivory};
    background: ${({ theme }) => theme.palette.navy};
    cursor: pointer;
    transition:
      background 0.3s ease,
      transform 0.3s ease;
  }

  button::after {
    content: "→";
    letter-spacing: 0;
    transition: transform 0.3s ease;
  }

  button:hover {
    background: ${({ theme }) => theme.palette.indigo};
  }

  button:hover::after {
    transform: translateX(4px);
  }

  button:focus-visible {
    outline: 2px solid ${({ theme }) => theme.palette.gold};
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    .row {
      grid-template-columns: 1fr;
    }

    button {
      align-self: stretch;
      justify-content: center;
    }
  }
`;
