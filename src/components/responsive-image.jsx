import React from "react";
import images from "../../.cache/responsive-images.json";
import { imagePath, imageWidths } from "../lib/responsive-images";

const sizes = {
  compact: "(max-width: 640px) 22vw, 120px",
  card: "(min-width: 1140px) 340px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw",
  hero: "(min-width: 1140px) 1076px, 94vw",
  portrait: "(min-width: 1024px) 520px, 94vw",
  avatar: "80px",
};

export default function ResponsiveImage({
  src,
  variant = "hero",
  className,
  alt = "",
  width,
  height,
  loading,
}) {
  const imageInfo = images[src];
  const hero = variant === "hero" || variant === "portrait";
  const srcSet =
    imageInfo &&
    imageWidths(imageInfo.width)
      .map((width) => `${imagePath(imageInfo.hash, width)} ${width}w`)
      .join(", ");

  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={imageInfo && sizes[variant]}
      width={width || imageInfo?.width}
      height={height || imageInfo?.height}
      alt={alt}
      loading={loading || (hero ? "eager" : "lazy")}
      fetchpriority={hero ? "high" : undefined}
      decoding="async"
    />
  );
}
