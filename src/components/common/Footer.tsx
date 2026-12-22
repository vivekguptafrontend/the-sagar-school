import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/Footer.module.css";
import { appConst } from "@/constants/appConst";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBrand}>
        <Image
          className={styles.footerLogo}
          src="/assets/images/logo.png"
          alt={appConst.school.name}
          width={249}
          height={85}
        />
      </div>

      <div className={styles.footerColumn}>
        <h3>{appConst.footer.campusTitle}</h3>
        <p>{appConst.footer.address}<br />{appConst.footer.state}</p>
      </div>

      <div className={styles.footerColumn}>
        <h3>{appConst.footer.contactTitle}</h3>
        <a href={appConst.enquiry.phoneHref}>{appConst.enquiry.phone}</a>
        <a href={appConst.enquiry.emailHref}>{appConst.enquiry.email}</a>
      </div>

      <div className={styles.footerColumn}>
        <h3>{appConst.footer.campusTitle}</h3>
        <Link href="/#about">{appConst.footer.life}</Link>
        <Link href="/#alumni">{appConst.footer.alumni}</Link>
        <Link href="/#enquire">{appConst.header.admissions}</Link>
      </div>
    </footer>
  );
}
