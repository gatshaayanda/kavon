import fs from "node:fs/promises";
import sharp from "sharp";

const source = "public/kavonlogo.png";
try {
  await fs.access(source);
} catch {
  throw new Error("The Kavon Group logo is missing at public/kavonlogo.png");
}

for (const size of [180, 192, 512]) {
  const logo = await sharp(source)
    .rotate()
    .resize({ width: Math.round(size * 0.9), height: Math.round(size * 0.9), fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: "#172820"
    }
  })
    .composite([{ input: logo, gravity: "centre" }])
    .png()
    .toFile(`public/kavon-icon-${size}.png`);
}

console.log("Generated square Kavon app icons from public/kavonlogo.png.");
