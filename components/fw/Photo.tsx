import Image from "next/image";
import type { Photo as PhotoData } from "@/content/site";

// One photo, cropped to its ratio. With a caption it becomes a <figure>.
// `rowWidth` is the widest the photo's row can be, used to pick the right file size.
export default function Photo({
  photo,
  rowWidth,
  preload = false,
  className = "",
}: {
  photo: PhotoData;
  rowWidth: number;
  preload?: boolean;
  className?: string;
}) {
  const basis = Number(photo.flex?.match(/(\d+)px/)?.[1] ?? rowWidth);
  const grow = Number(photo.flex?.split(" ")[0] ?? 1);
  const shown = Math.min(rowWidth, Math.max(basis, Math.round((rowWidth * grow) / 3)) + 40);
  const sizes = `(max-width: 640px) calc(100vw - 72px), ${shown}px`;

  const img = (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      className={`block h-auto w-full min-w-0 rounded-[6px] bg-photo object-cover ${photo.caption ? "" : className}`}
      style={{
        aspectRatio: photo.ratio,
        objectPosition: photo.position,
        flex: photo.caption ? undefined : photo.flex,
      }}
    />
  );

  if (!photo.caption) return img;
  return (
    <figure
      className={`m-0 flex min-w-0 flex-col gap-2 ${className}`}
      style={{ flex: photo.flex }}
    >
      {img}
      <figcaption className="text-sm leading-[1.5] text-stone">{photo.caption}</figcaption>
    </figure>
  );
}

export function Gallery({
  photos,
  maxWidth,
  gap = "gap-3",
}: {
  photos: PhotoData[];
  maxWidth: number;
  gap?: string;
}) {
  return (
    <div className={`flex flex-wrap ${gap}`} style={{ maxWidth }}>
      {photos.map((p) => (
        <Photo key={p.src + p.alt} photo={p} rowWidth={maxWidth} />
      ))}
    </div>
  );
}
