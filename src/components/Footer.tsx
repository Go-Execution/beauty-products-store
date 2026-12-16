import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <Link href="/" className={styles.footerLogo}>
          <Image
            src="/assets/baraka-logo.png"
            alt="Baraka Beauty Logo"
            width={140}
            height={112}
            className={styles.logoImg}
          />
        </Link>

        <div className={styles.tagline}>
          SCENT &middot; SELF-CARE &middot; STILLNESS
        </div>

        <div className={styles.meta}>
          <span>&copy; {new Date().getFullYear()} BARAKA BEAUTY. ALL RIGHTS RESERVED.</span>
          <span className={styles.metaLinks}>
            <a href="mailto:info@barakabeautystore.com">info@barakabeautystore.com</a>
            <span className={styles.sep}>&middot;</span>
            <Link href="/admin">Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
