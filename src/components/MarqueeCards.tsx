"use client";

import { useState } from "react";
import styles from "./MarqueeCards.module.css";

const cards = [
  { icon: "🛍️", title: "D2C Brands", desc: "Direct-to-consumer product companies with strong brand identity and growing traction." },
  { icon: "👥", title: "Consumer Startups", desc: "Mass-market businesses solving everyday problems for India's next billion users." },
  { icon: "🏭", title: "MSMEs", desc: "Micro, small, and medium businesses with proven operations ready to formalize and scale." },
  { icon: "💻", title: "SaaS Startups", desc: "Software businesses with recurring revenue models and clear product-market fit." },
  { icon: "⚙️", title: "Manufacturing", desc: "Manufacturers leveraging technology to bring world-class products made in India." },
  { icon: "🇮🇳", title: "Bharat-Focused", desc: "Founders building for Tier-2, Tier-3 cities and rural India — the true growth frontier." },
  { icon: "🍔", title: "FoodTech", desc: "Innovative food businesses disrupting how India eats, from farm-to-kitchen innovation." },
  { icon: "🏥", title: "HealthTech", desc: "Digital-first healthcare solutions making quality care accessible to every Indian." },
  { icon: "🎓", title: "EdTech", desc: "Education platforms empowering the next generation of skilled Indian talent." },
  { icon: "🌾", title: "AgriTech", desc: "Technology-driven businesses transforming India's agriculture and supply chains." },
];

export default function MarqueeCards() {
  const [paused, setPaused] = useState(false);
  // Duplicate cards to create a seamless infinite loop
  const allCards = [...cards, ...cards];

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={`${styles.track} ${paused ? styles.paused : ""}`}>
        {allCards.map((card, i) => (
          <div key={i} className={styles.card}>
            <span className={styles.cardIcon}>{card.icon}</span>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
