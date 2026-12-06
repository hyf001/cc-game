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
    description: "和七名队友搜寻武器与补给，迎战怪物并闯过 50 波擂台挑战！",
    tags: ["动作", "团队战斗"],
    href: `${basePath}games/ink-arena/`,
    theme: "arena",
  },
  {
    id: "paper-cutting",
    number: "03",
    title: "一纸生花",
    englishTitle: "PAPER CUTTING",
    description: "折一方彩纸，自由裁剪或盖下印章，再缓缓展开独一无二的对称窗花。",
    tags: ["创意", "传统文化"],
    href: `${basePath}games/paper-cutting/`,
    theme: "paper-cutting",
  },
]
