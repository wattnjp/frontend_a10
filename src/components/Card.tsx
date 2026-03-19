'use client'
import Image from "next/image";
import Link from "next/link";
import InteractiveCard from "./InteractiveCard";
import Rating from '@mui/material/Rating';

interface CardProps {
  vid?: string;
  venueName?: string;
  imgSrc?: string;
  rating?: number;
  onRatingChange?: (venueName: string, value: number) => void;
}

export default function Card({
  vid = '',
  venueName = "The Grand Venue",
  imgSrc = "/img/grandvenue.jpg",
  rating = 0,
  onRatingChange,
}: CardProps) {
  return (
    <InteractiveCard className="overflow-hidden w-80 border border-gray-100">
      <Link href={`/venue/${vid}`}>
        <div className="relative w-full h-52">
          <Image
            src={imgSrc}
            alt={venueName}
            fill
            className="object-cover"
          />
        </div>
        <div className="px-4 pt-4 pb-2">
          <h2 className="text-lg font-semibold text-black">{venueName}</h2>
          <p className="text-sm text-black mt-1">
            สถานที่จัดเลี้ยงระดับพรีเมียม รองรับได้สูงสุด 500 ท่าน พร้อมอุปกรณ์ครบครัน เหมาะสำหรับทุกงานอีเวนต์ของคุณ
          </p>
        </div>
      </Link>
      {onRatingChange !== undefined && (
        <div className="px-4 pb-4">
          <div
            data-testid={`${venueName} Rating`}
            id={`${venueName} Rating`}
          >
            <Rating
              name={`${venueName} Rating`}
              value={rating}
              onChange={(_, newValue) => onRatingChange(venueName, newValue ?? 0)}
            />
          </div>
        </div>
      )}
    </InteractiveCard>
  );
}
