"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "../../styles/LifeAtSchoolSection.module.css";
import { appConst } from "@/constants/appConst";

export default function LifeAtSchoolSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const section = appConst.lifeAtSchool;
  const activeItem = section.items[activeIndex];

  return (
    <section
      className={styles.lifeAtSection}
      aria-labelledby="life-at-school-title"
    >
      <div className={styles.lifeAtContent}>
        <h2 id="life-at-school-title">
          {section.titleFirstLine}
          <br />
          {section.titleSecondLine}
        </h2>
        <div className={styles.lifeAtTabs} role="group" aria-label={section.label}>
          {section.items.map((item, index) => (
            <button
              type="button"
              className={styles.lifeAtTab}
              aria-pressed={index === activeIndex}
              key={item.label}
              onClick={() => setActiveIndex(index)}
            >
              <span
                className={styles.lifeAtTabDot}
                aria-hidden="true"
              />
              {item.label}
            </button>
          ))}
        </div>
        <a className={styles.lifeAtExplore} href="#journey">
          {section.explore}
        </a>
      </div>
      <div
        className={styles.lifeAtImageFrame}
        aria-live="polite"
        aria-atomic="true"
      >
        <Image
          key={activeIndex}
          src={activeItem.image}
          alt={activeItem.imageAlt}
          fill
          sizes="(max-width: 760px) 90vw, 58vw"
          priority={activeIndex === 0}
          className={styles.lifeAtImage}
          style={{ objectPosition: activeItem.imagePosition }}
        />
      </div>
    </section>
  );
}
