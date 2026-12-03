import { useEffect } from "react";
import ProgressBar from "../../components/ProgressBar";
import useLoading from "../../hooks/useLoading";
import { useWaveTransition } from "../../components/WaveTransition/context";

export default function Loading({ children }) {
  //children é uma func passada como parâmetro
  // e dentro dela juntamente do componente com outro parâmetro nele.
  const loading = useLoading();
  const { markReady } = useWaveTransition();

  // Página terminou de carregar → a onda pode recuar e revelar a tela.
  useEffect(() => {
    if (loading.status === "Success") markReady();
  }, [loading.status, markReady]);

  return (
    <>
      <ProgressBar progress={loading.progress} status={loading.status} />

      {children(loading)}
    </>
  );
}
