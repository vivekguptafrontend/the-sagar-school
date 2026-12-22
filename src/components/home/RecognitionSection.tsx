import Image from "next/image";
import styles from "../../styles/RecognitionSection.module.css";
import { appConst } from "@/constants/appConst";

export default function RecognitionSection() {
  return (
    <section
      className={styles.recognition}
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
            src="/assets/images/rank-01.png"
            alt={appConst.recognition.indiaRankAlt}
            width={290}
            height={200}
          />
        </div>
        <div className={styles.recognitionBadge}>
          <Image
            src="/assets/images/rank-02.png"
            alt={appConst.recognition.rajasthanRankAlt}
            width={290}
            height={200}
          />
        </div>
      </div>
    </section>
  );
}
