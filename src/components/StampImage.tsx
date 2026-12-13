interface StampImageProps {
  imageUrl?: string | null;
  className?: string;
  alt?: string;
}

export default function StampImage({ imageUrl, className, alt = "" }: StampImageProps) {
  if (!imageUrl) return null;

  return <img src={imageUrl} alt={alt} className={`object-contain ${className ?? ""}`} />;
}
