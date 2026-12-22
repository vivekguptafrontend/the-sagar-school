"use client";

import { useEffect, useState } from "react";
import styles from "../../styles/AnnouncementSlider.module.css";
import { appConst } from "@/constants/appConst";

const announcementCopies = Array.from({ length: 4 });
const announcements = appConst.announcement.slides;

export default function AnnouncementSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const activeAnnouncement = announcements[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % announcements.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      className={styles.announcement}
      aria-label={appConst.announcement.ariaLabel}
    >
      <div className={styles.announcementTrack}>
        <p className={styles.srOnly} aria-live="polite">
          {activeAnnouncement}
        </p>
        {[0, 1].map((group) => (
          <div
            className={styles.announcementGroup}
            key={group}
            aria-hidden="true"
          >
            {announcementCopies.map((_, index) => (
              <span className={styles.announcementItem} key={index}>
                {activeAnnouncement}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
