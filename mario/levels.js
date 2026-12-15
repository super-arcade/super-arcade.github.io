const SKINS = {
  mario:   { hat: "#e52521", shirt: "#e52521", overalls: "#0044cc", face: "#ffcc99", shoes: "#4a2500" },
  luigi:   { hat: "#00a800", shirt: "#00a800", overalls: "#003399", face: "#ffcc99", shoes: "#4a2500" },
  wario:   { hat: "#ffd700", shirt: "#ffd700", overalls: "#6a0dad", face: "#ffcc99", shoes: "#1e7e34" },
  waluigi: { hat: "#5b2c6f", shirt: "#5b2c6f", overalls: "#1c1c28", face: "#ffcc99", shoes: "#d35400" },
  fire:    { hat: "#ffffff", shirt: "#ffffff", overalls: "#e52521", face: "#ffcc99", shoes: "#4a2500" },
  ninja:   { hat: "#1a1a1a", shirt: "#222222", overalls: "#8b0000", face: "#d2b48c", shoes: "#000000" }
};

const THEMES = {
  day:    { sky: "#5c94fc", ground: "#c84c0c", top: "#00a800", hill: "#2e8b57", accent: "#ffffff" },
  cave:   { sky: "#141829", ground: "#3b4252", top: "#5e81ac", hill: "#24293e", accent: "#88c0d0" },
  sunset: { sky: "#ff7e5f", ground: "#6b3e26", top: "#f39c12", hill: "#c0392b", accent: "#ffeaa7" },
  castle: { sky: "#1a0505", ground: "#4a4a4a", top: "#7f8c8d", hill: "#2c0707", accent: "#ff4500" }
};

const LEVELS = [
  { name: "1-1", theme: "day", flagX: 2900,
    platforms: [
      { x: 0, y: 410, w: 950, h: 50, t: "ground" }, { x: 1080, y: 410, w: 900, h: 50, t: "ground" },
      { x: 2100, y: 410, w: 1050, h: 50, t: "ground" }, { x: 450, y: 340, w: 55, h: 70, t: "pipe", warp: true },
      { x: 780, y: 300, w: 55, h: 110, t: "pipe" }, { x: 1620, y: 320, w: 55, h: 90, t: "pipe", warp: true },
      { x: 250, y: 280, w: 120, h: 30, t: "brick" }, { x: 1220, y: 270, w: 150, h: 30, t: "brick" },
      { x: 2550, y: 370, w: 40, h: 40, t: "stone" }, { x: 2590, y: 330, w: 40, h: 80, t: "stone" },
      { x: 2630, y: 290, w: 40, h: 120, t: "stone" }, { x: 2670, y: 250, w: 40, h: 160, t: "stone" }
    ],
    movers: [{ x: 960, y: 330, w: 90, h: 18, vx: 1.5, vy: 0, minX: 950, maxX: 1060, minY: 330, maxY: 330 }],
    blocks: [
      { x: 295, y: 280, w: 30, h: 30, item: "mushroom", active: true }, { x: 620, y: 260, w: 30, h: 30, item: "coin", active: true },
      { x: 1280, y: 270, w: 30, h: 30, item: "flower", active: true }, { x: 2250, y: 280, w: 30, h: 30, item: "coin", active: true }
    ],
    coins: [{ x: 265, y: 230 }, { x: 300, y: 230 }, { x: 335, y: 230 }, { x: 1450, y: 220 }, { x: 2200, y: 340 }],
    enemies: [
      { x: 600, y: 378, vx: -1.5, minX: 520, maxX: 740, type: "goomba" },
      { x: 1350, y: 378, vx: -2, minX: 1120, maxX: 1580, type: "goomba" },
      { x: 2350, y: 378, vx: -2.2, minX: 2150, maxX: 2500, type: "spiky" }
    ]
  },
  { name: "1-2", theme: "day", flagX: 3050,
    platforms: [
      { x: 0, y: 410, w: 600, h: 50, t: "ground" }, { x: 1250, y: 410, w: 750, h: 50, t: "ground" },
      { x: 2450, y: 410, w: 800, h: 50, t: "ground" }, { x: 320, y: 310, w: 55, h: 100, t: "pipe", warp: true },
      { x: 480, y: 270, w: 55, h: 140, t: "pipe", warp: true }, { x: 1750, y: 280, w: 55, h: 130, t: "pipe", warp: true },
      { x: 2650, y: 330, w: 120, h: 80, t: "stone" }, { x: 2770, y: 250, w: 80, h: 160, t: "stone" }
    ],
    movers: [
      { x: 650, y: 330, w: 100, h: 18, vx: 2.2, vy: 0, minX: 620, maxX: 850, minY: 330, maxY: 330 },
      { x: 980, y: 280, w: 100, h: 18, vx: 2.2, vy: 0, minX: 960, maxX: 1180, minY: 280, maxY: 280 },
      { x: 2050, y: 350, w: 110, h: 18, vx: 2.5, vy: 0, minX: 2020, maxX: 2320, minY: 350, maxY: 350 }
    ],
    blocks: [{ x: 180, y: 280, w: 30, h: 30, item: "mushroom", active: true }, { x: 1580, y: 250, w: 30, h: 30, item: "flower", active: true }],
    coins: [{ x: 720, y: 270 }, { x: 1050, y: 220 }, { x: 2150, y: 280 }, { x: 2250, y: 280 }],
    enemies: [{ x: 1350, y: 378, vx: -2, minX: 1260, maxX: 1420, type: "goomba" }, { x: 1600, y: 378, vx: 2, minX: 1520, maxX: 1720, type: "spiky" }]
  },
  { name: "2-1", theme: "cave", flagX: 2950,
    platforms: [
      { x: 0, y: 410, w: 800, h: 50, t: "ground" }, { x: 950, y: 410, w: 850, h: 50, t: "ground" },
      { x: 2150, y: 410, w: 1000, h: 50, t: "ground" }, { x: 240, y: 290, w: 180, h: 30, t: "brick" },
      { x: 520, y: 210, w: 180, h: 30, t: "brick" }, { x: 1100, y: 300, w: 150, h: 30, t: "brick" },
      { x: 1580, y: 320, w: 55, h: 90, t: "pipe", warp: true }, { x: 2550, y: 290, w: 120, h: 120, t: "stone" }
    ],
    movers: [
      { x: 1850, y: 360, w: 95, h: 18, vx: 0, vy: -2, minX: 1850, maxX: 1850, minY: 180, maxY: 370 },
      { x: 1990, y: 200, w: 95, h: 18, vx: 0, vy: 2, minX: 1990, maxX: 1990, minY: 180, maxY: 370 }
    ],
    blocks: [{ x: 315, y: 290, w: 30, h: 30, item: "mushroom", active: true }, { x: 600, y: 210, w: 30, h: 30, item: "flower", active: true }],
    coins: [{ x: 550, y: 160 }, { x: 1140, y: 250 }, { x: 1880, y: 140 }, { x: 2300, y: 350 }],
    enemies: [{ x: 450, y: 378, vx: -2.2, minX: 200, maxX: 760, type: "goomba" }, { x: 1250, y: 378, vx: -2.5, minX: 980, maxX: 1540, type: "spiky" }]
  },
  { name: "2-2", theme: "cave", flagX: 3100,
    platforms: [
      { x: 0, y: 410, w: 500, h: 50, t: "ground" }, { x: 1400, y: 410, w: 600, h: 50, t: "ground" },
      { x: 2600, y: 410, w: 700, h: 50, t: "ground" }, { x: 150, y: 280, w: 120, h: 30, t: "brick" },
      { x: 1650, y: 310, w: 55, h: 100, t: "pipe", warp: true }, { x: 2750, y: 270, w: 100, h: 140, t: "stone" }
    ],
    movers: [
      { x: 550, y: 350, w: 100, h: 18, vx: 2.5, vy: 0, minX: 530, maxX: 780, minY: 350, maxY: 350 },
      { x: 920, y: 290, w: 100, h: 18, vx: 0, vy: -2.2, minX: 920, maxX: 920, minY: 170, maxY: 360 },
      { x: 1100, y: 220, w: 110, h: 18, vx: 2.5, vy: 0, minX: 1080, maxX: 1320, minY: 220, maxY: 220 },
      { x: 2080, y: 330, w: 110, h: 18, vx: 3, vy: 0, minX: 2050, maxX: 2450, minY: 330, maxY: 330 }
    ],
    blocks: [{ x: 195, y: 280, w: 30, h: 30, item: "flower", active: true }, { x: 1520, y: 270, w: 30, h: 30, item: "mushroom", active: true }],
    coins: [{ x: 650, y: 290 }, { x: 950, y: 130 }, { x: 1200, y: 160 }, { x: 2250, y: 260 }],
    enemies: [{ x: 1550, y: 378, vx: -2.4, minX: 1420, maxX: 1620, type: "spiky" }, { x: 1850, y: 378, vx: -2.4, minX: 1720, maxX: 1960, type: "goomba" }]
  },
  { name: "3-1", theme: "sunset", flagX: 3150,
    platforms: [
      { x: 0, y: 410, w: 550, h: 50, t: "ground" }, { x: 680, y: 340, w: 180, h: 28, t: "brick" },
      { x: 980, y: 270, w: 180, h: 28, t: "brick" }, { x: 1280, y: 200, w: 180, h: 28, t: "brick" },
      { x: 1850, y: 410, w: 500, h: 50, t: "ground" }, { x: 2050, y: 310, w: 55, h: 100, t: "pipe", warp: true },
      { x: 2750, y: 410, w: 600, h: 50, t: "ground" }, { x: 2900, y: 280, w: 90, h: 130, t: "stone" }
    ],
    movers: [
      { x: 1520, y: 240, w: 100, h: 18, vx: 2.8, vy: 0, minX: 1500, maxX: 1740, minY: 240, maxY: 240 },
      { x: 2420, y: 350, w: 100, h: 18, vx: 2.8, vy: -1.5, minX: 2400, maxX: 2640, minY: 220, maxY: 360 }
    ],
    blocks: [{ x: 350, y: 280, w: 30, h: 30, item: "mushroom", active: true }, { x: 1055, y: 270, w: 30, h: 30, item: "flower", active: true }],
    coins: [{ x: 730, y: 290 }, { x: 1330, y: 150 }, { x: 2500, y: 180 }],
    enemies: [{ x: 750, y: 308, vx: -1.8, minX: 690, maxX: 830, type: "goomba" }, { x: 1350, y: 168, vx: -2, minX: 1290, maxX: 1430, type: "spiky" }]
  },
  { name: "3-2", theme: "sunset", flagX: 3200,
    platforms: [
      { x: 0, y: 410, w: 450, h: 50, t: "ground" }, { x: 1100, y: 320, w: 220, h: 28, t: "brick" },
      { x: 1850, y: 260, w: 220, h: 28, t: "brick" }, { x: 2700, y: 410, w: 700, h: 50, t: "ground" },
      { x: 2800, y: 310, w: 55, h: 100, t: "pipe", warp: true }, { x: 2980, y: 260, w: 80, h: 150, t: "stone" }
    ],
    movers: [
      { x: 500, y: 360, w: 100, h: 18, vx: 3, vy: 0, minX: 480, maxX: 720, minY: 360, maxY: 360 },
      { x: 840, y: 320, w: 100, h: 18, vx: 3, vy: 0, minX: 820, maxX: 1020, minY: 320, maxY: 320 },
      { x: 1400, y: 300, w: 100, h: 18, vx: 3.2, vy: 0, minX: 1380, maxX: 1720, minY: 300, maxY: 300 },
      { x: 2150, y: 280, w: 110, h: 18, vx: 3.5, vy: 0, minX: 2120, maxX: 2560, minY: 280, maxY: 280 }
    ],
    blocks: [{ x: 250, y: 280, w: 30, h: 30, item: "flower", active: true }, { x: 1195, y: 320, w: 30, h: 30, item: "mushroom", active: true }],
    coins: [{ x: 600, y: 300 }, { x: 920, y: 260 }, { x: 1550, y: 230 }, { x: 2350, y: 210 }],
    enemies: [{ x: 1250, y: 288, vx: -2.2, minX: 1110, maxX: 1290, type: "spiky" }, { x: 1980, y: 228, vx: -2.5, minX: 1860, maxX: 2040, type: "goomba" }]
  },
  { name: "4-1", theme: "castle", flagX: 3250,
    platforms: [
      { x: 0, y: 410, w: 550, h: 50, t: "ground" }, { x: 700, y: 350, w: 160, h: 28, t: "stone" },
      { x: 1000, y: 290, w: 160, h: 28, t: "stone" }, { x: 1600, y: 410, w: 650, h: 50, t: "ground" },
      { x: 1850, y: 310, w: 55, h: 100, t: "pipe", warp: true }, { x: 2750, y: 410, w: 700, h: 50, t: "ground" },
      { x: 2980, y: 250, w: 90, h: 160, t: "stone" }
    ],
    movers: [
      { x: 1240, y: 310, w: 100, h: 18, vx: 3.4, vy: 0, minX: 1220, maxX: 1480, minY: 310, maxY: 310 },
      { x: 2320, y: 350, w: 105, h: 18, vx: 3.6, vy: 0, minX: 2300, maxX: 2620, minY: 350, maxY: 350 }
    ],
    blocks: [{ x: 320, y: 280, w: 30, h: 30, item: "mushroom", active: true }, { x: 1065, y: 290, w: 30, h: 30, item: "flower", active: true }],
    coins: [{ x: 750, y: 300 }, { x: 1350, y: 240 }, { x: 2000, y: 350 }, { x: 2450, y: 280 }],
    enemies: [{ x: 450, y: 378, vx: -2.8, minX: 200, maxX: 520, type: "spiky" }, { x: 1800, y: 378, vx: -3, minX: 1620, maxX: 1820, type: "spiky" }]
  },
  { name: "4-2", theme: "castle", flagX: 3400,
    platforms: [
      { x: 0, y: 410, w: 500, h: 50, t: "ground" }, { x: 1050, y: 330, w: 200, h: 28, t: "stone" },
      { x: 1750, y: 410, w: 550, h: 50, t: "ground" }, { x: 1950, y: 310, w: 55, h: 100, t: "pipe", warp: true },
      { x: 2850, y: 410, w: 750, h: 50, t: "ground" }, { x: 3050, y: 330, w: 50, h: 80, t: "stone" },
      { x: 3100, y: 260, w: 50, h: 150, t: "stone" }, { x: 3150, y: 200, w: 60, h: 210, t: "stone" }
    ],
    movers: [
      { x: 560, y: 350, w: 100, h: 18, vx: 3.5, vy: 0, minX: 540, maxX: 900, minY: 350, maxY: 350 },
      { x: 1320, y: 320, w: 100, h: 18, vx: 3.8, vy: 0, minX: 1300, maxX: 1620, minY: 320, maxY: 320 },
      { x: 2360, y: 340, w: 105, h: 18, vx: 4, vy: 0, minX: 2340, maxX: 2720, minY: 340, maxY: 340 }
    ],
    blocks: [{ x: 260, y: 280, w: 30, h: 30, item: "mushroom", active: true }, { x: 1135, y: 330, w: 30, h: 30, item: "flower", active: true }],
    coins: [{ x: 700, y: 280 }, { x: 1450, y: 250 }, { x: 2100, y: 340 }, { x: 2500, y: 270 }],
    enemies: [
      { x: 420, y: 378, vx: -3, minX: 180, maxX: 470, type: "spiky" },
      { x: 1200, y: 298, vx: -2.8, minX: 1060, maxX: 1220, type: "spiky" },
      { x: 2200, y: 378, vx: -3.5, minX: 2020, maxX: 2270, type: "spiky" }
    ]
  }
];
