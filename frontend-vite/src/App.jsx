import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { kintsugiTheme } from "./styles/themes";

import "./styles/Tailwind/tailwind.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import AppRoutes from "./routes";
import ScrollProgressBar from "./components/ScrollTracker/ProgressBar";
import GlobalStyled from "./styles/GlobalStyled";
import Header from "./components/Header";
import WaveTransitionProvider from "./components/WaveTransition";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={kintsugiTheme}>
        <GlobalStyled />
        {/* Dentro do Router (usa useNavigate) e do Theme (overlay estilizado) */}
        <WaveTransitionProvider>
          <ScrollProgressBar />
          <Header />
          <AppRoutes />
        </WaveTransitionProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
