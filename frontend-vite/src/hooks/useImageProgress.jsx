import { useEffect, useRef } from "react";

/*
 * Conta <img> no loading da página (useLoading) sem travar com cache.
 *
 * O problema: imagem em cache (F5 em produção) dispara o onLoad logo após o
 * React criar o <img> — ANTES do useEffect que faz o register(). O done()
 * chega para um id ainda não registrado, é ignorado, e o loading espera
 * para sempre.
 *
 * A solução: depois de registrar, confere img.complete (true = já carregou
 * ou já falhou) e marca como pronta na hora. Imagens que ainda não chegaram
 * continuam sendo marcadas pelo onLoad/onError normalmente.
 *
 * Uso:
 *   const track = useImageProgress(progress, ["hero-kanji"]);
 *   <img src={kanji} {...track("hero-kanji")} />
 */
export default function useImageProgress(progress, ids) {
  const imgs = useRef({});
  const key = ids.join("|"); // muda só se a LISTA de ids mudar (não a cada render)

  useEffect(() => {
    if (!progress || ids.length === 0) return;
    progress.register(...ids);
    // Próximo frame: roda depois do progress.start() da página (o efeito do
    // pai executa após o do filho e zeraria um status "Success" antecipado).
    const frame = requestAnimationFrame(() => {
      ids.forEach((id) => {
        if (imgs.current[id]?.complete) progress.done(id);
      });
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Props para espalhar no <img>: guarda o elemento e avisa quando terminar
  return (id) => ({
    ref: (el) => {
      imgs.current[id] = el;
    },
    onLoad: () => progress?.done(id),
    onError: () => progress?.done(id),
  });
}
