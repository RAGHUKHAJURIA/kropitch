"use client";

import styles from "./Footer.module.css";

const footerLinks = {
  "// Karo Pitch": [
    { label: "About Karo Pitch", href: "#" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Apply to Pitch", href: "#" },
    { label: "Explore Startups", href: "#startups" },
    { label: "For Investors", href: "#" },
  ],
  "// Community": [
    { label: "KaroStartup", href: "https://karostartup.com" },
    { label: "Instagram", href: "https://www.instagram.com/karo_startup_/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/karo-startup/" },
    { label: "YouTube", href: "https://www.youtube.com/@karostartup/videos" },
    { label: "Founder Stories", href: "#" },
  ],
  "// Resources": [
    { label: "Pitch Deck Tips", href: "#" },
    { label: "Investor Glossary", href: "#" },
    { label: "Startup Toolkit", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Newsletter", href: "#" },
  ],
  "// About": [
    { label: "KaroStartup Team", href: "#" },
    { label: "Our Mission", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Partner With Us", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* Nav Columns */}
        <div className={styles.navColumns}>
          {Object.entries(footerLinks).map(([colTitle, links]) => (
            <div className={styles.col} key={colTitle}>
              <h4>{colTitle}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className={styles.divider} />

        {/* Newsletter Row */}
        <div className={styles.newsletterRow}>
          <div className={styles.newsletterText}>
            <h3>Never miss an update</h3>
            <p>
              Get all the latest news, startup stories, and pitch opportunities from{" "}
              <strong>Karo Pitch</strong>. Delivered directly to your inbox. We'll
              rarely send more than once a month.
            </p>
          </div>
          <div className={styles.newsletterForm}>
            <div className={styles.inputRow}>
              <input
                className={styles.emailInput}
                type="email"
                placeholder="example@gmail.com"
              />
              <button className={styles.joinBtn}>Join</button>
            </div>
            <div className={styles.agreeRow}>
              <input type="checkbox" id="agree" />
              <label htmlFor="agree">I agree to receive marketing emails from Karo Pitch</label>
            </div>
          </div>
        </div>

        <hr className={styles.divider2} />

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <span>©{new Date().getFullYear()} KaroStartup. All rights reserved.</span>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
