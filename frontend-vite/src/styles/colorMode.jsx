import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { kintsugiTheme, kintsugiDarkTheme } from "./themes";

/*
 * Modo claro/escuro.
 *
 *   1ª visita  → segue o sistema (prefers-color-scheme)
 *   clicou     → a escolha fica salva no localStorage e vale nas próximas
 *
 * O index.html tem um script que pinta o fundo certo ANTES do React carregar
 * (evita um "flash" de papel claro para quem usa o modo escuro). As chaves
 * "color-mode" e as cores de fundo precisam bater com aquele script.
 */
const STORAGE_KEY = "color-mode";

const ColorModeContext = createContext({ mode: "light", toggle: () => {} });

function initialMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // localStorage bloqueado (modo privado restrito): segue o sistema
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ColorModeProvider({ children }) {
  const [mode, setMode] = useState(initialMode);
  const theme = mode === "dark" ? kintsugiDarkTheme : kintsugiTheme;

  // Reflete o modo fora do React: barras de rolagem/inputs nativos
  // (color-scheme) e a cor da barra do navegador no celular (theme-color)
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.colorMode = mode;
    root.style.colorScheme = mode;
    root.style.background = theme.palette.paper;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.palette.paper);
  }, [mode, theme]);

  const toggle = useCallback(() => {
    setMode((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // sem persistência: vale só nesta visita
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ mode, theme, toggle }), [mode, theme, toggle]);

  return (
    <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useColorMode = () => useContext(ColorModeContext);
