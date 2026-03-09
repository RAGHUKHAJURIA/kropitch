"use client";

import { useState } from "react";
import styles from "./HowItWorks.module.css";
import clsx from "clsx";
import ScrollReveal from "./ScrollReveal";

const stepsData = [
  { num: '01', title: 'Apply', desc: 'Submit your pitch deck and business metrics.' },
  { num: '02', title: 'Shortlist', desc: 'Get reviewed and selected by KaroStartup.' },
  { num: '03', title: 'Pitch Live', desc: 'Present your business to a panel of investors.' },
  { num: '04', title: 'Raise & Scale', desc: 'Secure funding and mentorship to grow.' },
];

export default function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="how-it-works" className={`section-padding ${styles.container}`}>
      <div className="container">
        <ScrollReveal>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <p className={styles.sectionSubtitle}>
              Four simple steps to get your startup in front of the right investors.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.stepsGrid}>
          {stepsData.map((step, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isFaded = isAnyHovered && !isHovered;

            return (
              <ScrollReveal key={index} delay={index * 150}>
                <div 
                  className={styles.cardWrapper}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div
                    className={clsx(
                      styles.stepCard,
                      isHovered && styles.highlighted,
                      isFaded && styles.faded
                    )}
                  >
                    <div className={styles.stepNum}>{step.num}</div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDesc}>{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
