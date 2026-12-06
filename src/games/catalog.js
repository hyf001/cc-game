const basePath = import.meta.env.BASE_URL

export const games = [
  {
    id: "snake",
    number: "01",
    title: "霓虹贪吃蛇",
    englishTitle: "NEON SNAKE",
    description: "吃掉彩色能量，让小蛇越变越长。别撞到墙，也别撞到自己！",
    tags: ["反应力", "无限挑战"],
    href: `${basePath}games/snake/`,
    theme: "snake",
  },
  {
    id: "ink-arena",
    number: "02",
    title: "墨色擂台",
    englishTitle: "INK ARENA",
    description: "和五名队友一起迎战怪物，闯过一波又一波的擂台挑战！",
    tags: ["动作", "团队战斗"],
    href: `${basePath}games/ink-arena/`,
    theme: "arena",
  },
]
