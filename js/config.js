export const TILE = 16;

export const ASSET_PATHS = {
  room: "./assets/room.png",
  rug: "./assets/rug.png",
  parol: "./assets/parol.png",
  catTree: "./assets/cat-tree.png",
  fireplace: "./assets/fireplace.png",
  fireplaceAnim: "./assets/fireplace-anim.png",
  tree: "./assets/tree.png",
  treeAnim: "./assets/tree-anim.png",
  table: "./assets/cocoa-table.png",
  foodTable: "./assets/food-table.png",
  bedsideDrawer: "./assets/bedside-drawer.png",
  giftClosed: "./assets/gift-closed.png",
  giftOpen: "./assets/gift-open.png",
  indicator: "./assets/indicator-gift.png",
  meyme: "./assets/meyme.png",
  santa: "./assets/santa.png",
  reshi: "./assets/reshi.png",
  siopao: "./assets/siopao.png",
  siopaoRest: "./assets/siopao-rest.png",
  achi: "./assets/achi.png",
  achiRest: "./assets/achi-rest.png",
  jiji: "./assets/jiji.png",
  jijiRest: "./assets/jiji-rest.png",
  jijiYawn: "./assets/jiji-yawn.png",
  santaPortrait: "./assets/santa-portrait.png",
  reshiPortrait: "./assets/reshi-portrait.png",
  siopaoPortrait: "./assets/siopao-portrait.png",
  achiPortrait: "./assets/achi-portrait.png",
  jijiPortrait: "./assets/jiji-portrait.png"
};

export const CONFIG = {
  room: {
    left: 36,
    right: 444,
    top: 168,
    bottom: 258
  },
  layout: {
    rug: { x: 184, y: 194, w: 120, h: 52 },
    parol: { x: 228, y: 20, w: 32, h: 38, animCols: 4, animRows: 1, animFps: 6 },
    tree: { x: 88, y: 84, w: 78, h: 106, sortY: 176, animCols: 4, animRows: 1, animFps: 5 },
    fireplace: { x: 328, y: 72, w: 124, h: 86, sortY: 156, animCols: 4, animRows: 1, animFps: 8 },
    catTree: { x: 410, y: 220, w: 52, h: 64, sortY: 254 },
    table: { x: 364, y: 172, w: 56, h: 34, sortY: 232 },
    foodTable: { x: 20, y: 244, w: 112, h: 42, sortY: 252 },
    bedsideDrawer: {
      x: 20,
      y: 115,
      w: 44,
      h: 44,
      sortY: 168,
      animCols: 3,
      animRows: 1
    }
  },
  gift: {
    tileX: 244,
    tileY: 218,
    w: 24,
    h: 24,
    title: "Reshi's Surprise",
    message: "Surprise, Meyme! Reshi popped out of the gift with Siopao, Achi, and Jiji right behind him."
  },
  bedsideDrawer: {
    tileX: 58,
    tileY: 174,
    title: "Reshi's Note",
    lockedMessage: "A cozy bedside drawer. Talk to Reshi first and see what he has to say.",
    noteMessage:
      "Merry Christmas, baby!\n\n" +
      "I just want to tell you that I'm really happy, like, super happy, that you came into my life. " +
      "In fact, this has to be one of my happiest Christmas celebrations because of you. " +
      "It's very difficult to ask for or even think of a gift when somebody asks me, but right now, I can just say na ikaw akong gusto na gift, and yes, nabigay yun sa'kin.\n\n" +
      "There's so much I want to tell you right now, and I want to spend time with you, especially pag Christmas. " +
      "I promise we'll be spending lots of holidays together. " +
      "You've been my source of inspiration in 2026, and now that New Year's coming, you'll be my 2027 as well.\n\n" +
      "I miss you. Merry Christmas, and mwaaa!"
  },
  player: {
    x: 244,
    y: 226,
    speed: 92,
    drawW: 26,
    drawH: 34,
    sheetCols: 4,
    sheetRows: 4
  },
  santa: {
    x: 196,
    y: 174,
    speed: 20,
    wanderRadius: 18,
    pauseMin: 1.8,
    pauseMax: 3.4,
    drawW: 30,
    drawH: 38,
    sheetCols: 4,
    sheetRows: 4,
    titleBeforeOpen: "Santa",
    messageBeforeOpen:
      "Ho, ho, ho, Meyme! So glad you're here. Take a breath, enjoy the warmth, and open the gift on the rug whenever you're ready.",
    titleAfterOpen: "Santa",
    messageAfterOpen:
      "Looks like Reshi, Siopao, Achi, and even Jiji all wanted to celebrate with you!"
  },
  reshi: {
    x: 268,
    y: 214,
    speed: 26,
    wanderRadius: 24,
    pauseMin: 1.4,
    pauseMax: 3.0,
    drawW: 26,
    drawH: 34,
    sheetCols: 4,
    sheetRows: 4,
    title: "Reshi",
    message:
      "Merry Christmas, Meyme! I tucked a long note for you inside the bedside drawer by the edge of the room. Go open it whenever you're ready."
  },
  siopao: {
    x: 386,
    y: 172,
    entryX: 444,
    entryY: 224,
    restX: 386,
    restY: 172,
    restChance: 0.35,
    restDuration: 6.0,
    restW: 28,
    restH: 22,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    speed: 34,
    rushSpeed: 135,
    wanderRadius: 28,
    pauseMin: 1.2,
    pauseMax: 2.6,
    drawW: 24,
    drawH: 24,
    sheetCols: 4,
    sheetRows: 4,
    title: "Siopao",
    message: "Woof! Siopao wags his tail so hard his whole body bounces."
  },
  achi: {
    x: 224,
    y: 252,
    entryX: 36,
    entryY: 236,
    restX: 242,
    restY: 248,
    restChance: 0.18,
    restDuration: 4.5,
    restW: 28,
    restH: 22,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    speed: 44,
    rushSpeed: 145,
    wanderRadius: 34,
    pauseMin: 1.0,
    pauseMax: 2.2,
    drawW: 24,
    drawH: 24,
    sheetCols: 4,
    sheetRows: 4,
    title: "Achi",
    message: "Yip! Achi spins in a happy circle and drops a festive squeaky toy by your boots."
  },
  jiji: {
    x: 426,
    y: 228,
    entryX: 440,
    entryY: 228,
    exitX: 384,
    exitY: 232,
    treeX: 426,
    treeY: 228,
    treeW: 24,
    treeH: 24,
    treeOffsetY: -16,
    climbChance: 0.3,
    climbDuration: 5.0,
    climbCooldown: 14,
    restChance: 0.22,
    restDuration: 5.0,
    restW: 26,
    restH: 20,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    yawnChance: 0.24,
    yawnDuration: 2.2,
    yawnCols: 4,
    yawnRows: 1,
    yawnFps: 5,
    yawnFrame: 0,
    speed: 30,
    rushSpeed: 125,
    wanderRadius: 26,
    pauseMin: 1.4,
    pauseMax: 2.8,
    drawW: 22,
    drawH: 22,
    sheetCols: 4,
    sheetRows: 4,
    title: "Jiji",
    message: "Mrrp! Jiji blinks slowly and rubs against your ankles."
  },
  decorNotes: {
    tree: {
      title: "Christmas Tree",
      message: "Warm fairy lights glow softly over every ornament."
    },
    fireplace: {
      title: "Fireplace",
      message: "Crackling embers keep the whole room cozy."
    },
    table: {
      title: "Cocoa Table",
      message: "Steaming mugs and treats waiting below the fireplace."
    },
    foodTable: {
      title: "Feast Table",
      message: "Holiday dishes laid out for everyone."
    }
  }
};

export const COLLIDERS = [
  { x: 20, y: 141, w: 44, h: 20 },   // bedsideDrawer (base)
  { x: 94, y: 166, w: 66, h: 28 },   // tree (trunk/base)
  { x: 332, y: 138, w: 116, h: 26 }, // fireplace (hearth)
  { x: 364, y: 182, w: 56, h: 24 },  // table / cocoaTable
  { x: 20, y: 258, w: 112, h: 28 },  // foodTable (updated from y: 244)
  { x: 410, y: 252, w: 52, h: 32 }   // catTree
];