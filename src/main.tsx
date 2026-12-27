import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { App } from "./App";
import { initializePortfolio } from "./engine/portfolio.js";
import "./styles/portfolio.css";

const root = createRoot(document.getElementById("root")!);
flushSync(() => root.render(<App />));
initializePortfolio();
import "./styles/refinement.css";
