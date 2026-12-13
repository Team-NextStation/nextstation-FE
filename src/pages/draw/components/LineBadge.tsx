import { useStationLine } from "@/hooks/useStationLine";

export default function LineBadge({ line }: { line: string | number }) {
  const artwork = useStationLine(line);

  if (!artwork?.badgeLabel || !artwork.lightColor || !artwork.darkColor) return null;

  return (
    <span
      aria-label={artwork.name}
      className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full px-0.5 text-[11px] font-semibold leading-none"
      style={{ backgroundColor: artwork.lightColor, color: artwork.darkColor }}
    >
      {artwork.badgeLabel}
    </span>
  );
}
