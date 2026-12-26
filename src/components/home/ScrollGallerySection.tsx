"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import styles from "../../styles/ScrollGallerySection.module.css";
import { appConst } from "@/constants/appConst";

const gallery = appConst.schoolGallery;
const slides = gallery.images.map(({ src, alt }) => ({ src, alt }));

export default function ScrollGallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const cards = cardsRef.current;
    const message = messageRef.current;
    const brand = brandRef.current;
    const logo = logoRef.current;

    if (
      !section ||
      !stage ||
      !cards ||
      !message ||
      !brand ||
      !logo ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const cardElements = Array.from(
      cards.querySelectorAll<HTMLElement>(`.${styles.scrollGalleryCard}`),
    );

    const context = gsap.context(() => {
      gsap.set(cardElements, {
        opacity: 0,
        y: 48,
        scale: 0.72,
        transformOrigin: "center bottom",
      });
      gsap.set(message, { opacity: 0, y: 24 });
      gsap.set(brand, { opacity: 0, visibility: "hidden" });
      gsap.set(logo, { opacity: 0, visibility: "hidden", scale: 0.12 });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: stage,
          pinSpacing: false,
          start: "top top",
          end: () => `+=${Math.max(1, section.offsetHeight - stage.offsetHeight)}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
        .to(cardElements, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.055,
          ease: "power3.out",
        }, 0)
        .to(
          message,
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: "power3.out",
          },
          0.12,
        )
        .to(cardElements, {
          x: (index) => getGalleryExitVector(cardElements[index]).x,
          y: (index) => getGalleryExitVector(cardElements[index]).y,
          opacity: 0,
          scale: 0.82,
          duration: 0.58,
          ease: "none",
        }, 0.52)
        .to(message, {
          opacity: 0,
          y: -70,
          scale: 1.18,
          duration: 0.28,
          ease: "none",
        }, 0.52)
        .set(brand, { visibility: "visible" }, 0.82)
        .to(brand, {
          opacity: 1,
          duration: 0.18,
          ease: "none",
        }, 0.82)
        .set(logo, { visibility: "visible" }, 0.94)
        .to(logo, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        }, 0.94);
    }, stage);

    return () => context.revert();
  }, []);

  return (
    <section className={styles.scrollGallerySection} ref={sectionRef}>
      <div className={styles.scrollGalleryStage} ref={stageRef}>
        <div className={styles.scrollGalleryCards} ref={cardsRef}>
          {gallery.images.map((image, index) => (
            <figure
              className={styles.scrollGalleryCard}
              key={image.src}
              data-gallery-card={index + 1}
            >
              <button
                className={styles.scrollGalleryImageButton}
                type="button"
                aria-label={`${gallery.openImage} ${index + 1}: ${image.alt}`}
                aria-haspopup="dialog"
                onClick={() => setSelectedIndex(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 700px) 14vw, 11vw"
                />
              </button>
              <a className={styles.scrollGalleryVisit} href="#enquire">
                {gallery.visit} <span>→</span>
              </a>
            </figure>
          ))}
        </div>

        <div className={styles.scrollGalleryCenter}>
          <div className={styles.scrollGalleryMessage} ref={messageRef}>
            <p>
              {gallery.quoteLead} <em>{gallery.quoteEmphasis}</em>
              {gallery.quoteEnd}
            </p>
            {/* <a href="#enquire" className={styles.scrollGalleryAction}>
              {gallery.visit}
              <span aria-hidden="true">→</span>
            </a> */}
          </div>
        </div>

        <div className={styles.scrollGalleryBrand} ref={brandRef}>
          <div className={styles.scrollGalleryBrandLogo} ref={logoRef}>
            <Image
              src={gallery.logoImage}
              alt={gallery.logoAlt}
              width={504}
              height={108}
              sizes="(max-width: 700px) 72vw, 520px"
            />
          </div>
        </div>
      </div>

      <Lightbox
        open={selectedIndex !== null}
        close={() => setSelectedIndex(null)}
        index={selectedIndex ?? 0}
        slides={slides}
        plugins={[Zoom]}
      />
    </section>
  );
}

function getGalleryExitVector(card: HTMLElement) {
  const parent = card.parentElement;
  if (!parent) return { x: 0, y: 0 };

  const centerX =
    card.offsetLeft + card.offsetWidth / 2 - parent.clientWidth / 2;
  const centerY =
    card.offsetTop + card.offsetHeight / 2 - parent.clientHeight / 2;
  const distance = Math.hypot(centerX, centerY) || 1;
  const viewportDiagonal = Math.hypot(window.innerWidth, window.innerHeight);

  return {
    x: (centerX / distance) * viewportDiagonal,
    y: (centerY / distance) * viewportDiagonal,
  };
}
