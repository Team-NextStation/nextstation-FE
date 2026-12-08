import { API_BASE_URL } from "@/api/config";
import { createLineCatalog } from "./lineCatalog";

interface StationLineArtwork {
  id: number;
  code: string;
  name: string;
  badgeLabel: string | null;
  darkColor: string | null;
  lightColor: string | null;
  iconImageUrl: string | null;
  disabledStampImageUrl: string | null;
}

export const stationLineCatalog = createLineCatalog(async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/stations/lines`);
  if (!response.ok) throw new Error("전체 노선 목록을 불러오지 못했습니다.");

  const { data }: { data: StationLineArtwork[] } = await response.json();
  return data;
});
