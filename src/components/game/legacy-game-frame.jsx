import { useEffect, useRef, useState } from "react"
import { Bug } from "lucide-react"

const frameCss = `
  #root { width: 100%; min-height: 100vh; }
  .legacy-game-root { width: 100%; min-height: 100vh; }
  .legacy-game-host { width: 100%; min-height: 100vh; }
  .legacy-game-host.snake { display: grid; place-items: center; }
  .game-home-link {
    position: fixed; z-index: 10000; left: max(12px, env(safe-area-inset-left)); top: max(12px, env(safe-area-inset-top));
    display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 8px 13px;
    border: 2px solid #25252d; border-radius: 999px; background: #fff8e8; color: #25252d;
    box-shadow: 3px 4px 0 #25252d; font: 800 14px/1 system-ui, sans-serif; text-decoration: none;
    transition: transform .18s ease, box-shadow .18s ease;
  }
  .game-home-link:hover { transform: translateY(-2px); box-shadow: 4px 6px 0 #25252d; }
  .game-home-link:focus-visible { outline: 3px solid #59c7f2; outline-offset: 3px; }
  .game-home-link svg { width: 19px; height: 19px; }
  .legacy-error { min-height: 100vh; display: grid; place-items: center; padding: 30px; background: #fff8e8; color: #25252d; font: 700 16px/1.6 system-ui; text-align: center; }
  @media (max-width: 640px) {
    .game-home-link { min-height: 36px; padding: 7px 10px; font-size: 12px; opacity: .92; }
    .game-home-link span { display: none; }
  }
`

function splitLegacyDocument(html) {
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1])
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((match) => match[1])

  if (!body || scripts.length === 0) {
    throw new Error("游戏文件缺少可执行的页面内容")
  }

  return {
    markup: body.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ""),
    script: scripts.join("\n"),
    css: styles.join("\n"),
  }
}

export function LegacyGameFrame({ html, gameId }) {
  const hostRef = useRef(null)
  const [error, setError] = useState("")
  const homeHref = import.meta.env.BASE_URL

  useEffect(() => {
    const style = document.createElement("style")
    style.dataset.gameStyles = gameId

    try {
      const game = splitLegacyDocument(html)
      style.textContent = `${frameCss}\n${game.css}`
      document.head.append(style)
      hostRef.current.innerHTML = game.markup

      // The current games are Canvas applications. Running their controller after
      // React mounts the view keeps them independent while they are migrated module by module.
      const runGame = new Function(`${game.script}\n//# sourceURL=${gameId}-game.js`)
      runGame()
    } catch (gameError) {
      console.error(gameError)
      setError(gameError instanceof Error ? gameError.message : "游戏启动失败")
    }

    return () => {
      style.remove()
    }
  }, [gameId, html])

  if (error) {
    return <div className="legacy-error"><p>游戏暂时没有启动成功。<br />{error}</p></div>
  }

  return (
    <div className="legacy-game-root">
      <a className="game-home-link" href={homeHref} aria-label="返回虫虫的游戏盒">
        <Bug /><span>返回游戏盒</span>
      </a>
      <div ref={hostRef} className={`legacy-game-host ${gameId}`} />
    </div>
  )
}
