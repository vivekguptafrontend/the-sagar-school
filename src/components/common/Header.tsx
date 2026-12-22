"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../../styles/Header.module.css";
import { appConst } from "@/constants/appConst";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => {
    if (menuOpen) setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label={appConst.school.homeLabel}>
          <Image
            className={styles.logo}
            src="/assets/images/logo.png"
            alt={appConst.school.name}
            width={249}
            height={85}
            priority
          />
        </Link>

        <p className={styles.established}>
          {appConst.school.established}
        </p>

        <button
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
          type="button"
          aria-label={appConst.header.menuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
           <span />
        </button>

        <Link className={styles.enquire} href="/#enquire">
          {appConst.header.enquire}
        </Link>
      </header>

      <nav
        className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <Link href="/#about" onClick={closeMenu}>{appConst.header.about}</Link>
        <Link href="/#enquire" onClick={closeMenu}>{appConst.header.admissions}</Link>
        <Link href="/#campus-map-title" onClick={closeMenu}>{appConst.header.campus}</Link>
        <Link href="/#enquire" onClick={closeMenu}>{appConst.header.enquire}</Link>
      </nav>
    </>
  );
}
