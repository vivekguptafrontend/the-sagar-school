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
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const centerMessageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const centerMessage = centerMessageRef.current;
    const quote = quoteRef.current;
    const brand = brandRef.current;
    const logo = logoRef.current;
    if (
      !section ||
      !stage ||
      !centerMessage ||
      !quote ||
      !brand ||
      !logo ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: stage,
          pinSpacing: false,
          start: "top top",
          end: () => `+=${Math.max(1, section.offsetHeight - stage.offsetHeight)}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      const cards = cardRefs.current.filter(
        (card): card is HTMLElement => card !== null,
      );

      gsap.set([...cards, quote], {
        opacity: 0,
        y: 28,
      });
      timeline.to(
        cards,
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: "power2.out",
        },
        0,
      );
      timeline.fromTo(
        quote,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out",
        },
        0.18,
      );
      timeline.to(
        quote,
        {
          opacity: 0,
          y: -70,
          duration: 0.28,
          ease: "none",
        },
        1,
      );

      cardRefs.current.forEach((card) => {
        if (!card) return;

        timeline.to(
          card,
          {
            x: () => getGalleryExitVector(card).x,
            y: () => getGalleryExitVector(card).y,
            autoAlpha: 0,
            scale: 0.8,
            ease: "none",
            duration: 0.58,
          },
          0.75,
        );
      });

      timeline.to(
        brand,
        { autoAlpha: 1, duration: 0.18, ease: "none" },
        0.82,
      );
      timeline.to(
        logo,
        {
          autoAlpha: 1,
          scale: 1,
          transformOrigin: "center center",
          ease: "power2.out",
          duration: 0.3,
        },
        0.92,
      );
      timeline.to(
        logo,
        { autoAlpha: 1, scale: 1, duration: 0.48, ease: "none" },
        1.22,
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section className={styles.scrollGallerySection} ref={sectionRef}>
      <div className={styles.scrollGalleryStage} ref={stageRef}>
        <div className={styles.scrollGalleryCards}>
          {gallery.images.map((image, index) => (
            <figure
              className={styles.scrollGalleryCard}
              key={image.src}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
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
          <div
            className={styles.scrollGalleryMessage}
            ref={centerMessageRef}
          >
            <p ref={quoteRef}>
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

  const centerX = card.offsetLeft + card.offsetWidth / 2 - parent.clientWidth / 2;
  const centerY = card.offsetTop + card.offsetHeight / 2 - parent.clientHeight / 2;
  const distance = Math.hypot(centerX, centerY) || 1;
  const viewportDiagonal = Math.hypot(window.innerWidth, window.innerHeight);

  return {
    x: (centerX / distance) * viewportDiagonal,
    y: (centerY / distance) * viewportDiagonal,
  };
}
