import Image from "next/image";
import styles from "../../styles/SchoolLifeSection.module.css";
import { appConst } from "@/constants/appConst";

const gallery = appConst.schoolLife;

function GalleryCards({ row }: { row: (typeof gallery.rows)[number] }) {
  return (
    <>
      {row.map((card, index) =>
        card.type === "image" ? (
          <figure
            className={`${styles.schoolLifeCard} ${
              card.size === "wide" ? styles.schoolLifeCardWide : ""
            }`}
            key={`${card.src}-${index}`}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes={card.size === "wide" ? "42vw" : "24vw"}
            />
          </figure>
        ) : (
          <div
            className={`${styles.schoolLifeCard} ${styles.schoolLifeStat} ${
              card.size === "wide" ? styles.schoolLifeCardWide : ""
            }`}
            key={`${card.value}-${index}`}
          >
            <strong>{card.value}</strong>
            {card.label ? <span>{card.label}</span> : null}
            {card.description ? <p>{card.description}</p> : null}
          </div>
        ),
      )}
    </>
  );
}

function GalleryRow({
  row,
  direction,
  label,
}: {
  row: (typeof gallery.rows)[number];
  direction: "right" | "left";
  label: string;
}) {
  const trackClass =
    direction === "right"
      ? styles.schoolLifeTrackRight
      : styles.schoolLifeTrackLeft;

  return (
    <div className={styles.schoolLifeViewport} role="group" aria-label={label}>
      <div className={`${styles.schoolLifeTrack} ${trackClass}`}>
        {[0, 1, 2].map((copy) => (
          <div
            className={styles.schoolLifeGroup}
            aria-hidden={copy > 0}
            key={copy}
          >
            <GalleryCards row={row} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SchoolLifeSection() {
  return (
    <section
      className={styles.schoolLifeSection}
      aria-labelledby="school-life-title"
    >
      <h2 className={styles.schoolLifeTitle} id="school-life-title">
       {gallery.titleLead}
        <span><em>{gallery.titleEmphasis}</em>  {gallery.titleEnd} </span>
       
      </h2>
      <GalleryRow
        row={gallery.rows[0]}
        direction="right"
        label={gallery.rowLabels[0]}
      />
      <GalleryRow
        row={gallery.rows[1]}
        direction="left"
        label={gallery.rowLabels[1]}
      />
    </section>
  );
}
