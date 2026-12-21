import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const objects = {
  house: {
    name: "дом",
    parts: [
      [0, 2, 0, 5, 4, 5, "#d5a66b"],
      [0, 4.5, 0, 5.8, 1, 5.8, "#873e32"],
      [0, 1, 2.55, 1, 2, 0.2, "#573526"],
      [-1.4, 2.5, 2.6, 1, 1, 0.2, "#75c9ed"],
      [1.4, 2.5, 2.6, 1, 1, 0.2, "#75c9ed"]
    ]
  },

  tree: {
    name: "дерево",
    parts: [
      [0, 1.5, 0, 0.7, 3, 0.7, "#754323"],
      [0, 4, 0, 3.5, 3.5, 3.5, "#287c38"],
      [0, 5.5, 0, 2.5, 2, 2.5, "#399b42"]
    ]
  },

  car: {
    name: "машина",
    parts: [
      [0, 0.7, 0, 4, 0.8, 2, "#d92d2d"],
      [0, 1.5, 0, 2.2, 0.9, 1.7, "#b9e3ed"],
      [-1.2, 0.3, 0.9, 0.7, 0.7, 0.3, "#222222"],
      [1.2, 0.3, 0.9, 0.7, 0.7, 0.3, "#222222"],
      [-1.2, 0.3, -0.9, 0.7, 0.7, 0.3, "#222222"],
      [1.2, 0.3, -0.9, 0.7, 0.7, 0.3, "#222222"]
    ]
  },

  dragon: {
    name: "дракон",
    parts: [
      [0, 1.5, 0, 2, 1.5, 3, "#287b42"],
      [0, 2, 1.8, 1.2, 1.2, 1.2, "#287b42"],
      [0, 2.7, 2.4, 1.4, 0.5, 0.8, "#287b42"],
      [0, 1.5, -2, 0.6, 0.6, 2.5, "#287b42"],
      [-1.5, 2, 0, 2, 0.2, 2.5, "#398fbd"],
      [1.5, 2, 0, 2, 0.2, 2.5, "#398fbd"],
      [-0.7, 0.5, 0.8, 0.5, 1, 0.5, "#287b42"],
      [0.7, 0.5, 0.8, 0.5, 1, 0.5, "#287b42"]
    ]
  },

  castle: {
    name: "замок",
    parts: [
      [0, 2, 0, 8, 4, 8, "#aaa49a"],
      [-3, 4, -3, 2, 8, 2, "#8d8985"],
      [3, 4, -3, 2, 8, 2, "#8d8985"],
      [-3, 4, 3, 2, 8, 2, "#8d8985"],
      [3, 4, 3, 2, 8, 2, "#8d8985"],
      [0, 5, -3, 3, 3, 1, "#b5b0a7"]
    ]
  }
};

const commands = [
  { words: ["убери всё", "удали всё", "очисти мир"], op: "clear" },
  { words: ["ночь", "сделай темно", "темнота"], op: "night" },
  { words: ["день", "сделай светло"], op: "day" },
  { words: ["дождь", "пусть идёт дождь"], op: "rain" },
  { words: ["снег", "пусть идёт снег"], op: "snow" },
  { words: ["летаю", "дай полёт", "режим полёта"], op: "fly" },
  { words: ["землетрясение", "трясение"], op: "quake" },
  { words: ["остров", "создай остров"], op: "island" },
  { words: ["замок", "крепость"], op: "castle" }
];

const aliases = [
  { words: ["дом", "здание", "хижина"], key: "house" },
  { words: ["дерево", "ёлка", "сосна"], key: "tree" },
  { words: ["машина", "автомобиль", "авто"], key: "car" },
  { words: ["дракон", "ящер"], key: "dragon" },
  { words: ["замок", "крепость"], key: "castle" }
];

app.post("/api/wish", (req, res) => {
  const wish = String(req.body?.wish || "").trim().toLowerCase();

  if (!wish) {
    return res.status(400).json({ error: "Напиши желание." });
  }

  if (wish.length > 140) {
    return res.status(400).json({ error: "Максимум 140 символов." });
  }

  const command = commands.find(c =>
    c.words.some(word => wish.includes(word))
  );

  if (command) {
    return res.json({
      result: {
        name: command.op,
        parts: [],
        count: 1,
        spread: 8,
        anim: null,
        speed: 1,
        jump: 1,
        gravity: 1,
        sky: null,
        remove: command.op === "clear" ? "all" : null,
        op: command.op,
        off: false,
        at: null
      }
    });
  }

  const match = aliases.find(a =>
    a.words.some(word => wish.includes(word))
  );

  if (!match) {
    return res.json({
      result: {
        name: "подарок",
        parts: [
          [0, 1, 0, 2, 2, 2, "#d9a441"],
          [0, 2, 0, 2.3, 0.3, 2.3, "#f1d36b"]
        ],
        count: 1,
        spread: 8,
        anim: null,
        speed: 1,
        jump: 1,
        gravity: 1,
        sky: null,
        remove: null,
        op: "ai",
        off: false,
        at: null
      }
    });
  }

  const object = objects[match.key];

  return res.json({
    result: {
      name: object.name,
      parts: object.parts,
      count: 1,
      spread: 8,
      anim: match.key === "dragon" ? "wander" : null,
      speed: 1,
      jump: 1,
      gravity: 1,
      sky: null,
      remove: null,
      op: "ai",
      off: false,
      at: null
    }
  });
});

const port = Number(process.env.PORT || 3000);

app.listen(port, "0.0.0.0", () => {
  console.log("The Writer работает без API!");
});
