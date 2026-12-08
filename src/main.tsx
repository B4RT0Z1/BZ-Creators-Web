import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./legal.css";
import "./portfolio.css";
import "./publications.css";

createRoot(document.getElementById("root")!).render(<App />);
