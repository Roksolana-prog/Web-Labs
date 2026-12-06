const API_URL = "http://127.0.0.1:5000/pools";

export async function getPools(search = "", sort = "") {
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (sort) params.append("sort", sort);

    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Помилка завантаження даних");
    return await res.json();
  } catch (err) {
    console.error("getPools error:", err);
    return [];
  }
}

export async function getTotalVolume(search = "") {
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);

    const queryString = params.toString();
    const url = queryString
      ? `${API_URL}/total-volume?${queryString}`
      : `${API_URL}/total-volume`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Помилка підрахунку об'єму");
    const data = await res.json();
    return data.totalVolume;
  } catch (err) {
    console.error("getTotalVolume error:", err);
    return 0;
  }
}

export async function getPoolById(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Басейн не знайдено");
    return await res.json();
  } catch (err) {
    console.error("getPoolById error:", err);
    return null;
  }
}

export async function addPool(newPool) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPool),
    });
    return await res.json();
  } catch (err) {
    console.error("addPool error:", err);
  }
}

export async function updatePool(id, updatedData) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    return await res.json();
  } catch (err) {
    console.error("updatePool error:", err);
  }
}

export async function deletePool(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  } catch (err) {
    console.error("deletePool error:", err);
  }
}
