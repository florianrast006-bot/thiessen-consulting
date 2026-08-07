import Image, { type StaticImageData } from "next/image";

interface DuotoneImageProps {
  src: string | StaticImageData;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  strength?: "medium" | "strong";
}

export default function DuotoneImage({
  src,
  alt,
  priority,
  sizes = "100vw",
  className = "",
  strength = "medium",
}: DuotoneImageProps) {
  return (
    <div className={`relative overflow-hidden bg-primary-800 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover grayscale contrast-[1.1]"
      />
      <div
        className={`absolute inset-0 bg-primary-700 mix-blend-color ${
          strength === "strong" ? "opacity-100" : "opacity-80"
        }`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-primary-900/55 via-primary-800/0 to-primary-900/5 ${
          strength === "strong" ? "opacity-100" : "opacity-65"
        }`}
      />
    </div>
  );
}
