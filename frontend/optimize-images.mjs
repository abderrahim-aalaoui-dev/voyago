import sharp from "sharp";
import fs from "fs";
import path from "path";

async function optimiser(fichier, largeur, qualite = 72) {
  const avant = fs.statSync(fichier).size;
  if (avant < 300 * 1024) {
    console.log(`${fichier}: déjà léger (${Math.round(avant / 1024)} KB), ignoré`);
    return;
  }
  const tampon = await sharp(fichier)
    .resize({ width: largeur, withoutEnlargement: true })
    .jpeg({ quality: qualite, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(fichier, tampon);
  console.log(`${fichier}: ${Math.round(avant / 1024)} KB -> ${Math.round(tampon.length / 1024)} KB`);
}

await optimiser("public/hero.jpg", 1600);
await optimiser("public/train.jpg", 1200);

for (const nom of fs.readdirSync("public/hotels")) {
  if (/\.jpe?g$/i.test(nom)) {
    await optimiser(path.join("public/hotels", nom), 900);
  }
}