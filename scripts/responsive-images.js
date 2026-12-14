const { createHash } = require("node:crypto");
const fs = require("node:fs/promises");
const { existsSync } = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const { imagePath, imageWidths } = require("../src/lib/responsive-images");

async function prepareImages(paths) {
  const images = {};
  const socialImages = {};
  const assets = path.resolve("static/assets");
  await fs.mkdir("public/responsive-images", { recursive: true });

  for (const src of new Set(paths)) {
    if (!/^\/assets\/.+\.(jpe?g|png|webp)$/i.test(src)) continue;

    const file = path.resolve("static", decodeURIComponent(src.slice(1)));
    if (!file.startsWith(assets + path.sep)) {
      throw new Error(`Invalid image path: ${src}`);
    }

    const source = await fs.readFile(file);
    const hash = createHash("sha256").update(source).digest("hex").slice(0, 16);
    const image = sharp(source);
    const { width, height, orientation, format } = await image.metadata();
    const rotated = orientation >= 5 && orientation <= 8;
    const imageInfo = {
      hash,
      format,
      width: rotated ? height : width,
      height: rotated ? width : height,
    };
    images[src] = imageInfo;

    // Bound memory on large originals and reuse unchanged content in development.
    for (const size of imageWidths(imageInfo.width)) {
      const output = path.join("public", imagePath(hash, size));
      if (!existsSync(output)) {
        await image
          .clone()
          .rotate()
          .resize(size)
          .webp({ quality: 82 })
          .toFile(output);
      }
    }

    if (source.length > 2 * 1024 * 1024) {
      const size = Math.min(1200, imageInfo.width);
      const url = imagePath(hash, size, "jpg");
      const output = path.join("public", url);
      if (!existsSync(output)) {
        await image
          .clone()
          .rotate()
          .resize(size)
          .flatten({ background: "#fff" })
          .jpeg({ quality: 85 })
          .toFile(output);
      }
      socialImages[src] = url;
      const preview = await sharp(output).metadata();
      images[url] = {
        width: preview.width,
        height: preview.height,
        format: preview.format,
      };
    }
  }

  await fs.mkdir(".cache", { recursive: true });
  await fs.writeFile(".cache/responsive-images.json", JSON.stringify(images));
  return socialImages;
}

module.exports = { prepareImages };
