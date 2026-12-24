let request;

const normalize = (m) => ({
  ...m,
  id: String(m.id ?? m.code ?? m.slug ?? m._id),
  name: m.name ?? m.code ?? "Unnamed",
  category: m.category ?? "Colours",
  image: m.image ?? m.imageUrl,
  kind: m.kind ?? (m.image || m.imageUrl ? "texture" : "color"),
  color: m.color ?? "#8a867f",
  metalness: m.metalness ?? 0.2,
  roughness: m.roughness ?? 0.5,
  transmission: m.transmission ?? 0.9,
  widthMm: m.widthMm ?? 1220,
  heightMm: m.heightMm ?? 2440,
});

export function fetchCatalog() {
  request ??= fetch("/api/materials")
    .then((res) => {
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      return res.json();
    })
    .then((body) => {
      const items = Array.isArray(body) ? body : body.materials ?? body.data;
      if (!items?.length) throw new Error("No materials found");
      return items.map(normalize);
    })
    .catch((error) => {
      request = undefined; // allows retry
      throw error;
    });
  return request;
}