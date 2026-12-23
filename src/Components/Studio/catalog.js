// Mock "database". Every item has the shape a MongoDB document would have.
// Later: replace fetchCatalog() with an API call that returns the same shape.
import digitalData from "./digitalData";

const COLOR_NAMES = { C9A46A: "Champagne", ECE3D0: "Ivory", B9B5AC: "Warm grey", "3A3836": "Graphite", "16130F": "Midnight",
  "8D9A82": "Sage", "2F6F73": "Teal", B66A4D: "Terracotta", "5B2A4A": "Amethyst", B87A5D: "Copper clay", "1F2A4A": "Navy",
  D6C19A: "Sand", F4F1EA: "Pearl", "6B4A38": "Walnut brown", E3B7B0: "Blush", "9DB7CC": "Powder blue", D9A526: "Gold", "2F4A34": "Forest" };

// [id, name, colour, metalness, roughness, brushed]
const METALS = [
  ["brushed-steel", "Brushed stainless steel", "#c4c7c9", 1, 0.38, true],
  ["matte-black", "Matte black", "#141414", 0.2, 0.85],
  ["antique-copper", "Antique copper", "#8a5238", 1, 0.45, true],
  ["champagne-gold", "Champagne gold", "#d4bc8a", 1, 0.28, true],
  ["rose-gold", "Rose gold", "#c98f83", 1, 0.25],
  ["mirror-steel", "Mirror steel", "#e8eaec", 1, 0.03],
  ["mirror-bronze", "Mirror bronze", "#b9936b", 1, 0.04],
];

const fromSheet = (category) => (t) => ({
  id: t.id, name: t.code, category, kind: "texture", image: t.image,
  widthMm: t.widthMm, heightMm: t.heightMm, fit: t.fit || "tile",
  metalness: t.metalness, roughness: t.roughness,
});

export const CATEGORIES = ["Colours", "Metals", "Glass", "PVC", "Wood & PVC", "Marble & murals"];

export function fetchCatalog() {
  const d = digitalData || {};
  return [
    ...(d.colors || []).map((h) => ({ id: `color-${h}`, name: COLOR_NAMES[h] || `#${h}`, category: "Colours", kind: "color", color: `#${h}`, metalness: 0.1, roughness: 0.6 })),
    ...METALS.map(([id, name, color, metalness, roughness, brushed]) => ({ id, name, category: "Metals", kind: "color", color, metalness, roughness, brushed })),
    ...(d.glass || []).map((g) => ({ ...g, id: `glass-${g.id}`, category: "Glass", kind: "glass", metalness: 0 })),
    ...(d.textures || []).map(fromSheet("PVC")),
    ...(d.woodAndPvcSheets || []).map(fromSheet("Wood & PVC")),
    ...(d.wallSheets || []).map(fromSheet("Marble & murals")),
  ];
}