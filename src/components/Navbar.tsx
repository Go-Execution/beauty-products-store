"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className={styles.announcement}>
        A LITTLE LUXURY, MADE FOR EVERYDAY RITUALS
      </div>

      {/* Sticky Editorial Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          {/* Left: Brand Logo */}
          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <Image
              src="/assets/baraka-logo.png"
              alt="Baraka Beauty Logo"
              width={180}
              height={96}
              priority
              className={styles.logoImg}
            />
          </Link>

          {/* Center: Navigation Links */}
          <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navActive : ''}`} aria-label="Main navigation">
            <Link href="/#shop" onClick={closeMenu}>Shop</Link>
            <Link href="/#story" onClick={closeMenu}>Our Story</Link>
            <Link href="/#contact" onClick={closeMenu}>Contact</Link>
            <Link href="/shop" className={styles.mobileOnlyLink} onClick={closeMenu}>All Products</Link>
            <Link href="/admin" className={styles.mobileOnlyLink} onClick={closeMenu}>Admin</Link>
          </nav>

          {/* Right: Actions + Mobile Toggle */}
          <div className={styles.actions}>
            <Link href="/admin" className={styles.actionLink} onClick={closeMenu}>
              Account
            </Link>
            <Link href="/cart" className={styles.actionLink} onClick={closeMenu}>
              Bag ({mounted ? cartCount : 0})
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              className={styles.mobileMenuBtn}
              onClick={toggleMenu}
            >
              {mobileMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
