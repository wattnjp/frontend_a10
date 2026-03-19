'use client'
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import styles from "./banner.module.css";

const covers = [
  '/img/cover.jpg',
  '/img/cover2.jpg',
  '/img/cover3.jpg',
  '/img/cover4.jpg',
]

export default function Banner() {
  const [coverIdx, setCoverIdx] = useState(0)
  const router = useRouter()
  const { data: session } = useSession()

  const handleImageClick = () => {
    setCoverIdx((prev) => (prev + 1) % covers.length)
  }

  return (
    <div className={styles.banner}>
      <Image
        src={covers[coverIdx]}
        alt="Banner background"
        fill
        className={styles.bannerImage}
        priority
        onClick={handleImageClick}
        style={{ cursor: 'pointer' }}
      />
      <div className={styles.overlay}>
        {session && (
          <div className="absolute top-4 right-4 text-white font-semibold text-lg">
            Welcome {session.user.name}
          </div>
        )}
        <h1 className={styles.tagline}>where every event finds its venue</h1>
        <p className={styles.description}>
          บริการสถานที่จัดเลี้ยงครบวงจร รองรับทุกงานอีเวนต์ ทั้งงานแต่งงาน งานประชุม และงานสังสรรค์
        </p>
        <button
          onClick={() => router.push('/venue')}
          className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Select Venue
        </button>
      </div>
    </div>
  );
}
