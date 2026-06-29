import React from "react";
import App from "./App";
import { createRoot } from "react-dom/client";
import "../public/tailwind.css";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
