import { createRoot } from "react-dom/client"

import { LegacyGameFrame } from "@/components/game/legacy-game-frame"
import gameHtml from "@/games/ink-arena/legacy.html?raw"

createRoot(document.getElementById("root")).render(
  <LegacyGameFrame html={gameHtml} gameId="ink-arena" />,
)
