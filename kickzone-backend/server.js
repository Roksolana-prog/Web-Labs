const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

const sneakers = [
  {
    id: 1,
    title: "Nike Air Max Pulse",
    brand: "Nike",
    price: 4500,
    size: 42,
    sizes: [40, 41, 42, 43, 44],
    color: "Core Black",
    colors: ["Core Black", "Cloud White", "Solar Green"],
    image: "/images/nike-air-max-pulse.jpg",
    description:
      "Легендарні кросівки з видимою повітряною подушкою Air для максимальної амортизації.",
  },
  {
    id: 2,
    title: "Adidas Ultraboost Light",
    brand: "Adidas",
    price: 5200,
    size: 43,
    sizes: [40, 41, 42, 43, 44],
    color: "White/Black",
    colors: ["White/Black", "Black/Green", "Triple Black"],
    image: "/images/adidas-ultraboost-light.jpg",
    description:
      "Бігові кросівки з технологією повернення енергії Boost та дихаючим верхом.",
  },
  {
    id: 3,
    title: "New Balance 550",
    brand: "New Balance",
    price: 3900,
    size: 41,
    sizes: [40, 41, 42, 43, 44],
    color: "White/Black",
    colors: ["White/Black", "Black/Green", "Triple Black"],
    image: "/images/new-balance-550.jpg",
    description:
      "Класичний повсякденний силует із натуральної шкіри та дихаючої сітки.",
  },
  {
    id: 4,
    title: "Air Jordan 1 Retro High",
    brand: "Nike",
    price: 6800,
    size: 42,
    sizes: [40, 41, 42, 43, 44],
    color: "Red/White",
    colors: ["Red/White", "Black/Green", "Triple Black"],
    image: "/images/air-jordan-1-retro-high.jpg",
    description:
      "Культова баскетбольна модель для міського стилю з преміальної шкіри.",
  },
  {
    id: 5,
    title: "Adidas Forum Low",
    brand: "Adidas",
    price: 4100,
    size: 44,
    sizes: [40, 41, 42, 43, 44],
    color: "White/Blue",
    colors: ["White/Blue", "Black/Green", "Triple Black"],
    image: "/images/adidas-forum-low.jpg",
    description:
      "Ретро-кросівки з фіксуючим ремінцем на щиколотці та мʼякою устілкою.",
  },
  {
    id: 6,
    title: "New Balance 990v5",
    brand: "New Balance",
    price: 6100,
    size: 42,
    sizes: [40, 41, 42, 43, 44],
    color: "White/Black",
    colors: ["White/Black", "Black/Green", "Triple Black"],
    image: "/images/new-balance-990v5.jpg",
    description:
      "Футуристичний дизайн із масивною амортизуючою підошвою ENCAP.",
  },
];

app.get("/api/sneakers", (req, res) => {
  const { brand, sort, search } = req.query;
  console.log(" -> Параметри фільтрації:", req.query);

  let result = [...sneakers];

  if (brand && brand !== "all") {
    result = result.filter(
      (item) => item.brand.toLowerCase() === brand.toLowerCase(),
    );
  }

  if (search && search.trim() !== "") {
    const queryLower = search.trim().toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(queryLower) ||
        item.brand.toLowerCase().includes(queryLower),
    );
  }

  if (sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  }

  setTimeout(() => {
    console.log(` <- Відправлено товарів: ${result.length}`);
    res.json(result);
  }, 500);
});

app.get("/api/sneakers/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const sneaker = sneakers.find((item) => item.id === id);

  setTimeout(() => {
    if (!sneaker) {
      console.log(` <- Товар з ID ${id} не знайдено`);
      return res.status(404).json({ message: "Товар не знайдено" });
    }
    console.log(` <- Відправлено товар: ${sneaker.title}`);
    res.json(sneaker);
  }, 400);
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
