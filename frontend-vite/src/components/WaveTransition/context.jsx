import { createContext, useContext } from "react";

/*
 * Contexto compartilhado da transição de onda.
 * - navigateTo(to): cobre a tela com a onda, troca a rota e espera a página carregar.
 * - markReady(): a página nova avisa "carreguei" para a onda recuar.
 * - phase: "idle" | "covering" | "covered" | "revealing".
 *
 * O valor padrão (fora do Provider) navega sem animação nenhuma, para que
 * componentes isolados (testes, Storybook) não quebrem.
 */
export const WaveTransitionContext = createContext({
  phase: "idle",
  navigateTo: () => {},
  markReady: () => {},
});

export function useWaveTransition() {
  return useContext(WaveTransitionContext);
}
