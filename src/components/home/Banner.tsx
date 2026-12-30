"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/Banner.module.css";
import { appConst } from "@/constants/appConst";

const slide = appConst.banner.slides[0];

export default function Banner() {
  const [hoveredAction, setHoveredAction] = useState<
    "primary" | "secondary" | null
  >(null);
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const monthlyEditionDialogRef = useRef<HTMLDialogElement>(null);

  const openMonthlyEdition = () => {
    monthlyEditionDialogRef.current?.showModal();
  };

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    const description = descriptionRef.current;
    const actions = actionsRef.current;

    if (
      !hero ||
      !title ||
      !description ||
      !actions ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
        .to(title, { y: -70, opacity: 0, ease: "none" }, 0)
        .to(description, { y: -55, opacity: 0, ease: "none" }, 0.05);

      gsap.to(actions, {
        y: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.hero}
      id="about"
      ref={heroRef}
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
        <h1 ref={titleRef}>
          <span>{slide.title}</span>
          <em>{slide.accent}</em>
        </h1>
        <p ref={descriptionRef}>{slide.description}</p>
        <div className={styles.actions} ref={actionsRef}>
          <a
            className={`${styles.primaryAction} ${
              hoveredAction !== "secondary" ? styles.actionActive : ""
            }`}
            href="#visit"
            onMouseEnter={() => setHoveredAction("primary")}
            onMouseLeave={() => setHoveredAction(null)}
          >
            {appConst.banner.visit}
          </a>
          <a
            className={`${styles.secondaryAction} ${
              hoveredAction === "secondary" ? styles.actionActive : ""
            }`}
            href="#about"
            onMouseEnter={() => setHoveredAction("secondary")}
            onMouseLeave={() => setHoveredAction(null)}
          >
            {appConst.banner.explore}
          </a>
        </div>
      </div>

      <a className={styles.askButton} href="#enquire">
        <Image
          className={styles.askButtonIcon}
          src="/assets/images/star.png"
          alt=""
          width={20}
          height={20}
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
