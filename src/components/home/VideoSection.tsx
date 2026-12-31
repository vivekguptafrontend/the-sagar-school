"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../styles/VideoSection.module.css";
import { appConst } from "@/constants/appConst";

export default function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const video = videoRef.current;

    if (
      !section ||
      !content ||
      !video ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const elements = content.querySelectorAll<HTMLElement>("h2, p, a");

      gsap.set(video, { scale: 0.72, transformOrigin: "center center" });
      gsap.to(video, {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "top 25%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(elements, { opacity: 0, y: 36 });
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.videoSection}
      ref={sectionRef}
      aria-labelledby="school-video-title"
    >
      <video
        className={styles.videoBackground}
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/assets/images/video-02.MP4" type="video/mp4" />
      </video>
      <div className={styles.videoContent} ref={contentRef}>
        <h2 id="school-video-title">{appConst.video.title} <span>{appConst.video.title1}</span></h2>
        <p>{appConst.video.description}</p>
        <a href="#enquire">{appConst.video.visit}</a>
      </div>
    </section>
  );
}
