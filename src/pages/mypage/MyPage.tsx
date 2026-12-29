import Setting from "@/assets/setting.svg?react";
import BaseLoading from "@/components/BaseLoading";
import ErrorPage from "@/pages/ErrorPage";
import ProfileDefault from "@/assets/profile-default.svg?react";
import Edit from "@/assets/edit-profile.svg?react";
import JournalAdd from "@/assets/journal-add.svg?react";
import * as motion from "motion/react-client";
import { useCallback, useEffect, useRef, useState } from "react";
import StampListView from "./components/StampListView";
import JournalPreviewCard from "./components/JournalPreviewCard";
import { useLocation, useNavigate } from "react-router-dom";
import {
  clearCachedMyProfile,
  deleteMyProfile,
  getMyProfile,
  type MemberProfile,
} from "@/api/member";
import { getJournals, type Journal } from "@/api/journal";
import SettingsDropdown from "./components/SettingsDropdown";
import ConfirmModal from "@/components/ConfirmModal";
import { useInView } from "react-intersection-observer";
import MyPageModal from "./components/MyPageModal";
import BottomNav from "@/components/BottomNav";
import PullToRefresh from "@/components/PullToRefresh";
import { clearAccessToken, logout } from "@/api/auth";
import { showToast } from "@/pages/course/components/ShowToast";
import { useAuth } from "@/contexts/useAuth";

export default function MyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [myProfile, setMyProfile] = useState<MemberProfile | null>(null);
  const [isMyProfileLoading, setIsMyProfileLoading] = useState(true);
  const [myProfileError, setMyProfileError] = useState<string | null>(null);
  const isStampMode = location.state?.tab !== "journal";
  const selectTab = (tab: "stamp" | "journal") => {
    if ((tab === "stamp") === isStampMode) return;

    navigate(location, {
      replace: true,
      state: { ...location.state, tab },
    });
  };
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [journals, setJournals] = useState<Journal[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasNext, setHasNext] = useState(false);
  const [isJournalsLoading, setIsJournalsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [journalsError, setJournalsError] = useState<string | null>(null);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);
  const journalRequestPending = useRef(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isWithdrawalModalOpen, setIsWithdrawalModalOpen] = useState(false);
  const [isCreateJournalModalOpen, setIsCreateJournalModalOpen] =
    useState(false);

  const { isAdmin } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error(e);
    } finally {
      clearCachedMyProfile();
      clearAccessToken();
      navigate("/");
    }
  };
  const handleWithdrawal = async () => {
    try {
      await deleteMyProfile();
    } catch (e) {
      console.error(e);
      showToast({
        message: e instanceof Error ? e.message : "회원 탈퇴에 실패했습니다.",
      });
      return;
    }

    clearCachedMyProfile();
    clearAccessToken();
    navigate("/");
  };

  const handleCreateJournal = () => {
    setIsCreateJournalModalOpen(true);
  };

  const MENU_SECTIONS = [
    {
      id: "account",
      title: "계정 관리",
      items: [
        {
          label: "차단한 사용자",
          onClick: () => navigate("/mypage/blocked-users"),
        },
        {
          label: "로그아웃",
          onClick: () => setIsLogoutModalOpen(true),
        },
        {
          label: "회원 탈퇴",
          onClick: () => setIsWithdrawalModalOpen(true),
        },
        ...(isAdmin
          ? [{ label: "관리자페이지", onClick: () => navigate("/admin") }]
          : []),
      ],
    },
    {
      id: "news",
      title: "환승여행 소식",
      items: [],
      onClick: () => navigate("/mypage/news"),
    },
    {
      id: "feedback",
      title: "문의/건의하기",
      items: [],
      onClick: () => navigate("/mypage"), // TODO : 경로 수정
    },
    {
      id: "about",
      title: "about",
      items: [
        {
          label: "이용약관",
          onClick: () => navigate("/auth/terms/SERVICE"),
        },
        {
          label: "개인정보처리방침",
          onClick: () => navigate("/auth/terms/PRIVACY"),
        },
        {
          label: "마케팅 정보 수신 동의",
          onClick: () => navigate("/auth/terms/MARKETING"),
        },
        {
          label: "문의/건의하기",
          onClick: () =>
            window.open(
              "https://docs.google.com/forms/d/e/1FAIpQLSdzKvZM3iOm8RFci4vdA0vjJAfciwrfB5RfWDNJhRR79FUm2g/viewform?usp=sharing&ouid=107704491380281978729",
              "_blank",
              "noopener,noreferrer",
            ),
        },
      ],
    },
  ];

  useEffect(() => {
    const fetchMyProfile = async () => {
      try {
        setIsMyProfileLoading(true);
        const data = await getMyProfile();
        setMyProfile(data);
      } catch (e) {
        console.error(e);
        setMyProfileError("내 정보를 불러오지 못했습니다.");
      } finally {
        setIsMyProfileLoading(false);
      }
    };

    fetchMyProfile();
  }, []);

  const fetchMyJournals = useCallback(async () => {
    if (journalRequestPending.current) return;
    journalRequestPending.current = true;
    try {
      const data = await getJournals();
      setJournals(data.journals);
      setNextCursor(data.nextCursor);
      setHasNext(data.hasNext);
      setJournalsError(null);
      setLoadMoreError(null);
    } finally {
      journalRequestPending.current = false;
    }
  }, []);

  useEffect(() => {
    void fetchMyJournals()
      .catch((error) => {
        console.error(error);
        setJournalsError("여행 일지 목록을 불러오지 못했습니다.");
      })
      .finally(() => setIsJournalsLoading(false));
  }, [fetchMyJournals]);

  // 스크롤로 다음 페이지 불러오기
  const loadMoreJournals = async () => {
    if (!nextCursor || journalRequestPending.current) return;

    journalRequestPending.current = true;
    try {
      setIsLoadingMore(true);
      setLoadMoreError(null);
      const data = await getJournals(nextCursor);
      setJournals((prev) => [...prev, ...data.journals]);
      setNextCursor(data.nextCursor);
      setHasNext(data.hasNext);
    } catch (e) {
      console.error(e);
      setLoadMoreError("추가 여행 일지를 불러오지 못했습니다.");
    } finally {
      journalRequestPending.current = false;
      setIsLoadingMore(false);
    }
  };

  const { ref } = useInView({
    threshold: 0.5,
    rootMargin: "200px",
    onChange: (inView) => {
      if (inView && hasNext && !isLoadingMore) {
        loadMoreJournals();
      }
    },
  });

  if (isMyProfileLoading) return <BaseLoading />;
  if (myProfileError) return <ErrorPage />;
  if (!myProfile) return null;

  const closeCreateJournalModal = () => {
    setIsCreateJournalModalOpen(false);
  };

  return (
    <PullToRefresh
      onRefresh={fetchMyJournals}
      fixedContent={<BottomNav mode="course" activeTab="profile" />}
      restorationPagination={{
        cursor: !isStampMode && hasNext && !isLoadingMore ? nextCursor : null,
        loadMore: loadMoreJournals,
      }}
      disabled={
        isStampMode || isJournalsLoading || isLoadingMore || isSettingsOpen
      }
      className="flex flex-col h-dvh bg-gray-10 pt-[calc(var(--safe-top)+12px)] pb-[var(--bottom-nav-offset)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden gap-2.5"
    >
      {isLogoutModalOpen && (
        <ConfirmModal
          message="로그아웃 하시겠습니까?"
          leftButtonText="로그아웃"
          rightButtonText="취소"
          onClose={handleLogout}
          onConfirm={() => setIsLogoutModalOpen(false)}
        />
      )}
      {isWithdrawalModalOpen && (
        <ConfirmModal
          message={`계정을 영구적으로\n삭제하시겠습니까?`}
          subtitle={`탈퇴 요청 후 7일 이내에 다시 로그인하면 계정이 자동으로\n복구되며, 7일이 지나면 회원 정보가 완전히 삭제됩니다.`}
          leftButtonText="아니오"
          rightButtonText="예"
          onClose={() => setIsWithdrawalModalOpen(false)}
          onConfirm={handleWithdrawal}
        />
      )}
      {isCreateJournalModalOpen && (
        <MyPageModal
          content={`새로운 여행일지를\n작성하시겠습니까?`}
          onClose={closeCreateJournalModal}
          closeBtnText="취소"
          onConfirm={() => navigate("/mypage/journal/unwritten")}
          confirmBtnText="작성하기"
        />
      )}

      {/* 설정 */}
      <section className="flex justify-center">
        <div className="relative flex w-[390px] px-[15px] justify-end">
          <button
            type="button"
            onClick={() => setIsSettingsOpen((prev) => !prev)}
          >
            <Setting />
          </button>
          {isSettingsOpen && (
            <SettingsDropdown
              sections={MENU_SECTIONS}
              onClose={() => setIsSettingsOpen(false)}
            />
          )}
        </div>
      </section>

      {/* 프로필 */}
      <section className="flex justify-center">
        <div className="flex flex-col gap-4 items-center">
          {myProfile.profileImageUrl ? (
            <img
              src={myProfile.profileImageUrl}
              alt={myProfile.nickname}
              className="size-[70px] rounded-full object-cover"
            />
          ) : (
            <ProfileDefault className="size-[70px]" />
          )}
          <div className="flex justify-center gap-[5px]">
            <span className="text-title-01 font-semibold leading-[1.4] tracking-[-0.5px]">
              {myProfile.nickname}
            </span>
            <button
              className="flex items-center justify-center"
              onClick={() => navigate("/mypage/edit")}
            >
              <Edit />
            </button>
          </div>
        </div>
      </section>

      {/* segment */}
      <section className="flex justify-center">
        <div className="flex relative items-center w-[358px] rounded-[36px] bg-gray-30 p-1">
          <button
            onClick={() => selectTab("stamp")}
            className={
              "relative z-10 flex-1 rounded-[28px] text-center py-2 outline-none"
            }
          >
            {isStampMode && (
              <motion.div
                layoutId="pill"
                className="absolute inset-0 rounded-[28px] bg-white"
                transition={{
                  type: "spring",
                  visualDuration: 0.2,
                  bounce: 0.2,
                }}
              />
            )}
            <span
              className={`relative z-10 text-subtitle font-semibold ${
                isStampMode ? "text-gray-100" : "text-gray-60"
              }`}
            >
              스탬프
            </span>
          </button>

          <button
            onClick={() => selectTab("journal")}
            className={
              "relative z-10 flex-1 rounded-[28px] text-center py-2 outline-none"
            }
          >
            {!isStampMode && (
              <motion.div
                layoutId="pill"
                className="absolute inset-0 rounded-[28px] bg-white"
                transition={{
                  type: "spring",
                  visualDuration: 0.2,
                  bounce: 0.2,
                }}
              />
            )}
            <span
              className={`relative z-10 text-subtitle font-semibold ${
                !isStampMode ? "text-gray-100" : "text-gray-60"
              }`}
            >
              여행일지
            </span>
          </button>
        </div>
      </section>

      {/* list */}
      <section className="flex justify-center pb-4">
        {isStampMode ? (
          <StampListView />
        ) : isJournalsLoading ? (
          <p>로딩 중...</p>
        ) : journalsError ? (
          <p>{journalsError}</p>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="grid grid-cols-3 gap-[5px]">
              <button
                className="col-start-1 row-start-1"
                onClick={handleCreateJournal}
              >
                <JournalAdd />
              </button>
              {journals.map((journal) => (
                <button
                  onClick={() =>
                    navigate(`/course/${journal.journalId}`, {
                      state: { fromMyPage: true },
                    })
                  }
                >
                  <JournalPreviewCard
                    key={journal.journalId}
                    line={journal.line.code || journal.line.id}
                    stationName={journal.stationName}
                    journalTitle={journal.title}
                    thumbnailUrl={journal.thumbnailUrl}
                    likeCount={journal.likeCount}
                  />
                </button>
              ))}
            </div>
            {loadMoreError && (
              <div className="flex flex-col items-center gap-2">
                <p className="text-body-02 text-gray-70">{loadMoreError}</p>
                <button
                  type="button"
                  onClick={() => void loadMoreJournals()}
                  className="text-body-02 text-primary-60 underline"
                >
                  다시 시도
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      <div ref={ref} className="h-1 w-full"></div>
    </PullToRefresh>
  );
}
