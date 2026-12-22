"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "../../styles/FamilySection.module.css";
import { appConst } from "@/constants/appConst";

export default function FamilySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = appConst.family.slides;
  const slide = slides[activeSlide];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className={styles.familySection} aria-label={appConst.family.label}>
      <div className={styles.familyPanel}>
        <div className={styles.familyCopy} key={slide.src}>
          <blockquote>{slide.quote}</blockquote>
          <div className={styles.familyAttribution}>
            <h3>
            <strong>{slide.attribution}</strong>
            <span>{slide.relationship}</span>
            </h3>
          </div>
        </div>

        <div className={styles.familySlider}>
          <div className={styles.familyImage} key={slide.src}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={activeSlide === 0}
              sizes="(max-width: 700px) 100vw, 60vw"
            />
          </div>
        </div>
      </div>

      <div className={styles.familyDots} role="group" aria-label={appConst.family.chooseSlide}>
        {slides.map((item, index) => (
          <button
            type="button"
            key={item.src}
            className={index === activeSlide ? styles.activeFamilyDot : ""}
            aria-label={`${appConst.family.slideLabel} ${index + 1}: ${item.attribution}`}
            aria-current={index === activeSlide ? "true" : undefined}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}
