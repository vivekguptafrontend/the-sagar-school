"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "../../styles/UpcomingEventsSection.module.css";
import { appConst } from "@/constants/appConst";

const eventSlides = appConst.upcomingEvents.slides;

export default function UpcomingEventsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const slide = eventSlides[activeIndex] ?? eventSlides[0];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((current) => (current + 1) % eventSlides.length);
      }
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const image = imageRef.current;
    const content = contentRef.current;

    if (
      !image ||
      !content ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        image,
        { opacity: 0, scale: 1.04, x: -28 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 0.65,
          ease: "power3.out",
        },
      );
      gsap.fromTo(
        content,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
        },
      );
    });

    return () => context.revert();
  }, [activeIndex]);

  return (
    <section
      className={styles.upcomingEvents}
      aria-label={appConst.upcomingEvents.label}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          pausedRef.current = false;
        }
      }}
    >
      <div
        className={styles.upcomingEventImage}
        key={slide.image}
        ref={imageRef}
      >
        <Image
          src={slide.image}
          alt={slide.imageAlt}
          fill
          sizes="(max-width: 700px) 100vw, 45vw"
          priority={activeIndex === 0}
        />
      </div>
      <div
        className={styles.upcomingEventContent}
        key={slide.title}
        ref={contentRef}
      >
        {/* <span className={styles.upcomingEventLabel}>
          {appConst.upcomingEvents.eyebrow}
        </span> */}
        <h2>{slide.title}</h2>
        <p>{slide.description}</p>
        <div className={styles.upcomingEventMeta}>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="16" rx="2" />
              <path d="M7.5 3v4M16.5 3v4M4 9.5h16" />
            </svg>
            {slide.date}
          </span>
          {/* <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {slide.location}
          </span> */}
        </div> 
        {/* <a className={styles.upcomingEventLink} href={slide.href}>
          {slide.action}  <span>→</span>
        </a> */}
      </div>
    </section>
  );
}
