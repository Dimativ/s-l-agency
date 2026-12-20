import type { CSSProperties } from 'react';

interface SanityImage {
  asset: { url: string | null } | null;
  hotspot?: { x?: number; y?: number } | null;
  crop?: { top?: number; bottom?: number; left?: number; right?: number } | null;
}

interface ImageSource {
  src: string;
  style?: CSSProperties;
}

/** `src` with the editor's crop applied, and the hotspot as `object-position`, for next/image. */
export function imageSource(image: SanityImage | null | undefined): ImageSource | null {
  const url = image?.asset?.url;
  if (!url) return null;

  const { top = 0, bottom = 0, left = 0, right = 0 } = image.crop ?? {};
  const visibleWidth = 1 - left - right;
  const visibleHeight = 1 - top - bottom;

  // the original size is part of the file name: <id>-1600x900.jpg
  const size = url.match(/-(\d+)x(\d+)\.\w+$/);
  const isCropped = visibleWidth < 1 || visibleHeight < 1;
  let src = url;
  if (size && isCropped) {
    const [width, height] = [Number(size[1]), Number(size[2])];
    const rect = [left * width, top * height, visibleWidth * width, visibleHeight * height];
    src = `${url}?rect=${rect.map(Math.round).join(',')}`;
  }

  if (!image.hotspot) return { src };
  // the hotspot is measured on the uncropped image
  const x = ((image.hotspot.x ?? 0.5) - left) / visibleWidth;
  const y = ((image.hotspot.y ?? 0.5) - top) / visibleHeight;
  const percent = (value: number) => `${Math.min(1, Math.max(0, value)) * 100}%`;
  return { src, style: { objectPosition: `${percent(x)} ${percent(y)}` } };
}
