import Image from "next/image";

interface MediaGridProps {
  images: { src: string; alt: string }[];
}

export function MediaGrid({ images }: MediaGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {images.map((image) => (
        <div
          key={image.src}
          className="overflow-hidden rounded-3xl bg-sand"
        >
          {/* Recommended final image size: 900x1200 */}
          <Image
            src={image.src}
            alt={image.alt}
            width={900}
            height={1200}
            className="h-72 w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
