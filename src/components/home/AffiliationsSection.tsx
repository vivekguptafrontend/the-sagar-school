import Image from "next/image";
import styles from "../../styles/AffiliationsSection.module.css";
import { appConst } from "@/constants/appConst";

export default function AffiliationsSection() {
  return (
    <section
      className={styles.affiliationsSection}
      aria-labelledby="affiliations-title"
    >
      <h2 className={styles.affiliationsTitle} id="affiliations-title">
        {appConst.affiliations.title}
      </h2>
      <div className={styles.affiliationsLogos}>
        <Image
          src="/assets/images/p-01.png"
          alt={appConst.affiliations.firstAlt}
          width={557}
          height={101}
          sizes="(max-width: 700px) 46vw, 550px"
        />
        <Image
          src="/assets/images/p-02.png"
          alt={appConst.affiliations.secondAlt}
          width={557}
          height={101}
          sizes="(max-width: 700px) 46vw, 550px"
        />
      </div>
    </section>
  );
}
