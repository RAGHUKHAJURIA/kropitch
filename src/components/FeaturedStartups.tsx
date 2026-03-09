"use client";

import { useState } from "react";
import styles from "./FeaturedStartups.module.css";
import clsx from "clsx";
import ScrollReveal from "./ScrollReveal";

const startupsData = [
  { 
    icon: "🌱",
    name: "EcoMantra", 
    cat: "D2C Brand", 
    desc: "Sustainable home cleaning products built specifically for rapid scaling in middle-class India.",
    action: "View Profile"
  },
  { 
    icon: "💳",
    name: "KhataFlow", 
    cat: "SaaS", 
    desc: "Seamless B2B invoicing and payment management infrastructure built for local MSMEs.",
    action: "View Product"
  },
  { 
    icon: "🚜",
    name: "PureHarvest", 
    cat: "Consumer", 
    desc: "A sprawling farm-to-table organic produce delivery network penetrating Tier-2 cities.",
    action: "Read Case Study"
  },
];

export default function FeaturedStartups() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className={styles.container}>
      <ScrollReveal>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Recently Featured Startups</h2>
          <p className={styles.subtitle}>
            Discover some of the amazing businesses from the KaroStartup ecosystem actively seeking investment.
          </p>
        </div>
      </ScrollReveal>

      <div className={styles.grid}>
        {startupsData.map((startup, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;
          const isFaded = isAnyHovered && !isHovered;

          return (
            <ScrollReveal key={index} delay={index * 150}>
              <div className={styles.cardWrapper}>
                <div
                  className={clsx(
                    styles.card,
                    isHovered && styles.highlighted,
                    isFaded && styles.faded
                  )}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className={styles.iconWrapper}>{startup.icon}</div>
                  <h3 className={styles.cardTitle}>{startup.name}</h3>
                  <p className={styles.cardDesc}>{startup.desc}</p>
                  
                  <button className={styles.actionButton}>
                    {startup.action} <span>→</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
