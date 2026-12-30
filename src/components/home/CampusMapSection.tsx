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
  const mapImageRef = useRef<HTMLImageElement>(null);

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
      const typingTimeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        onRepeat: () => {
          gsap.set(characters, { opacity: 0, y: 8 });
        },
      })
        .to(
          characters,
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            stagger: 0.022,
            ease: "power2.out",
          },
          0,
        );

      gsap.fromTo(
        introduction,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        },
      );
    }, heading);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const sourceImage = mapImageRef.current;
    const targetCard = document.querySelector<HTMLElement>(
      '[data-gallery-card="8"]',
    );
    const targetImage = targetCard?.querySelector<HTMLImageElement>("img");

    if (
      !sourceImage ||
      !targetCard ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const floatingImage = sourceImage.cloneNode(true) as HTMLImageElement;
    floatingImage.alt = "";
    floatingImage.setAttribute("aria-hidden", "true");
    Object.assign(floatingImage.style, {
      position: "fixed",
      zIndex: "9",
      objectFit: "cover",
      pointerEvents: "none",
      opacity: "0",
      display: "none",
      transform: "none",
    });
    document.body.append(floatingImage);
    if (targetImage) {
      targetImage.style.setProperty("opacity", "1", "important");
      targetImage.style.setProperty("visibility", "visible", "important");
    }
    sourceImage.style.setProperty("opacity", "1", "important");

    let startRect: DOMRect | null = sourceImage.getBoundingClientRect();
    let settled = false;
    let syncFrame: number | null = null;
    let transferActive = false;

    const resetFloatingImage = () => {
      settled = false;
      if (syncFrame !== null) {
        cancelAnimationFrame(syncFrame);
        syncFrame = null;
      }
      document.body.append(floatingImage);
      Object.assign(floatingImage.style, {
        position: "fixed",
        zIndex: "9",
        opacity: "0",
        visibility: "hidden",
        display: "none",
        borderRadius: "0",
      });
      sourceImage.style.setProperty("opacity", "1", "important");
      if (targetImage) {
        targetImage.style.setProperty("opacity", "1", "important");
        targetImage.style.setProperty("visibility", "visible", "important");
      }
    };

    const syncSettledRect = () => {
      if (!settled) return;

      const targetRect = targetCard.getBoundingClientRect();
      Object.assign(floatingImage.style, {
        left: `${targetRect.left}px`,
        top: `${targetRect.top}px`,
        width: `${targetRect.width}px`,
        height: `${targetRect.height}px`,
        borderRadius: getComputedStyle(targetCard).borderRadius,
      });
      syncFrame = requestAnimationFrame(syncSettledRect);
    };

    const setFloatingRect = (progress: number) => {
      if (!startRect || !transferActive) return;

      const targetRect = targetCard.getBoundingClientRect();
      const interpolate = (start: number, end: number) =>
        start + (end - start) * progress;

      const left = interpolate(startRect.left, targetRect.left);
      const top = interpolate(startRect.top, targetRect.top);
      const width = interpolate(startRect.width, targetRect.width);
      const height = interpolate(startRect.height, targetRect.height);
      const stickyHeader = document.querySelector<HTMLElement>("body > header");
      const headerRect = stickyHeader?.getBoundingClientRect();
      const headerBottom =
        stickyHeader && getComputedStyle(stickyHeader).position === "fixed"
          ? headerRect?.bottom ?? 82
          : 0;

      floatingImage.style.left = `${left}px`;
      floatingImage.style.top = `${Math.max(top, headerBottom)}px`;
      floatingImage.style.width = `${width}px`;
      floatingImage.style.height = `${height}px`;
      floatingImage.style.opacity = progress > 0.01 ? "1" : "0";
      floatingImage.style.visibility =
        progress > 0.01 ? "visible" : "hidden";
      floatingImage.style.display =
        progress > 0.01 ? "block" : "none";
      floatingImage.style.borderRadius =
        progress > 0.8 ? getComputedStyle(targetCard).borderRadius : "0";

      if (
        left > window.innerWidth ||
        left + width < 0 ||
        top > window.innerHeight ||
        top + height < 0
      ) {
        resetFloatingImage();
        return;
      }

      sourceImage.style.setProperty(
        "opacity",
        progress > 0.01 ? "0" : "1",
        "important",
      );
      if (targetImage) {
        targetImage.style.setProperty(
          "visibility",
          progress > 0.01 ? "hidden" : "visible",
          "important",
        );
      }

      if (progress >= 0.995 && !settled) {
        settled = true;
        if (targetImage) {
          targetImage.style.setProperty("opacity", "1", "important");
          targetImage.style.setProperty("visibility", "visible", "important");
        }
        floatingImage.style.opacity = "0";
        floatingImage.style.visibility = "hidden";
        floatingImage.style.display = "none";
        if (syncFrame !== null) {
          cancelAnimationFrame(syncFrame);
          syncFrame = null;
        }
      } else if (progress < 0.995 && settled) {
        resetFloatingImage();
      }
    };

    const captureStartRect = () => {
      startRect = sourceImage.getBoundingClientRect();
    };

    const progress = { value: 0 };
    const tween = gsap.to(progress, {
      value: 1,
      ease: "none",
      onUpdate: () => setFloatingRect(progress.value),
      scrollTrigger: {
        trigger: mapRef.current,
        start: "bottom 60%",
        endTrigger: targetCard,
        end: "top 35%",
        scrub: 0.15,
        invalidateOnRefresh: true,
        onEnter: () => {
          transferActive = true;
          captureStartRect();
        },
        onEnterBack: () => {
          transferActive = true;
          captureStartRect();
          resetFloatingImage();
        },
        onLeave: () => {
          transferActive = false;
          resetFloatingImage();
        },
        onLeaveBack: () => {
          transferActive = false;
          resetFloatingImage();
        },
        onRefresh: captureStartRect,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      if (syncFrame !== null) cancelAnimationFrame(syncFrame);
      if (targetImage) {
        targetImage.style.setProperty("opacity", "1", "important");
        targetImage.style.setProperty("visibility", "visible", "important");
      }
      sourceImage.style.setProperty("opacity", "1", "important");
      floatingImage.remove();
    };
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

      <CampusMap mapRef={mapRef} mapImageRef={mapImageRef} />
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
  mapImageRef,
}: {
  mapRef: RefObject<HTMLDivElement | null>;
  mapImageRef: RefObject<HTMLImageElement | null>;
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
        ref={mapImageRef}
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
