import { useStationLine } from "@/hooks/useStationLine";

export type { SubwayLine } from "@/types/subway";

export default function LineBadge({
  line,
  size = "large",
}: {
  line: string | number;
  size?: "small" | "large";
}) {
  const artwork = useStationLine(line);
  if (!artwork?.badgeLabel || !artwork.darkColor || !artwork.lightColor) return null;

  const sizeClass = size === "large" ? "px-[6px] text-body-01" : "px-[4.25px] text-caption";

  return (
    <span
      aria-label={artwork.name}
      className={`flex w-fit items-center justify-center rounded-full font-semibold leading-[1.4] ${sizeClass}`}
      style={{ backgroundColor: artwork.darkColor, color: artwork.lightColor }}
    >
      {artwork.badgeLabel}
    </span>
  );
}
