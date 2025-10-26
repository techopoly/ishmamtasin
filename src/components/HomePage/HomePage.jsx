import React from "react";
import styles from "./HomePage.module.css";

const CV_LINK = "/dummy_cv.pdf";
const GSCHOLAR_LINK = "#";
const TWITTER_LINK = "#";
const LINKEDIN_LINK = "#";
const EMAIL = "ishmam.tasin@bracu.ac.bd"; // Replace with your actual email

const RECENT_UPDATES = [
  { date: "Aug 2025", text: "Submitted a paper to CHI on privacy in generative AI." },
  { date: "Jul 2025", text: "Started collaborating with the Usable Security Lab at BRAC University." },
  { date: "Jun 2025", text: "Presented research at PETs 2025." },
];

function HomePage() {
  return (
    <div className={styles.container}>
      <main className={styles.homepage}>
        <section className={styles.heroSection}>
          <div className={styles.profileSide}>
            <img src="/ishmam_2.jpg" alt="Md Ishmam Tasin" className={styles.profileImg} />
            <div className={styles.socialLinks}>
              <a href={GSCHOLAR_LINK} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              <a href={TWITTER_LINK} target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
              <a href={LINKEDIN_LINK} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={CV_LINK} download>
                CV (PDF)
              </a>
            </div>
          </div>

          <div className={styles.bioSide}>
            <h1 className={styles.name}>Md Ishmam Tasin</h1>
            
            <div className={styles.position}>
              <p><strong>Graduate Research Assistant</strong>, BRAC University</p>
              <p>Email: <a className={styles.emailLink}>{EMAIL}</a></p>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Research Interests</h2>
              <p className={styles.interestsText}>
                Usable Security & Privacy, Human-Centered AI, Blockchain & Web3,
              </p>
              <p className={styles.interestsText}>
              Digital Identity & Data Authenticity, Ethics and Trust in Socio-Technical Systems
              </p>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Bio</h2>
              <p className={styles.bioText}>
                I am an aspiring researcher passionate about creating secure, inclusive digital ecosystems that prioritize human-centered design and ethical technology development. My work focuses on understanding how users interact with complex security systems and developing solutions that enhance both usability and protection. Currently, I am exploring the intersection of AI and privacy, investigating how generative AI systems can be designed to respect user privacy while maintaining functionality. My projects include developing user-friendly authentication systems for blockchain applications and studying trust mechanisms in decentralized platforms.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.researchSection}>
          <div className={styles.researchContent}>
            <div className={styles.researchImageContainer}>
              <img src="/funny.jpg" alt="Research Flow Visualization" className={styles.researchImg} />
            </div>
            <div className={styles.researchText}>
              <h2 className={styles.sectionTitle}>Research Philosophy & Overview</h2>
              <p className={styles.researchDescription}>
                My work sits at the intersection of security, privacy, and human factors—leveraging emerging technologies like blockchain and AI to promote trust, authenticity, and user-centered design. I believe that secure systems should enhance rather than hinder human interaction, creating digital environments where users can confidently engage while maintaining their privacy and autonomy. This philosophy drives my commitment to developing technologies that are not only technically robust but also accessible and meaningful to diverse user communities.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.updatesSection}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Recent Updates</h2>
            <ul className={styles.updatesList}>
              {RECENT_UPDATES.map((update, idx) => (
                <li key={idx} className={styles.updateItem}>
                  <span className={styles.updateDate}>[{update.date}]</span> {update.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
