import Image from "next/image";
import styles from "../../styles/AlumniSection.module.css";
import { appConst } from "@/constants/appConst";

const firstColumnImages = appConst.alumni.images.slice(0, 2);
const secondColumnImages = appConst.alumni.images.slice(2);
const imageGroups = [firstColumnImages, secondColumnImages];

export default function AlumniSection() {
  return (
    <section className={styles.alumni} id="alumni">
      <div className={styles.alumniCopy}>
        <div>
          <h2>{appConst.alumni.title}</h2>
          <p>{appConst.alumni.description}</p>
        </div>
        <a className={styles.alumniLink} href="#enquire">
          {appConst.alumni.join}
            →
        </a>
      </div>

      <div className={styles.alumniGallery} aria-label={appConst.alumni.title}>
        {imageGroups.map((images, columnIndex) => (
          <div
            className={`${styles.alumniColumn} ${
              columnIndex === 0 ? styles.alumniColumnUp : styles.alumniColumnDown
            }`}
            key={columnIndex}
          >
            {[0, 1].map((groupIndex) => (
              <div
                className={styles.alumniImageGroup}
                aria-hidden={groupIndex === 1}
                key={groupIndex}
              >
                {images.map((image, imageIndex) => (
                  <div
                    className={styles.alumniCard}
                    key={`${groupIndex}-${image.src}`}
                  >
                    <Image
                      src={image.src}
                      alt={groupIndex === 0 ? image.alt : ""}
                      fill
                      sizes="(max-width: 414px) 42vw, 22vw"
                      priority={columnIndex === 0 && imageIndex === 0 && groupIndex === 0}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
