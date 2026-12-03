import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/fonts.css"; // antes do App: fontes entram no CSS principal
import App from "./App.jsx";

/*
 * O <Provider store={store}> do Redux saiu: nenhum componente usava
 * useSelector/useDispatch, e o Redux Toolkit + react-redux pesavam no JS
 * inicial. A pasta src/store continua no projeto caso volte a ser usada.
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
