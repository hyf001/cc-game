import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { Portal } from "@/pages/portal"
import "@/styles/globals.css"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Portal />
  </StrictMode>,
)
