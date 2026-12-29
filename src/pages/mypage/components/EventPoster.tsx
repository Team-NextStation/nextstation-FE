import { useState } from "react";
import EventImageModal from "./EventImageModal";

interface EventPosterProps {
  imageSrc: string;
}

export default function EventPoster({ imageSrc }: EventPosterProps) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      {/* 모달 */}
      {isImageOpen && (
        <EventImageModal
          imageSrc={imageSrc}
          onClose={() => setIsImageOpen(false)}
        />
      )}

      <button
        type="button"
        onClick={() => setIsImageOpen(true)}
        aria-label="이미지 크게 보기"
        className="w-[210px] h-[294px] self-center border rounded-xl overflow-hidden"
      >
        <img
          src={imageSrc}
          alt="이벤트 포스터"
          className="w-full h-full object-cover"
        />
      </button>
    </>
  );
}
