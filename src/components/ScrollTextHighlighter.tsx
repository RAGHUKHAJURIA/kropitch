'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';
import styles from './ScrollTextHighlighter.module.css';

interface ScrollTextHighlighterProps {
  text: string;
}

export default function ScrollTextHighlighter({ text }: ScrollTextHighlighterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const words = text.split(' ');

  const cards = [
    { badge: "The Vision", title: "Empowering Bharat", desc: "We believe the next unicorn is being built outside the metro cities." },
    { badge: "The Mission", title: "Connecting Founders", desc: "Giving early-stage founders direct access to investors and mentorship." },
    { badge: "The Opportunity", title: "Across Sectors", desc: "Focusing on D2C, SaaS, MSMEs, Manufacturing, and Consumer Startups." },
    { badge: "The Action", title: "Pitch to Investors", desc: "Get shortlisted, pitch live, and raise funding to scale." }
  ];

  return (
    <div ref={containerRef} className={styles.scrollContainer}>
      <div className={styles.stickyContainer}>
        <div className={`container ${styles.layoutGrid}`}>
          
          {/* Left Side: Animated Stacked Cards */}
          <div className={styles.visualSide}>
            <div className={styles.cardsContainer}>
              {cards.map((card, i) => (
                <StackedCard 
                  key={i} 
                  card={card} 
                  index={i} 
                  progress={scrollYProgress} 
                />
              ))}
            </div>
          </div>

          {/* Right Side: Scroll Text */}
          <div className={styles.textSide}>
            <p className={styles.textContainer}>
              {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                
                return (
                  <Word 
                    key={i} 
                    word={word} 
                    progress={scrollYProgress} 
                    range={[start, end]} 
                  />
                );
              })}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

interface StackedCardProps {
  card: { badge: string; title: string; desc: string };
  index: number;
  progress: any;
}

function StackedCard({ card, index, progress }: StackedCardProps) {
  // Map overall scroll (0 to 1) to a card progress value (0 to 3)
  const currentCard = useTransform(progress, [0, 1], [0, 3]);

  // Diff helps us determine if the card is active (0), behind (>0), or discarded (<0)
  const diff = useTransform(currentCard, (v) => index - v);

  // Cards behind jump dynamically to the right as shown in reference 2. Discarded cards fly far left.
  const x = useTransform(diff, 
    [-1, 0, 1, 2, 3], 
    [-400, 0, 30, 60, 90]
  );
  
  // Cards behind offset up. Discarded cards fly far up.
  const y = useTransform(diff, 
    [-1, 0, 1, 2, 3], 
    [-400, 0, -20, -40, -60]
  );
  
  // Cards get smaller the further back they are
  const scale = useTransform(diff,
    [-1, 0, 1, 2, 3],
    [1.05, 1, 0.95, 0.9, 0.85]
  );

  // IMPORTANT: Card stays 100% solid while overlapping other cards to prevent bleeding.
  // It only fades out late in the transition when it is safely clear of the deck.
  const opacity = useTransform(diff,
    [-1, -0.6, 0, 1, 2, 3],
    [0, 1, 1, 1, 1, 1] 
  );

  return (
    <motion.div 
      className={styles.visualBox}
      style={{
        opacity,
        x,
        y,
        scale,
        zIndex: 50 - index, // Ensure earlier cards render on top of later cards
        position: index === 0 ? 'relative' : 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)', // Deep shadow to differentiate layers
        transformOrigin: 'top right'
      }}
    >
      <div className={styles.glowOrb}></div>
      <span className={styles.visualBadge}>{card.badge}</span>
      <h3 className={styles.visualTitle}>{card.title}</h3>
      <p className={styles.visualDesc}>{card.desc}</p>
    </motion.div>
  );
}

interface WordProps {
  word: string;
  progress: any;
  range: [number, number];
}

function Word({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  
  return (
    <span className={styles.wordWrapper}>
      <motion.span style={{ opacity: opacity }} className={styles.word}>
        {word}
      </motion.span>
    </span>
  );
}
