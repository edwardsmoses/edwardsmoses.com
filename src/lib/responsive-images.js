// Source widths must match the files produced by Sharp, even for small images.
function imageWidths(width) {
  const largest = Math.min(width, 1600);
  return [160, 360, 720, 1200].filter((size) => size < largest).concat(largest);
}

function imagePath(hash, width, format = "webp") {
  return `/responsive-images/${hash}-${width}.${format}`;
}

module.exports = { imagePath, imageWidths };
