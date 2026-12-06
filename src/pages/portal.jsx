import { Bug, Gamepad2, Play, Sparkles, Star, WandSparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { games } from "@/games/catalog"

function Doodle({ className, children }) {
  return <span className={`doodle ${className ?? ""}`} aria-hidden="true">{children}</span>
}

function ToyBoxArt() {
  return (
    <div className="toy-scene" aria-label="打开的黄色游戏盒，里面装着游戏手柄和小蛇">
      <Doodle className="doodle-star"><Star fill="currentColor" /></Doodle>
      <Doodle className="doodle-spark"><Sparkles /></Doodle>
      <Doodle className="doodle-dot">●</Doodle>
      <div className="toy-lid"><span>MADE BY 虫虫</span></div>
      <div className="toy-snake" aria-hidden="true">
        <i /><i /><i /><i /><i className="snake-head"><b /><b /></i>
      </div>
      <div className="toy-controller" aria-hidden="true">
        <Gamepad2 strokeWidth={2.6} />
      </div>
      <div className="toy-box">
        <span className="box-star">★</span>
        <strong>PLAY!</strong>
        <span className="box-tape" />
      </div>
      <span className="toy-shadow" />
    </div>
  )
}

function SnakeArt() {
  return (
    <div className="game-art snake-art" aria-hidden="true">
      <span className="pixel-grid" />
      <span className="energy e1" /><span className="energy e2" /><span className="energy e3" />
      <div className="neon-snake">
        <i /><i /><i /><i /><i /><i className="head"><b /><b /></i>
      </div>
      <span className="scanline" />
    </div>
  )
}

function ArenaArt() {
  return (
    <div className="game-art arena-art" aria-hidden="true">
      <span className="arena-sun" />
      <span className="platform p1" /><span className="platform p2" />
      <div className="stick fighter-one"><i className="head" /><i className="body" /><i className="arm a1" /><i className="arm a2" /><i className="leg l1" /><i className="leg l2" /></div>
      <div className="stick fighter-two"><i className="head" /><i className="body" /><i className="arm a1" /><i className="arm a2" /><i className="leg l1" /><i className="leg l2" /></div>
      <span className="impact">✦</span>
    </div>
  )
}

function PaperCuttingArt() {
  return (
    <div className="game-art paper-cutting-art" aria-hidden="true">
      <span className="paper-grain" />
      <span className="paper-sheet paper-sheet-back" />
      <span className="paper-sheet paper-sheet-front"><i>花</i></span>
      <span className="paper-scissors">✂</span>
      <span className="paper-scrap scrap-one">◆</span>
      <span className="paper-scrap scrap-two">✦</span>
    </div>
  )
}

function GameCard({ game, index }) {
  const art = {
    snake: <SnakeArt />,
    arena: <ArenaArt />,
    "paper-cutting": <PaperCuttingArt />,
  }[game.theme]
  return (
    <Card className={`game-card game-card-${game.theme}`} style={{ "--card-index": index }}>
      <a href={game.href} className="card-link" aria-label={`开始玩${game.title}`} />
      <div className="game-number">GAME {game.number}</div>
      {art}
      <CardHeader>
        <p className="game-english">{game.englishTitle}</p>
        <CardTitle>{game.title}</CardTitle>
        <CardDescription>{game.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {game.tags.map((tag) => <Badge key={tag} variant="outline">{tag}</Badge>)}
      </CardContent>
      <CardFooter>
        <Button asChild className="relative z-10 w-full sm:w-auto">
          <a href={game.href}><Play fill="currentColor" />开始玩</a>
        </Button>
      </CardFooter>
    </Card>
  )
}

export function Portal() {
  const homeHref = import.meta.env.BASE_URL

  return (
    <main className="portal-shell">
      <header className="site-header page-width">
        <a href={homeHref} className="brand" aria-label="虫虫的游戏盒首页">
          <span className="brand-bug"><Bug /></span>
          <span><strong>虫虫的游戏盒</strong><small>CHONGCHONG&apos;S GAME BOX</small></span>
        </a>
        <nav aria-label="主导航">
          <Badge variant="outline" className="game-count">{games.length} 个游戏</Badge>
          <Button asChild variant="ghost" size="sm"><a href="#games">看看游戏</a></Button>
        </nav>
      </header>

      <section className="hero page-width">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles /> 嗨！欢迎打开</div>
          <h1>虫虫的<br /><span>游戏盒</span></h1>
          <p>虫虫做的游戏，都装在这里。<br />挑一个喜欢的，马上开始玩吧！</p>
          <div className="hero-actions">
            <Button asChild size="lg"><a href="#games"><Gamepad2 />选一个游戏</a></Button>
            <span>目前收录 {games.length} 个游戏<br />还会继续增加……</span>
          </div>
        </div>
        <ToyBoxArt />
      </section>

      <section id="games" className="games-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><WandSparkles /> 打开就能玩</span>
              <h2>今天玩什么？</h2>
              <p>每一个都是虫虫亲手做的小世界。</p>
            </div>
            <span className="scribble" aria-hidden="true">挑一个！</span>
          </div>

          <div className="game-grid">
            {games.map((game, index) => <GameCard game={game} index={index} key={game.id} />)}
            <Card className="coming-card">
              <div className="bubble-row" aria-hidden="true"><i /><i /><i /></div>
              <span className="pencil">✎</span>
              <h3>下一个游戏</h3>
              <p>正在虫虫的脑袋里<br />冒泡泡……</p>
            </Card>
          </div>
        </div>
      </section>

      <footer className="page-width site-footer">
        <p><Sparkles /> 用好奇心制造 · 虫虫的游戏盒</p>
        <div className="sleeping-bug" aria-label="一只睡觉的小虫"><Bug /><span>z Z</span></div>
      </footer>
    </main>
  )
}
