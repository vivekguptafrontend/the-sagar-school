"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "../../styles/CampusMapSection.module.css";
import { appConst } from "@/constants/appConst";

const campus = appConst.campusMap;

export default function CampusMapSection() {
  return (
    <section
      className={styles.campusSection}
      aria-labelledby="campus-map-title"
    >
      <header className={styles.campusHeading}>
        <h2 id="campus-map-title">
            {campus.titleLead} <strong>{campus.titleHighlight}</strong>
          <span>
           <em> {campus.titleSecondLine} {campus.titleEmphasis}</em>
          </span>
        </h2>
        <p>{campus.introduction}</p>
      </header>

      <CampusMap />
    </section>
  );
}

function CampusMap() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSpot =
    activeIndex === null ? null : campus.hotspots[activeIndex];

  return (
    <div
      className={styles.campusMap}
      onPointerLeave={() => setActiveIndex(null)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setActiveIndex(null);
        }
      }}
    >
      <Image
        className={styles.campusMapImage}
        src={campus.image}
        alt={campus.imageAlt}
        fill
        sizes="(max-width: 700px) 100vw, 90vw"
      />
      <div className={styles.campusMapShade} aria-hidden="true" />
      {campus.hotspots.map((spot, index) => (
        <button
          className={`${styles.campusHotspot} ${
            activeIndex === index ? styles.campusHotspotActive : ""
          }`}
          key={spot.number}
          type="button"
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          aria-label={`${campus.openLocation} ${spot.number}: ${spot.title}`}
          aria-expanded={activeIndex === index}
          onPointerEnter={() => setActiveIndex(index)}
          onFocus={() => setActiveIndex(index)}
          onClick={() => setActiveIndex(index)}
        >
          {spot.number}
        </button>
      ))}

      {activeSpot ? (
        <article className={styles.campusInfoCard} aria-live="polite">
          <button
            className={styles.campusInfoClose}
            type="button"
            aria-label={campus.closeCard}
            onClick={() => setActiveIndex(null)}
          >
            ×
          </button>
          <h3>{activeSpot.title}</h3>
          <p>{activeSpot.description}</p>
          <div className={styles.campusInfoImage}>
            <Image
              src={activeSpot.image}
              alt={activeSpot.imageAlt}
              fill
              sizes="(max-width: 700px) 86vw, 28vw"
            />
          </div>
        </article>
      ) : null}
    </div>
  );
}
