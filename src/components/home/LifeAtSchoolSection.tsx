"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/LifeAtSchoolSection.module.css";
import { appConst } from "@/constants/appConst";

export default function LifeAtSchoolSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const section = appConst.lifeAtSchool;
  const activeItem = section.items[activeIndex];

  useEffect(() => {
    section.items.forEach((item) => {
      const image = new window.Image();
      image.src = item.image;
    });
  }, [section.items]);

  useEffect(() => {
    const frame = imageRef.current;
    if (!frame) return;

    const image = frame.querySelector<HTMLImageElement>("img");
    if (!image) return;

    const reveal = () => {
      image.style.opacity = "1";
      image.style.visibility = "visible";
    };

    if (image.complete) {
      reveal();
      return;
    }

    image.addEventListener("load", reveal, { once: true });
    return () => image.removeEventListener("load", reveal);
  }, [activeIndex]);

  useEffect(() => {
    const sectionElement = sectionRef.current;
    const title = titleRef.current;

    if (
      !sectionElement ||
      !title ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.set(title, { opacity: 0, x: -70 });
      gsap.to(title, {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionElement,
          start: "top 78%",
          end: "top 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }, sectionElement);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.lifeAtSection}
      ref={sectionRef}
      aria-labelledby="life-at-school-title"
    >
      <div className={styles.lifeAtContent}>
        <h2 id="life-at-school-title" ref={titleRef}>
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
        ref={imageRef}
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
          loading={activeIndex === 0 ? "eager" : "lazy"}
          className={styles.lifeAtImage}
          style={{ objectPosition: activeItem.imagePosition }}
        />
      </div>
    </section>
  );
}
