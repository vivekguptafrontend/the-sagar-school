"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../../styles/Header.module.css";
import { appConst } from "@/constants/appConst";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSticky, setHeaderSticky] = useState(false);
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

  useEffect(() => {
    const updateHeader = () => setHeaderSticky(window.scrollY > 80);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <>
      <header
        className={`${styles.header} ${headerSticky ? styles.headerSticky : ""}`}
      >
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

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <Link href="/#about">{appConst.header.about}</Link>
          <Link href="/#affiliations-title">{appConst.header.academics}</Link>
          <Link href="/#life-at-school-title">{appConst.header.lifeAtSagar}</Link>
          <Link href="/#recognition">{appConst.header.results}</Link>
          <Link href="/#enquire">{appConst.header.admissionsAndFees}</Link>
          <Link href="/#enquire">{appConst.header.contact}</Link>
        </nav>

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
      <a className={styles.askButton} href="#enquire">
        <Image
          className={styles.askButtonIcon}
          src="/assets/images/star.png"
          alt=""
          width={20}
          height={20}
          aria-hidden="true"
        />
        {appConst.header.ask}
      </a>
      <nav
        className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >

        <Link href="/#about" onClick={closeMenu}>{appConst.header.about}</Link>
          <Link href="/#affiliations-title" onClick={closeMenu}>{appConst.header.academics}</Link>
          <Link href="/#life-at-school-title" onClick={closeMenu}>{appConst.header.lifeAtSagar}</Link>
          <Link href="/#recognition" onClick={closeMenu}>{appConst.header.results}</Link>
          <Link href="/#enquire" onClick={closeMenu}>{appConst.header.admissionsAndFees}</Link>
          <Link href="/#enquire" onClick={closeMenu}>{appConst.header.contact}</Link>
        <Link href="/#enquire" onClick={closeMenu}>{appConst.header.enquire}</Link>
      </nav>
    </>
  );
}
