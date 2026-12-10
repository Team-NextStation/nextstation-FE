import { useStationLine } from "@/hooks/useStationLine";

export default function LineBadge({ line }: { line: string | number }) {
  const artwork = useStationLine(line);

  return artwork?.iconImageUrl
    ? <img src={artwork.iconImageUrl} alt={artwork.name} className="size-4" />
    : null;
}
