import { useState } from "react";
import { Gift as GiftIcon } from "lucide-react";

interface GiftImageProps {
  src: string | null;
  alt: string;
  className?: string;
}

/** Imagem do presente com ilustração padrão quando não há imagem ou ela falha. */
export const GiftImage = ({ src, alt, className = "" }: GiftImageProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div className={`flex items-center justify-center bg-blush text-brand/60 ${className}`} role="img" aria-label={alt}>
        <GiftIcon className="h-1/3 w-1/3" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`bg-blush object-cover ${className}`}
    />
  );
};
