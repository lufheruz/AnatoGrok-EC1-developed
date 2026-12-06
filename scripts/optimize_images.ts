import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join } from "path";

const SRC = "public/images/anato";
const OUT = "public/images/anato/opt";
const MAX_WIDTH = 1000;
const QUALITY = 78;

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = (await readdir(SRC)).filter((f) =>
    /\.(png|jpg|jpeg)$/i.test(f)
  );
  console.log(`Optimizando ${files.length} imágenes...`);
  let ok = 0;
  let totalOrig = 0;
  let totalOpt = 0;
  for (const f of files) {
    const srcPath = join(SRC, f);
    const outName = f.replace(/\.(png|jpg|jpeg)$/i, ".webp");
    const outPath = join(OUT, outName);
    try {
      const srcStat = await import("fs/promises").then((m) => m.stat(srcPath));
      totalOrig += srcStat.size;
      await sharp(srcPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(outPath);
      const outStat = await import("fs/promises").then((m) => m.stat(outPath));
      totalOpt += outStat.size;
      ok++;
      if (ok % 10 === 0) console.log(`  ${ok}/${files.length}...`);
    } catch (e) {
      console.error(`FAIL ${f}:`, e);
    }
  }
  console.log(`\nOK: ${ok}/${files.length}`);
  console.log(
    `Original: ${(totalOrig / 1024 / 1024).toFixed(1)} MB → Optimizado: ${(
      totalOpt /
      1024 /
      1024
    ).toFixed(1)} MB (reducción ${(((totalOrig - totalOpt) / totalOrig) * 100).toFixed(0)}%)`
  );
}
main();
