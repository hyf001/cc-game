import { createRoot } from "react-dom/client"

import { LegacyGameFrame } from "@/components/game/legacy-game-frame"
import gameHtml from "../../snake/snake.html?raw"

createRoot(document.getElementById("root")).render(
  <LegacyGameFrame html={gameHtml} gameId="snake" />,
)
