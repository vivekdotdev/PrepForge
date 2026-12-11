import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Demo from "../src/features/demo/Demo.jsx";
import "../src/style.scss";

createRoot(document.getElementById("root")).render(
  <StrictMode><Demo standalone /></StrictMode>,
);
