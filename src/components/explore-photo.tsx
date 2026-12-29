"use client";

import { useEffect, useRef } from "react";
import type { FieldPhoto } from "@/lib/field-photos";

type Props = {
  photo: FieldPhoto;
  priority?: boolean;
  sizes?: string;
};

export function ExplorePhoto({
  photo,
  priority = false,
  sizes = "(max-width: 760px) 92vw, (max-width: 1440px) 44vw, 610px",
}: Props) {
  const element = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function scheduleRetry() {
      if (!node || timer !== undefined || attempts >= 2) return;
      const source = node.closest("picture")?.querySelector("source");
      if (source?.hasAttribute("srcset")) {
        // If the AVIF cannot be decoded or fetched, retry the original WebP.
        source.removeAttribute("srcset");
        return;
      }
      const url = new URL(node.currentSrc || node.src);
      url.searchParams.set("image_retry", String(++attempts));
      timer = setTimeout(() => {
        timer = undefined;
        node.removeAttribute("srcset");
        node.src = url.href;
      }, attempts * 650);
    }
    node.addEventListener("error", scheduleRetry);
    // A cached failure can complete before React attaches its event handlers.
    if (node.complete && node.currentSrc && !node.naturalWidth) scheduleRetry();
    return () => { clearTimeout(timer); node.removeEventListener("error", scheduleRetry); };
  }, [photo.large]);

  const image = <img ref={element} key={photo.large} src={photo.large}
    srcSet={`${photo.small} ${photo.smallWidth ?? photo.width / 2}w, ${photo.large} ${photo.width}w`}
    sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} decoding="async"
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />;
  if (!photo.mobileAvif) return image;
  return <picture key={photo.large}>
    <source media="(max-width: 760px)" type="image/avif" srcSet={photo.mobileAvif} />
    {image}
  </picture>;
}
