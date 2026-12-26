"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/JourneySection.module.css";
import { appConst } from "@/constants/appConst";

const journeyItems = appConst.journey.items;

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollTriggerRef = useRef<{ start: number; end: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const context = gsap.context(() => {
      const lastIndex = journeyItems.length - 1;
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "journey-scroll-slider",
          trigger: section,
          pin: sticky,
          pinSpacing: true,
          start: "top top",
          end: () => `+=${window.innerHeight * lastIndex}`,
          scrub: prefersReducedMotion ? false : 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: lastIndex && !prefersReducedMotion
            ? {
                snapTo: 1 / lastIndex,
                delay: 0.05,
                duration: { min: 0.15, max: 0.45 },
                ease: "power1.inOut",
              }
            : undefined,
          onUpdate: (self) => {
            const nextIndex = Math.round(self.progress * lastIndex);
            setActiveIndex((current) =>
              current === nextIndex ? current : nextIndex,
            );
          },
        },
      });

      for (let index = 1; index < journeyItems.length; index += 1) {
        const transitionAt = index - 1;
        const previousImage = imageRefs.current[index - 1];
        const nextImage = imageRefs.current[index];

        if (!previousImage || !nextImage) continue;

        timeline.fromTo(
          previousImage,
          { autoAlpha: 1, x: 0 },
          { autoAlpha: 0, x: -28, duration: 1, ease: "none" },
          transitionAt,
        );
        timeline.fromTo(
          nextImage,
          { autoAlpha: 0, x: 28 },
          { autoAlpha: 1, x: 0, duration: 1, ease: "none" },
          transitionAt,
        );
      }

      scrollTriggerRef.current = timeline.scrollTrigger ?? null;
    }, section);

    return () => {
      context.revert();
      scrollTriggerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;

    if (
      !section ||
      !heading ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.set(heading, { opacity: 0, y: 36 });
      gsap.to(heading, {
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
    }, section);

    return () => context.revert();
  }, []);

  const scrollToItem = (index: number) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger) return;
    const progress = index / Math.max(1, journeyItems.length - 1);

    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      className={styles.journeySection}
      id="journey"
      aria-label={appConst.journey.timelineLabel}
      ref={sectionRef}
    >
      <div className={styles.journeySticky} ref={stickyRef}>
        <div className={styles.journeyImage}>
          {journeyItems.map((item, index) => (
            <div
              className={styles.journeyImageSlide}
              key={item.year}
              ref={(element) => {
                imageRefs.current[index] = element;
              }}
              style={{
                opacity: index === 0 ? 1 : 0,
                transform: index === 0 ? "translateX(0)" : "translateX(28px)",
              }}
              aria-hidden={index !== activeIndex}
            >
              <Image
                src={item.image}
                alt={index === activeIndex ? item.imageAlt : ""}
                fill
                priority={index === 0}
                sizes="(max-width: 700px) 100vw, 45vw"
              />
            </div>
          ))}
        </div>

        <div className={styles.journeyContent}>
          <h2 ref={headingRef}>
            {appConst.journey.titleLead}
            <em>{appConst.journey.titleAccent}</em>
          </h2>
          <ol className={styles.journeyTimeline}>
            {journeyItems.map((item, index) => (
              <li key={item.year}>
                <button
                  type="button"
                  className={`${styles.journeyEntry} ${
                    index === activeIndex ? styles.activeJourneyEntry : ""
                  }`}
                  aria-current={index === activeIndex ? "step" : undefined}
                  onClick={() => scrollToItem(index)}
                >
                  <span className={styles.journeyMarker} aria-hidden="true" />
                  <span className={styles.journeyYear}>{item.year}</span>
                  <span className={styles.journeyDivider} aria-hidden="true" />
                  <span className={styles.journeyDetails}>
                    <strong>{item.heading}</strong>
                    <span>{item.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
