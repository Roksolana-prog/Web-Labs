const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let pools = [
  {
    id: 1,
    address: "Басейн «Спартак» (вул. Стрийська, 202)",
    description: "Великий басейн на 8 доріжок для спортивних тренувань.",
    waterVolume: 500000,
    maxVisitors: 75,
    type: "Sport",
    imageUrl:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    address: "Аква-клуб «Динамо» (вул. Княгині Ольги, 114)",
    description: "Басейн з гідромасажем та терапевтичними зонами.",
    waterVolume: 320000,
    maxVisitors: 35,
    type: "Wellness",
    imageUrl:
      "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    address: "Спорткомплекс «Науковий» (вул. Наукова, 7)",
    description: "Олімпійський стандарт з доріжками 50м.",
    waterVolume: 850000,
    maxVisitors: 90,
    type: "Sport",
    imageUrl:
      "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=500&auto=format&fit=crop&q=60",
  },
];

function logCurrentData(action) {
  console.log(`\n================== [ ${action} ] ==================`);
  console.table(
    pools.map((p) => ({
      ID: p.id,
      Назва: p.address.slice(0, 30),
      "Об'єм (л)": p.waterVolume,
      Відвідувачі: p.maxVisitors,
      Тип: p.type,
    })),
  );
  console.log(`Усього записів на сервері: ${pools.length}\n`);
}

/// 1. GET /pools — отримання списку з пошуком та сортуванням на бекенді
app.get("/pools", (req, res) => {
  const searchQuery = req.query.search
    ? String(req.query.search).toLowerCase().trim()
    : "";
  const sortBy = req.query.sort ? String(req.query.sort) : "";

  let result = [...pools];

  if (searchQuery) {
    result = result.filter((p) => {
      const searchableText = [
        p.address,
        p.description,
        p.type,
        String(p.maxVisitors),
        String(p.waterVolume),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchQuery);
    });
  }

  if (sortBy === "capacity_desc") {
    result.sort((a, b) => Number(b.maxVisitors) - Number(a.maxVisitors));
  }

  logCurrentData(
    `GET /pools (search="${searchQuery}", sort="${sortBy || "none"}")`,
  );
  res.json(result);
});

app.get("/pools/total-volume", (req, res) => {
  const searchQuery = req.query.search
    ? String(req.query.search).toLowerCase().trim()
    : "";

  let targetPools = [...pools];

  if (searchQuery) {
    targetPools = targetPools.filter((p) => {
      const searchableText = [
        p.address,
        p.description,
        p.type,
        String(p.maxVisitors),
        String(p.waterVolume),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchQuery);
    });
  }

  const totalVolume = targetPools.reduce(
    (sum, p) => sum + Number(p.waterVolume || 0),
    0,
  );

  console.log(`\n💧 Підраховано загальний об'єм на сервері: ${totalVolume} л`);
  res.json({ totalVolume });
});

// 2. GET /pools/:id
app.get("/pools/:id", (req, res) => {
  const poolId = Number(req.params.id);
  const pool = pools.find((p) => p.id === poolId);
  if (pool) {
    console.log(`\n[GET /pools/${poolId}] Перегляд басейну: ${pool.address}`);
    res.json(pool);
  } else {
    res.status(404).json({ error: "Not found" });
  }
});

// 3. POST /pools
app.post("/pools", (req, res) => {
  const data = req.body || {};
  const newId = pools.length > 0 ? Math.max(...pools.map((p) => p.id)) + 1 : 1;
  const newPool = {
    id: newId,
    address: data.address || "Новий басейн",
    description: data.description || "",
    waterVolume: Number(data.waterVolume) || 0,
    maxVisitors: Number(data.maxVisitors) || 0,
    type: data.type || "Sport",
    imageUrl:
      data.imageUrl ||
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&auto=format&fit=crop&q=60",
  };
  pools.push(newPool);

  logCurrentData(`POST /pools — Додано новий басейн (ID: ${newId})`);
  res.status(201).json(newPool);
});

// 4. PUT /pools/:id — редагування басейну
app.put("/pools/:id", (req, res) => {
  const poolId = Number(req.params.id);
  const idx = pools.findIndex((p) => p.id === poolId);
  if (idx === -1) return res.status(404).json({ error: "Not found" });

  pools[idx] = {
    ...pools[idx],
    ...req.body,
    id: poolId,
    waterVolume: Number(req.body.waterVolume ?? pools[idx].waterVolume),
    maxVisitors: Number(req.body.maxVisitors ?? pools[idx].maxVisitors),
  };

  logCurrentData(`PUT /pools/${poolId} — Відредаговано басейн`);
  res.json(pools[idx]);
});

// 5. DELETE
app.delete("/pools/:id", (req, res) => {
  const poolId = Number(req.params.id);
  pools = pools.filter((p) => p.id !== poolId);

  logCurrentData(`DELETE /pools/${poolId} — Видалено басейн`);
  res.json({ message: "Deleted" });
});

// Запуск сервера
const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(
    `\n🚀 Node.js сервер успішно запущено на http://127.0.0.1:${PORT}`,
  );
  logCurrentData("Початковий стан даних");
});

server.keepAliveTimeout = 60000;
