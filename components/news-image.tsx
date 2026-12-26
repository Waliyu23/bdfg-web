import Photo from "@/components/photo";

import type { NewsItem } from "@/lib/news";

type NewsImageProps = {
  item: NewsItem;
  /** Size and effect classes, e.g. "h-44 w-full object-cover". */
  className: string;
  sizes: string;
  priority?: boolean;
  /**
   * Large layouts set this so a flyer (imageFit "contain") is shown whole,
   * over a blurred copy of itself, instead of being cropped. Small cards leave
   * it off and crop around the item's imagePosition.
   */
  showWhole?: boolean;
};

export default function NewsImage({
  item,
  className,
  sizes,
  priority = false,
  showWhole = false,
}: NewsImageProps) {
  if (showWhole && item.imageFit === "contain") {
    return (
      <div className={`relative overflow-hidden bg-blue-50 ${className}`}>
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
        />
        <Photo
          src={item.image}
          alt={item.imageAlt}
          width={1024}
          height={1248}
          priority={priority}
          sizes={sizes}
          className="relative h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <Photo
      src={item.image}
      alt={item.imageAlt}
      width={1536}
      height={1024}
      priority={priority}
      sizes={sizes}
      className={className}
      style={
        item.imagePosition ? { objectPosition: item.imagePosition } : undefined
      }
    />
  );
}
