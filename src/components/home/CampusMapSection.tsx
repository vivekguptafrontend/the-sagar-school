"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/CampusMapSection.module.css";
import { appConst } from "@/constants/appConst";

const campus = appConst.campusMap;
const headingText = [
  campus.titleLead,
  campus.titleHighlight,
  campus.titleSecondLine,
  campus.titleEmphasis,
].join(" ");

export default function CampusMapSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const introductionRef = useRef<HTMLParagraphElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const introduction = introductionRef.current;

    if (
      !heading ||
      !introduction ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const characters = heading.querySelectorAll<HTMLElement>(
        `.${styles.campusTypingChar}`,
      );

      gsap.set(characters, { opacity: 0, y: 8 });
      gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: "top 78%",
          end: "bottom 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
        .to(
          characters,
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.025,
            ease: "power1.out",
          },
          0,
        )
        .fromTo(
          introduction,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          0.25,
        );
    }, heading);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const map = mapRef.current;

    if (
      !map ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        map,
        { width: "100%", marginLeft: 0 },
        {
          width: "100vw",
          marginLeft: -24,
          ease: "none",
          scrollTrigger: {
            trigger: map,
            start: "top 82%",
            end: "top 25%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );
    }, map);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.campusSection}
      aria-labelledby="campus-map-title"
    >
      <header className={styles.campusHeading}>
        <h2
          id="campus-map-title"
          ref={headingRef}
          aria-label={headingText}
        >
          <span className={styles.campusTypingLine} aria-hidden="true">
            {renderCharacters(`${campus.titleLead} `)}
            <strong>{renderCharacters(campus.titleHighlight)}</strong>
          </span>
          <span className={styles.campusTypingLine} aria-hidden="true">
            <em>
              {renderCharacters(
                `${campus.titleSecondLine} ${campus.titleEmphasis}`,
              )}
            </em>
          </span>
        </h2>
        <p ref={introductionRef}>{campus.introduction}</p>
      </header>

      <CampusMap mapRef={mapRef} />
    </section>
  );
}

function renderCharacters(text: string) {
  return Array.from(text).map((character, index) => (
    <span
      className={styles.campusTypingChar}
      key={`${character}-${index}`}
      aria-hidden="true"
    >
      {character}
    </span>
  ));
}

function CampusMap({
  mapRef,
}: {
  mapRef: RefObject<HTMLDivElement | null>;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSpot =
    activeIndex === null ? null : campus.hotspots[activeIndex];

  return (
    <div
      className={styles.campusMap}
      ref={mapRef}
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
