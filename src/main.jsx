import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./styless.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
