"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/SchoolLifeSection.module.css";
import { appConst } from "@/constants/appConst";

const gallery = appConst.schoolLife;

function GalleryCards({ row }: { row: (typeof gallery.rows)[number] }) {
  return (
    <>
      {row.map((card, index) =>
        card.type === "image" ? (
          <figure
            className={`${styles.schoolLifeCard} ${
              card.size === "wide" ? styles.schoolLifeCardWide : ""
            }`}
            key={`${card.src}-${index}`}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes={card.size === "wide" ? "42vw" : "24vw"}
            />
          </figure>
        ) : (
          <div
            className={`${styles.schoolLifeCard} ${styles.schoolLifeStat} ${
              card.size === "wide" ? styles.schoolLifeCardWide : ""
            }`}
            key={`${card.value}-${index}`}
          >
            <strong>{card.value}</strong>
            {card.label ? <span>{card.label}</span> : null}
            {card.description ? <p>{card.description}</p> : null}
          </div>
        ),
      )}
    </>
  );
}

function GalleryRow({
  row,
  direction,
  label,
  trackRef,
}: {
  row: (typeof gallery.rows)[number];
  direction: "right" | "left";
  label: string;
  trackRef: (node: HTMLDivElement | null) => void;
}) {
  const trackClass =
    direction === "right"
      ? styles.schoolLifeTrackRight
      : styles.schoolLifeTrackLeft;

  return (
    <div className={styles.schoolLifeViewport} role="group" aria-label={label}>
      <div className={styles.schoolLifeTrack} ref={trackRef}>
        <div className={`${styles.schoolLifeAutoTrack} ${trackClass}`}>
          {[0, 1, 2].map((copy) => (
            <div
              className={styles.schoolLifeGroup}
              aria-hidden={copy > 0}
              key={copy}
            >
              <GalleryCards row={row} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SchoolLifeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tracks = trackRefs.current.filter(
      (track): track is HTMLDivElement => track !== null,
    );

    if (
      !section ||
      !title ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.set(title, { opacity: 0, y: 36 });
      gsap.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "top 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tracks.forEach((track, index) => {
        gsap.fromTo(
          track,
          { xPercent: index === 0 ? 0 : -33.333 },
          {
            xPercent: index === 0 ? -33.333 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      className={styles.schoolLifeSection}
      ref={sectionRef}
      aria-labelledby="school-life-title"
    >
      <h2
        className={styles.schoolLifeTitle}
        id="school-life-title"
        ref={titleRef}
      >
       {gallery.titleLead}
        <span><em>{gallery.titleEmphasis}</em>  {gallery.titleEnd} </span>
       
      </h2>
      <GalleryRow
        row={gallery.rows[0]}
        direction="right"
        label={gallery.rowLabels[0]}
        trackRef={(node) => {
          trackRefs.current[0] = node;
        }}
      />
      <GalleryRow
        row={gallery.rows[1]}
        direction="left"
        label={gallery.rowLabels[1]}
        trackRef={(node) => {
          trackRefs.current[1] = node;
        }}
      />
    </section>
  );
}
