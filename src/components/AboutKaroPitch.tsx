"use client";

import { useState } from "react";
import styles from "./AboutKaroPitch.module.css";
import clsx from "clsx";

const cardsData = [
  {
    icon: "🎯",
    title: "Our Mission",
    description: "Thousands of founders are building amazing businesses in Tier-2 and Tier-3 cities but lack access to strategic capital. Karo Pitch exists to break down these geographical barriers.",
  },
  {
    icon: "🚀",
    title: "The Platform",
    description: "We connect promising founders with top-tier investors through curated, closed-room pitch events and an intuitive discovery platform. Pitch live, raise funding, and scale your vision.",
  },
  {
    icon: "💡",
    title: "The Vision",
    description: "To build India’s most accessible startup discovery and funding platform for Bharat entrepreneurs, empowering the next wave of unicorn builders from beyond the metros.",
  }
];

export default function AboutKaroPitch() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="about" className={styles.container}>
      <div className={styles.grid}>
        
        {/* Left Content - Cards */}
        <div className={styles.cardsContent}>
          {cardsData.map((card, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isFaded = isAnyHovered && !isHovered;

            return (
              <div
                key={index}
                className={clsx(
                  styles.card,
                  isHovered && styles.highlighted,
                  isFaded && styles.faded
                )}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Changed layout inside card slightly for better visual balance */}
                <div className={styles.cardHeader}>
                  <div className={styles.icon}>{card.icon}</div>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                </div>
                <p className={styles.cardDesc}>{card.description}</p>
              </div>
            );
          })}
        </div>

        {/* Right Content - Text & Stats */}
        <div className={styles.textContent}>
          <div className={styles.textHeader}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot}></span>
              For Founders & Investors
            </div>
            <h2 className={styles.title}>
              Built for Every<br />Modern Startup
            </h2>
            <p className={styles.subtitle}>
              Whether you're formulating your pitch, securing early-stage funding, or expanding operations, Karo Pitch integrates seamlessly into your entrepreneurial journey so you can focus on building the next big thing.
            </p>
          </div>

          <div className={styles.trustedBy}>
            <div className={styles.avatars}>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
            </div>
            <div className={styles.trustedText}>
              <span className={styles.trustedLabel}>Trusted by :</span>
              <span className={styles.trustedCount}>10,000+ Founders</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
