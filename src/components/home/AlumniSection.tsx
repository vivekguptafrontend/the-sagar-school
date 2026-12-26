"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/AlumniSection.module.css";
import { appConst } from "@/constants/appConst";

const firstColumnImages = appConst.alumni.images.slice(0, 2);
const secondColumnImages = appConst.alumni.images.slice(2);
const imageGroups = [firstColumnImages, secondColumnImages];

export default function AlumniSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;

    if (
      !section ||
      !copy ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const elements = copy.querySelectorAll<HTMLElement>("h2, p, a");

      gsap.set(elements, { opacity: 0, y: 36 });
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.12,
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

  return (
    <section className={styles.alumni} id="alumni" ref={sectionRef}>
      <div className={styles.alumniCopy} ref={copyRef}>
        <div>
          <h2>{appConst.alumni.title}</h2>
          <p>{appConst.alumni.description}</p>
        </div>
        <a className={styles.alumniLink} href="#enquire">
          {appConst.alumni.join}
            →
        </a>
      </div>

      <div className={styles.alumniGallery} aria-label={appConst.alumni.title}>
        {imageGroups.map((images, columnIndex) => (
          <div
            className={`${styles.alumniColumn} ${
              columnIndex === 0 ? styles.alumniColumnUp : styles.alumniColumnDown
            }`}
            key={columnIndex}
          >
            {[0, 1].map((groupIndex) => (
              <div
                className={styles.alumniImageGroup}
                aria-hidden={groupIndex === 1}
                key={groupIndex}
              >
                {images.map((image, imageIndex) => (
                  <div
                    className={styles.alumniCard}
                    key={`${groupIndex}-${image.src}`}
                  >
                    <Image
                      src={image.src}
                      alt={groupIndex === 0 ? image.alt : ""}
                      fill
                      sizes="(max-width: 350px) 42vw, 22vw"
                      priority={columnIndex === 0 && imageIndex === 0 && groupIndex === 0}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
