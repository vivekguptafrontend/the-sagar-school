"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import styles from "../../styles/Banner.module.css";
import { appConst } from "@/constants/appConst";

const slide = appConst.banner.slides[0];

export default function Banner() {
  const monthlyEditionDialogRef = useRef<HTMLDialogElement>(null);

  const openMonthlyEdition = () => {
    monthlyEditionDialogRef.current?.showModal();
  };

  return (
    <section
      className={styles.hero}
      style={{ "--hero-image": "url('/assets/images/school-campus.png')" } as CSSProperties}
    >
      <button
        className={styles.monthRail}
        type="button"
        aria-label={appConst.banner.monthlyEdition}
        aria-haspopup="dialog"
        aria-controls="monthly-edition-dialog"
        onClick={openMonthlyEdition}
      >
        <span>{appConst.banner.monthlyEdition}</span>
      </button>

      <div className={styles.heroContent}>
        <h1>
          <span>{slide.title}</span>
          <em>{slide.accent}</em>
        </h1>
        <p>{slide.description}</p>
        <div className={styles.actions}>
          <a className={styles.primaryAction} href="#visit">{appConst.banner.visit}</a>
          <a className={styles.secondaryAction} href="#about">{appConst.banner.explore}</a>
        </div>
      </div>

      <a className={styles.askButton} href="#enquire">
        <Image
          className={styles.askButtonIcon}
          src="/assets/images/star.png"
          alt=""
          width={25}
          height={25}
          aria-hidden="true"
        />
        {appConst.banner.ask}
      </a>

      <dialog
        className={styles.monthModal}
        id="monthly-edition-dialog"
        ref={monthlyEditionDialogRef}
        aria-labelledby="monthly-edition-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className={styles.monthModalHeader}>
          <div>
            <p>{appConst.banner.monthlyEdition}</p>
            <h2 id="monthly-edition-title">
              {appConst.banner.monthlyEditionTitle}
            </h2>
          </div>
          <button
            className={styles.monthModalClose}
            type="button"
            aria-label={appConst.banner.monthlyEditionClose}
            onClick={() => monthlyEditionDialogRef.current?.close()}
          >
            ×
          </button>
        </div>

        <div className={styles.monthModalBody}>
          <p className={styles.monthModalDescription}>
            {appConst.banner.monthlyEditionDescription}
          </p>
          <div className={styles.monthModalGrid}>
            <div className={styles.monthModalCard}>
              <div className={styles.monthModalCardImage}>
                <Image
                  src="/assets/images/school-campus.png"
                  alt="The Sagar School campus"
                  fill
                  sizes="(max-width: 600px) 84vw, 360px"
                />
              </div>
              <h3>{appConst.banner.monthlyEditionCampus}</h3>
            </div>
            <div className={styles.monthModalCard}>
              <div className={styles.monthModalCardImage}>
                <Image
                  src="/assets/images/life-at-tss-01.png"
                  alt="Life at The Sagar School"
                  fill
                  sizes="(max-width: 600px) 84vw, 360px"
                />
              </div>
              <h3>{appConst.banner.monthlyEditionCommunity}</h3>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
