import BackIcon from "@/assets/back.svg?react";
import Plus from "@/assets/admin/plus.svg?react";
import Close from "@/assets/admin/close.svg?react";
import PlacePreviewCard from "./components/PlacePreviewCard";
import CategoryTabs from "../course/components/CategoryTabs";
import { LINES, stationsByLine } from "@/data/stationsByLine";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Dropdown from "../admin/components/Dropdown";
import Search from "@/assets/admin/search.svg?react";
import ArrowDown from "@/assets/arrow-down.svg?react";
import { CATEGORY_LABELS } from "./data/mockPlaces";
import type { StatusChipVariant } from "./components/PlaceStatusChip";
import { getPlaces, type Place } from "@/api/admin";
import { searchStations } from "@/api/stations";
import { useInView } from "react-intersection-observer";
import BaseLoading from "@/components/BaseLoading";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import {
  useListHistoryValue,
  useListScrollRestoration,
} from "@/hooks/useListScrollRestoration";

type CategoryOption = {
  label: string;
  value: "ALL" | "CULTURE" | "CAFE" | "FOOD" | "WALK";
};

const categorySortOptions: CategoryOption[] = [
  { label: "전체", value: "ALL" },
  { label: "문화공간", value: "CULTURE" },
  { label: "카페", value: "CAFE" },
  { label: "식당", value: "FOOD" },
  { label: "산책포인트", value: "WALK" },
];

type StatusOption = {
  label: string;
  value: "ALL" | StatusChipVariant;
};

const statusSortOptions: StatusOption[] = [
  { label: "전체", value: "ALL" },
  { label: "등록", value: "APPROVED" },
  { label: "대기", value: "PENDING" },
];

const ACTIVE_STATUSES = statusSortOptions
  .map((option) => option.value)
  .filter((value): value is StatusChipVariant => value !== "ALL");

export default function PlaceListPage() {
  const navigate = useNavigate();
  const [places, setPlaces] = useState<Place[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasNext, setHasNext] = useState(false);
  const [isPlacesLoading, setIsPlacesLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadingMore = useRef(false);
  const [placesError, setPlacesError] = useState<string | null>(null);
  const [selectedLine, setSelectedLine] = useListHistoryValue("line", "전체");
  const [selectedStation, setSelectedStation] = useListHistoryValue<
    string | null
  >("station", null);
  const [stationLookup, setStationLookup] = useListHistoryValue<{
    stationName: string;
    stationId: number | null;
  } | null>("stationLookup", null);
  const [isStationMenuOpen, setIsStationMenuOpen] = useState(false);
  const goBack = useBackNavigation("/admin", {
    swipeEnabled: !isPlacesLoading && !placesError && !isStationMenuOpen,
  });

  const [selectedCategoryOption, setSelectedCategoryOption] =
    useListHistoryValue<CategoryOption["value"] | null>("category", null);
  const [selectedStatusOption, setSelectedStatusOption] = useListHistoryValue<
    StatusOption["value"] | null
  >("status", null);

  const selectedLineId =
    selectedLine === "전체"
      ? undefined
      : Number(selectedLine.replace("호선", ""));

  // 선택한 역 이름 -> stationId 변환
  useEffect(() => {
    if (!selectedStation) return;

    let isCancelled = false;

    searchStations(selectedStation)
      .then((stations) => {
        if (isCancelled) return;
        const matched = stations.find(
          (station) => station.name === selectedStation,
        );
        setStationLookup({
          stationName: selectedStation,
          stationId: matched?.id ?? null,
        });
      })
      .catch((e) => {
        if (isCancelled) return;
        console.error(e);
        setStationLookup({ stationName: selectedStation, stationId: null });
      });

    return () => {
      isCancelled = true;
    };
  }, [selectedStation, setStationLookup]);

  const selectedStationId =
    selectedStation && stationLookup?.stationName === selectedStation
      ? stationLookup.stationId
      : null;

  useEffect(() => {
    const fetchInitialPlaces = async () => {
      try {
        const data = await getPlaces(
          selectedLineId,
          selectedStationId ?? undefined,
          selectedCategoryOption && selectedCategoryOption !== "ALL"
            ? selectedCategoryOption
            : undefined,
          selectedStatusOption && selectedStatusOption !== "ALL"
            ? [selectedStatusOption]
            : ACTIVE_STATUSES,
        );

        setPlaces(data.places);
        setNextCursor(data.nextCursor);
        setHasNext(data.hasNext);
      } catch (e) {
        console.error(e);
        setPlacesError("장소 목록을 불러오지 못했습니다.");
      } finally {
        setIsPlacesLoading(false);
      }
    };

    fetchInitialPlaces();
  }, [
    selectedLineId,
    selectedStationId,
    selectedCategoryOption,
    selectedStatusOption,
  ]);

  // 스크롤로 다음 페이지 불러오기
  const loadMorePlaces = async () => {
    if (!nextCursor || loadingMore.current) return;
    loadingMore.current = true;
    try {
      setIsLoadingMore(true);
      const data = await getPlaces(
        selectedLineId,
        selectedStationId ?? undefined,
        selectedCategoryOption && selectedCategoryOption !== "ALL"
          ? selectedCategoryOption
          : undefined,
        selectedStatusOption && selectedStatusOption !== "ALL"
          ? [selectedStatusOption]
          : ACTIVE_STATUSES,
        nextCursor,
      );
      setPlaces((prev) => [...prev, ...data.places]);
      setNextCursor(data.nextCursor);
      setHasNext(data.hasNext);
    } catch (e) {
      console.error(e);
      setPlacesError("장소 목록을 불러오지 못했습니다.");
    } finally {
      loadingMore.current = false;
      setIsLoadingMore(false);
    }
  };

  const { ref } = useInView({
    threshold: 0.5,
    rootMargin: "200px",
    onChange: (inView) => {
      if (inView && hasNext && !isLoadingMore) {
        loadMorePlaces();
      }
    },
  });
  const restoreScroll = useListScrollRestoration({
    cursor: hasNext && !isLoadingMore ? nextCursor : null,
    loadMore: loadMorePlaces,
  });

  if (isPlacesLoading) return <BaseLoading />;
  if (placesError) return <p>{placesError}</p>;

  const sortedPlaces = places.filter(
    (place) =>
      (selectedLine === "전체" ||
        place.representativeLine?.name === selectedLine) &&
      (!selectedStation || place.stationName === selectedStation) &&
      (!selectedCategoryOption ||
        selectedCategoryOption === "ALL" ||
        place.categoryCode === selectedCategoryOption) &&
      (!selectedStatusOption ||
        selectedStatusOption === "ALL" ||
        place.status === selectedStatusOption),
  );

  return (
    <main
      ref={restoreScroll}
      className="flex flex-col h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      {/* header */}
      <section className="flex flex-col gap-4 pb-2.5">
        <header className="flex w-full h-6 items-center px-[15px] justify-between">
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={goBack}
              aria-label="뒤로가기"
              className="flex size-6 items-center justify-center outline-none"
            >
              <BackIcon className="size-6" />
            </button>
          </div>

          <div className="flex relative items-center justify-end">
            <button
              type="button"
              aria-label="추가하기"
              onClick={() => navigate("/admin/place/create")}
              className="flex size-6 items-center justify-center outline-none"
            >
              <Plus className="size-6" />
            </button>
          </div>
        </header>

        <div className="flex justify-center">
          <div className="flex justify-between w-[360px]">
            <span className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px] text-gray-100">
              역별 장소 조회
            </span>
            <button
              className="flex items-center justify-center"
              onClick={() => navigate("/admin/place/search")}
            >
              <Search />
            </button>
          </div>
        </div>
      </section>

      <section className="flex justify-center">
        <div className="flex flex-col w-[360px]">
          <div className="flex py-2">
            <CategoryTabs
              categories={LINES}
              selected={selectedLine}
              onSelect={(line) => {
                setSelectedLine(line);
                setSelectedStation(null);
              }}
            />
          </div>
          <div className="flex justify-between py-2">
            <button
              type="button"
              className="inline-flex items-end px-5 py-2 gap-3 rounded-lg border border-white bg-white/50 focus:outline-none"
              onClick={() => setIsStationMenuOpen(true)}
            >
              <span className="text-gray-70 text-body-01 font-semibold leading-[1.4] tracking-[-0.35px]">
                {selectedStation
                  ? selectedStation.replace(/역$/, "")
                  : "역 선택"}
              </span>
              <ArrowDown
                className={`flex w-5 h-5 items-center justify-center ${
                  isStationMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <Dropdown
              options={categorySortOptions}
              value={selectedCategoryOption ?? ""}
              onSelect={(value) => {
                const option = categorySortOptions.find(
                  (opt) => opt.value === value,
                );
                if (option) setSelectedCategoryOption(option.value);
              }}
              placeholder="카테고리"
            />
            <Dropdown
              options={statusSortOptions}
              value={selectedStatusOption ?? ""}
              onSelect={(value) => {
                const option = statusSortOptions.find(
                  (opt) => opt.value === value,
                );
                if (option) setSelectedStatusOption(option.value);
              }}
              placeholder="상태"
            />
          </div>
        </div>
      </section>

      {/* list */}
      <section className="flex justify-center pt-5">
        <div className="flex flex-col gap-2 w-[360px]">
          {sortedPlaces.map((place) => (
            <button
              key={place.placeId}
              type="button"
              className="w-full border-0 bg-transparent p-0 text-left"
              onClick={() => navigate(`/admin/place/${place.placeId}`)}
            >
              <PlacePreviewCard
                name={place.placeName}
                station={place.stationName}
                line={place.representativeLine}
                imageUrl={place.imageUrl}
                category={CATEGORY_LABELS[place.categoryCode]}
                tags={place.tags}
                description={place.description}
                status={place.status}
              />
            </button>
          ))}
        </div>
      </section>

      {isStationMenuOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-gray-100/20 px-[15px] pb-[50px]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsStationMenuOpen(false);
            }
          }}
        >
          <section
            className="flex max-h-[calc(100dvh-48px)] w-[360px] max-w-full flex-col items-center justify-start gap-3 rounded-lg bg-white px-6 pb-8 pt-6 shadow-[0_0_28px_rgb(118_118_118/25%)] outline outline-1 outline-offset-[-1px] outline-white"
            role="dialog"
            aria-modal="true"
            aria-labelledby="station-menu-title"
          >
            <div className="flex w-full items-center justify-between pb-3 pt-2">
              <h2
                className="text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] text-gray-70"
                id="station-menu-title"
              >
                역 선택
              </h2>
              <button
                className="size-[23px] border-0 bg-transparent p-0"
                type="button"
                onClick={() => setIsStationMenuOpen(false)}
                aria-label="역 선택 닫기"
              >
                <Close aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[250px] w-full flex-col items-start gap-4 overflow-y-auto [scrollbar-width:none]">
              <button
                type="button"
                aria-pressed={selectedStation === null}
                className={`w-full border-0 bg-transparent p-0 text-left text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] ${
                  selectedStation === null ? "text-gray-100" : "text-gray-60"
                }`}
                onClick={() => {
                  setSelectedStation(null);
                  setIsStationMenuOpen(false);
                }}
              >
                전체
              </button>
              {(stationsByLine[selectedLine] ?? []).map((stationName) => (
                <button
                  type="button"
                  aria-pressed={selectedStation === stationName}
                  className={`w-full border-0 bg-transparent p-0 text-left text-subtitle font-semibold leading-[1.4] tracking-[-0.4px] ${
                    selectedStation === stationName
                      ? "text-gray-100"
                      : "text-gray-60"
                  }`}
                  onClick={() => {
                    setSelectedStation(stationName);
                    setIsStationMenuOpen(false);
                  }}
                  key={stationName}
                >
                  {stationName.replace(/역$/, "")}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
      <div ref={ref} className="h-1 w-full"></div>
    </main>
  );
}
