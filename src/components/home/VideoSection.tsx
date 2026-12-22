import styles from "../../styles/VideoSection.module.css";
import { appConst } from "@/constants/appConst";

export default function VideoSection() {
  return (
    <section
      className={styles.videoSection}
      aria-labelledby="school-video-title"
    >
      <video
        className={styles.videoBackground}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/assets/images/video.MP4" type="video/mp4" />
      </video>
      <p className={styles.videoLabel}>{appConst.video.label}</p>
      <div className={styles.videoContent}>
        <h2 id="school-video-title">{appConst.video.title}</h2>
        <p>{appConst.video.description}</p>
        <a href="#enquire">{appConst.video.visit}</a>
      </div>
    </section>
  );
}
