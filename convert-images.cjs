const sharp = require("sharp");
const dir = "src/assets/Images/";

const jobs = [
  ["about-7-ElevatorImage.png", 1400],
  ["Technical.png", 800],
  ["Non-Technical.png", 800],
  ["productImg-1.png", 1200],
  ["Compact1805.png", 1200],
  ["Ground1506.png", 1200],
  ["Prestige1110.png", 1200],
  ["Charcoal backdrop with golden glow.png", 1920],
];

jobs.forEach(([file, width]) => {
  const out = file.replace(/\.png$/i, ".webp");
  sharp(dir + file)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(dir + out)
    .then((i) => console.log(out, Math.round(i.size / 1024) + " KB"))
    .catch((e) => console.log(file, "FAILED", e.message));
});
