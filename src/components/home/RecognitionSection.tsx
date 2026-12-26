"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/RecognitionSection.module.css";
import { appConst } from "@/constants/appConst";

export default function RecognitionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rankRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const ranks = rankRefs.current.filter(
      (rank): rank is HTMLSpanElement => rank !== null,
    );

    if (
      !section ||
      ranks.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const targets = [3, 1];
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "top 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      ranks.forEach((rank, index) => {
        const counter = { value: 0 };
        rank.textContent = "0";
        timeline.to(
          counter,
          {
            value: targets[index],
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              rank.textContent = String(Math.round(counter.value));
            },
          },
          0,
        );
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.recognition}
      id="recognition"
      ref={sectionRef}
      aria-label={appConst.recognition.label}
    >
      <div className={styles.recognitionInner}>
        <h2 className={styles.recognitionTitle}>
          <span>{appConst.recognition.titleLineOne}</span>
          <span>{appConst.recognition.titleLineTwo}</span>
          <em>{appConst.recognition.titleLineThree}</em>
        </h2>
        <div className={styles.recognitionBadge}>
          <Image
            src="/assets/images/rank-04.png"
            alt={appConst.recognition.indiaRankAlt}
            width={290}
            height={200}
          />
          <div className={styles.recognitionRank} aria-label="Rank 3">
            #<span
              ref={(node) => {
                rankRefs.current[0] = node;
              }}
              aria-hidden="true"
            >
              3
            </span>
          </div>
        </div>
        <div className={styles.recognitionBadge}>
          <Image
            src="/assets/images/rank-03.png"
            alt={appConst.recognition.rajasthanRankAlt}
            width={290}
            height={200}
          />
          <div className={styles.recognitionRank} aria-label="Rank 1">
            #<span
              ref={(node) => {
                rankRefs.current[1] = node;
              }}
              aria-hidden="true"
            >
              1
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
