import { useEffect, useSyncExternalStore } from "react";
import { stationLineCatalog } from "@/api/stationLines";

export function useStationLine(line: string | number | null | undefined) {
  const { subscribe, getSnapshot, ensure } = stationLineCatalog;
  const lines = useSyncExternalStore(subscribe, getSnapshot);

  useEffect(() => {
    if (line != null) void ensure(line).catch(() => {});
  }, [ensure, line]);

  return line == null ? undefined : lines.get(line);
}
