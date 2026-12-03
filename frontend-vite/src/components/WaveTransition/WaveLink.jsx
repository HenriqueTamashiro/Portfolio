import { NavLink } from "react-router-dom";
import { useWaveTransition } from "./context";

/*
 * Um NavLink normal (mantém a classe "active", o href real e o "abrir em nova aba"),
 * mas o clique simples passa pela onda em vez de trocar de página na hora.
 */
export default function WaveLink({ to, onClick, ...rest }) {
  const { navigateTo } = useWaveTransition();

  function handleClick(event) {
    onClick?.(event);

    const isModifiedClick =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;

    // Ctrl+clique / clique do meio: deixa o navegador abrir em outra aba normalmente.
    if (event.defaultPrevented || isModifiedClick) return;

    event.preventDefault();
    navigateTo(to);
  }

  return <NavLink to={to} {...rest} onClick={handleClick} />;
}
