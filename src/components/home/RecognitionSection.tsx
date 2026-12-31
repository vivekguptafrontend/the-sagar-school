"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "../../styles/RecognitionSection.module.css";
import { appConst } from "@/constants/appConst";

export default function RecognitionSection() {
  const sectionRef = useRef<HTMLElement>(null);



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
            <div className={styles.recognitionRank} >
              #<span>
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
            <div className={styles.recognitionRank} >
              #<span>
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
