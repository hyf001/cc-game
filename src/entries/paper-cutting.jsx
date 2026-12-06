import { createRoot } from "react-dom/client"

import { LegacyGameFrame } from "@/components/game/legacy-game-frame"
import gameHtml from "@/games/paper-cutting/legacy.html?raw"

createRoot(document.getElementById("root")).render(
  <LegacyGameFrame html={gameHtml} gameId="paper-cutting" />,
)
