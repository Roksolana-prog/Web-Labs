export class Pool {
  constructor(
    id,
    address,
    description,
    waterVolume,
    maxVisitors,
    type,
    imageUrl,
  ) {
    this.id = id;
    this.address = address;
    this.description = description;
    this.waterVolume = Number(waterVolume);
    this.maxVisitors = Number(maxVisitors);
    this.type = type;
    this.imageUrl = imageUrl;
  }
}

const initialPools = [
  new Pool(
    1,
    "Басейн «Спартак» (вул. Стрийська, 202)",
    "Великий басейн на 8 доріжок для спортивних тренувань.",
    500000,
    75,
    "Sport",
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&auto=format&fit=crop&q=60",
  ),

  new Pool(
    2,
    "Аква-клуб «Динамо» (вул. Княгині Ольги, 114)",
    "Басейн з гідромасажем та терапевтичними зонами.",
    320000,
    35,
    "Wellness",
    "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&auto=format&fit=crop&q=60",
  ),

  new Pool(
    3,
    "Спорткомплекс «Науковий» (вул. Наукова, 7)",
    "Олімпійський стандарт з доріжками 50м.",
    850000,
    90,
    "Sport",
    "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=500&auto=format&fit=crop&q=60",
  ),

  new Pool(
    4,
    "Басейн «Дельфін» (вул. Франка, 45)",
    "Теплий неглибокий басейн для плавання з дітьми.",
    180000,
    20,
    "Children",
    "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?w=500&auto=format&fit=crop&q=60",
  ),

  new Pool(
    5,
    "Водний комплекс «Sky Pool» (вул. Городоцька, 110)",
    "Відкритий літній басейн під відкритим небом.",
    420000,
    50,
    "Open-air",
    "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=500&auto=format&fit=crop&q=60",
  ),
];

export function getPools() {
  return [...initialPools];
}
