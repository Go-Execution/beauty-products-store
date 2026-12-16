"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLiveProducts } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { Product } from '@/data/products';
import styles from '@/app/page.module.css';

const CATEGORY_CARDS = [
  { label: 'Perfumes', value: 'Perfumes & Oils', toneClass: styles.catTone1 },
  { label: 'Artisan Soaps', value: 'Artisan Soaps', toneClass: styles.catTone2 },
  { label: 'Hair Care', value: 'Hair Care', toneClass: styles.catTone3 },
  { label: 'Body Care', value: 'Body Care', toneClass: styles.catTone4 },
  { label: 'Candles', value: 'Candles', toneClass: styles.catTone5 },
];

const CATEGORY_ORDER: Record<string, number> = {
  'Perfumes & Oils': 1,
  'Artisan Soaps': 2,
  'Hair Care': 3,
  'Body Care': 4,
  'Candles': 5,
};

export default function HomeClient() {
  const { products } = useLiveProducts();
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactPrepared, setContactPrepared] = useState(false);

  // Sort products in editorial order (Perfumes -> Soaps -> Hair -> Body -> Candles)
  const orderedProducts = [...products].sort((a, b) => {
    const orderA = CATEGORY_ORDER[a.category] ?? 99;
    const orderB = CATEGORY_ORDER[b.category] ?? 99;
    return orderA - orderB;
  });

  const visibleProducts =
    selectedCategory === 'All'
      ? orderedProducts
      : orderedProducts.filter(p => p.category === selectedCategory);

  const handleCategorySelect = (categoryValue: string) => {
    setSelectedCategory(categoryValue);
    const productsEl = document.getElementById('products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToBag = (product: Product) => {
    addToCart(product, 1);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterJoined(true);
    setNewsletterEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Baraka Beauty Inquiry from ${contactName || 'Customer'}`);
    const body = encodeURIComponent(
      `Name: ${contactName}\nEmail: ${contactEmail}\n\nMessage:\n${contactMessage}`
    );
    window.location.href = `mailto:info@barakabeautystore.com?subject=${subject}&body=${body}`;
    setContactPrepared(true);
  };

  return (
    <main>
      {/* 1. Split Editorial Hero */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>The Art of Everyday Ritual</span>
          <h1 className={styles.heroTitle}>
            Make room
            <br />
            for the
            <br />
            beautiful.
          </h1>
          <p className={styles.heroSubtitle}>
            Thoughtfully crafted scents, artisanal soaps, and botanical self-care essentials,
            created to turn the everyday into something worth slowing down for.
          </p>
          <a href="#shop" className={styles.btn}>
            Discover the Collection
          </a>
        </div>

        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.sun} />
          <div className={styles.pedestal} />
          <div className={styles.bottleWrap}>
            <div className={styles.bottleCap} />
            <div className={styles.bottle}>
              <span className={styles.bottleBrand}>BARAKA</span>
              <span className={styles.bottleSub}>PURE BEAUTY</span>
            </div>
          </div>
          <span className={styles.artNote}>A signature, softly remembered.</span>
        </div>
      </section>

      {/* 2. Shop Categories Section */}
      <section id="shop" className={styles.categoriesSection}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Shop Baraka</span>
          <h2>Find your everyday ritual.</h2>
          <p className={styles.sectionIntro}>
            Explore the collection. Each piece is an invitation to pause, indulge, and make the
            ordinary feel special.
          </p>
        </div>

        <div className={styles.categoriesGrid}>
          {CATEGORY_CARDS.map(cat => (
            <button
              key={cat.value}
              type="button"
              onClick={() => handleCategorySelect(cat.value)}
              className={`${styles.categoryCard} ${cat.toneClass} ${
                selectedCategory === cat.value ? styles.categoryActive : ''
              }`}
            >
              <span className={styles.catLabel}>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Editorial Product Catalog */}
      <section id="products" className={styles.productsSection}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>The Collection, Now at Baraka</span>
          <h2>Made to be cherished.</h2>
          <p className={styles.sectionIntro}>
            Browse perfumes, artisan soaps, hair care, and body care, with our decorative candles
            gathered at the end.
          </p>
        </div>

        {/* Category Filter Strip */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter collection by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`${styles.filterPill} ${
              selectedCategory === 'All' ? styles.filterPillActive : ''
            }`}
          >
            All ({orderedProducts.length})
          </button>
          {CATEGORY_CARDS.map(cat => {
            const count = orderedProducts.filter(p => p.category === cat.value).length;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`${styles.filterPill} ${
                  selectedCategory === cat.value ? styles.filterPillActive : ''
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 3-Column Editorial Product Grid */}
        <div className={styles.productsGrid}>
          {visibleProducts.map(product => {
            const isAdded = Boolean(addedIds[product.id]);
            return (
              <article key={product.id} className={styles.productCard}>
                <Link href={`/product/${product.id}`} className={styles.productArt}>
                  <span className={styles.productTag}>{product.category}</span>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </Link>

                <div className={styles.productInfo}>
                  <Link href={`/product/${product.id}`}>
                    <h3 className={styles.productTitle}>{product.name}</h3>
                  </Link>
                  {product.size && <p className={styles.productSize}>{product.size}</p>}
                  <p className={styles.productPrice}>${product.price.toFixed(2)}</p>

                  <div className={styles.productDesc}>
                    {product.ingredients || product.description}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(product)}
                    className={`${styles.addBtn} ${isAdded ? styles.addBtnAdded : ''}`}
                  >
                    {isAdded ? 'Added to Bag ✓' : 'Add to Bag'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Brand Story Split Section */}
      <section id="story" className={styles.storySection}>
        <div className={styles.storyInner}>
          <div className={styles.storyVisual}>
            <Image
              src="/assets/baraka-logo.png"
              alt="Baraka Beauty Emblem"
              width={360}
              height={290}
              className={styles.storyLogoImg}
            />
          </div>

          <div className={styles.storyCopy}>
            <span className={styles.eyebrow}>A Note From Baraka</span>
            <h2>
              Beauty in the little
              <br />
              things.
            </h2>
            <p>
              Baraka is a celebration of thoughtful details, comforting rituals, and the feeling
              that comes from finding a scent or botanical formulation that feels unmistakably like
              you.
            </p>
            <p>
              Handcrafted in small batches with pure oils, natural botanicals, and uncompromised
              care — made to bring a little more intention to the everyday.
            </p>
            <div className={styles.storyCta}>
              <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Newsletter Dark Espresso Band */}
      <section className={styles.newsletter}>
        <span className={styles.newsletterEyebrow}>A Note From Us</span>
        <h2>Be first to know.</h2>
        <p className={styles.newsletterSub}>
          Join the Baraka list for collection news, fresh small-batch releases, and launch updates.
        </p>

        <form onSubmit={handleNewsletterSubmit} className={styles.newsletterForm}>
          <input
            type="email"
            required
            placeholder="Your email address"
            aria-label="Your email address"
            value={newsletterEmail}
            onChange={e => setNewsletterEmail(e.target.value)}
            className={styles.newsletterInput}
          />
          <button type="submit" className={styles.newsletterBtn}>
            Join the List
          </button>
        </form>

        {newsletterJoined && (
          <p className={styles.newsletterSuccess}>
            Thank you for joining the Baraka list. We&apos;ll be in touch soon.
          </p>
        )}
      </section>

      {/* 6. Contact Section */}
      <section id="contact" className={styles.contactSection}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>We&apos;d Love to Hear From You</span>
          <h2>Let&apos;s connect.</h2>
          <p className={styles.directEmail}>
            Email us directly:{' '}
            <a href="mailto:info@barakabeautystore.com">info@barakabeautystore.com</a>
          </p>
        </div>

        <form onSubmit={handleContactSubmit} className={styles.contactForm}>
          <div className={styles.field}>
            <label htmlFor="home-contact-name">Your Name</label>
            <input
              id="home-contact-name"
              type="text"
              required
              placeholder="Name"
              value={contactName}
              onChange={e => setContactName(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="home-contact-email">Email Address</label>
            <input
              id="home-contact-email"
              type="email"
              required
              placeholder="you@example.com"
              value={contactEmail}
              onChange={e => setContactEmail(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="home-contact-message">Message</label>
            <textarea
              id="home-contact-message"
              required
              placeholder="How can we help?"
              value={contactMessage}
              onChange={e => setContactMessage(e.target.value)}
            />
          </div>

          <div className={styles.contactSubmitRow}>
            <button type="submit" className={styles.btn}>
              Prepare Message
            </button>
          </div>

          <div className={styles.notice}>
            {contactPrepared
              ? 'Your email client has been opened with a pre-filled message for info@barakabeautystore.com.'
              : 'Your message will be prepared for info@barakabeautystore.com in your email app.'}
          </div>
        </form>
      </section>
    </main>
  );
}
