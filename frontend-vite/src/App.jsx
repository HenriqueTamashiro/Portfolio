import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { ColorModeProvider, useColorMode } from "./styles/colorMode";

import "./styles/Tailwind/tailwind.css";
import AppRoutes from "./routes";
import ScrollProgressBar from "./components/ScrollTracker/ProgressBar";
import GlobalStyled from "./styles/GlobalStyled";
import Header from "./components/Header";
import WaveTransitionProvider from "./components/WaveTransition";

/* Lê o modo (claro/escuro) e entrega o tema correspondente aos styled-components */
function ThemedApp() {
  const { theme } = useColorMode();

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyled />
      {/* Dentro do Router (usa useNavigate) e do Theme (overlay estilizado) */}
      <WaveTransitionProvider>
        <ScrollProgressBar />
        <Header />
        <AppRoutes />
      </WaveTransitionProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ColorModeProvider>
        <ThemedApp />
      </ColorModeProvider>
    </BrowserRouter>
  );
}

export default App;
