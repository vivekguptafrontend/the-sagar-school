import Image from "next/image";
import styles from "../../styles/FounderMessageSection.module.css";
import { appConst } from "@/constants/appConst";

export default function FounderMessageSection() {
  return (
    <section className={styles.founderMessage} aria-label={appConst.founderMessage.attribution}>
      <Image
        className={styles.founderTowerMark}
        src="/assets/images/mark-01.png"
        alt=""
        width={454}
        height={777}
        aria-hidden="true"
      />
      <Image
        className={styles.founderGrowthMark}
        src="/assets/images/mark-02.png"
        alt=""
        width={1097}
        height={211}
        aria-hidden="true"
      />

      <div className={styles.founderPortraitFrame}>
        <Image
          src="/assets/images/profile.png"
          alt={appConst.founderMessage.imageAlt}
          fill
          priority
          sizes="(max-width: 700px) 80vw, 25vw"
        />
      </div>

      <div className={styles.founderContent}>
        <span className={styles.openingQuote} aria-hidden="true">“</span>
        {/* <h2>
          {appConst.founderMessage.quoteLead}
          <span>{appConst.founderMessage.quoteHighlight}</span>
          {appConst.founderMessage.quoteEnd}
        </h2> */}
        <p className={styles.founderSummary}>{appConst.founderMessage.summary}</p>
        <div className={styles.founderFooter}>
          <div className={styles.founderAttribution}>
            <strong>– {appConst.founderMessage.attribution}</strong>
            <span>{appConst.founderMessage.role}</span>
          </div>
          {/* <a className={styles.founderAboutLink} href="/">
            <span>{appConst.founderMessage.readFull}</span>
            <span aria-hidden="true">→</span>
          </a> */}
        </div>
      </div>
    </section>
  );
}
