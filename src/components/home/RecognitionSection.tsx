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
    let cleanupScrollListener: (() => void) | undefined;
    const context = gsap.context(() => {
      const starts = [8, 5];
      const targets = [3, 1];
      const counters: Array<{ value: number }> = [];
      const timeline = gsap.timeline();

      ranks.forEach((rank, index) => {
        const counter = { value: starts[index] };
        counters[index] = counter;
        rank.textContent = String(starts[index]);
        timeline.to(
          counter,
          {
            value: targets[index],
            duration: 2.4,
            ease: "sine.inOut",
            onUpdate: () => {
              rank.textContent = String(Math.round(counter.value));
            },
          },
          0,
        );
      });

      let scrollTimeout: number | undefined;
      const handleScroll = () => {
        window.clearTimeout(scrollTimeout);
        scrollTimeout = window.setTimeout(() => {
          counters.forEach((counter, index) => {
            counter.value = starts[index];
            ranks[index].textContent = String(starts[index]);
          });
          timeline.restart();
        }, 120);
      };
      window.addEventListener("scroll", handleScroll, { passive: true });

      cleanupScrollListener = () => {
        window.clearTimeout(scrollTimeout);
        window.removeEventListener("scroll", handleScroll);
      };
    }, section);

    return () => {
      cleanupScrollListener?.();
      context.revert();
    };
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
          <div className={styles.recognitionMedal}>
            <Image
              src="/assets/images/rank-05.png"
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
          <div className={styles.recognitionLabel}>In India</div>
        </div>
        <div className={styles.recognitionBadge}>
          <div className={styles.recognitionMedal}>
            <Image
              src="/assets/images/rank-05.png"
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
          <div className={styles.recognitionLabel}>In Rajasthan</div>
        </div>
      </div>
    </section>
  );
}
