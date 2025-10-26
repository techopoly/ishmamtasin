import React from "react";
import styles from "./StartupPage.module.css";

function StartupPage() {
  return (
    <div className={styles.container}>
      <main className={styles.startupPage}>
        {/* Page Title */}
        <section className={styles.titleSection}>
          <h1 className={styles.pageTitle}>From Research to Startup to Societal Impact</h1>
          <p className={styles.introText}>
            I am a co-founder of a startup, which was inspired by a research study. I believe everyone can change the world from where they stand. Thus, I am making my effort to utilize my knowledge to bring positive change to the society that empowers individuals' creativity and de-monopolizes the consumer markets. Through entrepreneurship, we can transform academic insights into real-world solutions that address pressing societal challenges and create meaningful impact at scale.
          </p>
        </section>

        {/* Context Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Context</h2>
          <p className={styles.contextText}>
            The journey from academic research to entrepreneurial venture represents a critical pathway for translating scientific discoveries into practical solutions. Our startup emerged from recognizing gaps in current market offerings and the potential for technology to democratize access to tools and services that were previously available only to large corporations or institutions. This transition required not only technical expertise but also a deep understanding of user needs, market dynamics, and the regulatory landscape.
          </p>
        </section>

        {/* First Image Section */}
        <section className={styles.imageSection}>
          <img 
            src="/startup-image1.jpg" 
            alt="Startup Journey Visualization"
            className={styles.sectionImage}
          />
          <figcaption className={styles.imageCaption}>
            The evolution from research insights to market-ready solutions
          </figcaption>
        </section>

        {/* Content with Inline Titles Section */}
        <section className={styles.section}>
          <div className={styles.inlineContent}>
            <h3 className={styles.inlineTitle}>Innovation Framework: </h3>
            <span className={styles.inlineText}>
              Our approach to innovation is rooted in human-centered design principles, ensuring that every solution we develop addresses real user pain points. We follow a systematic framework that begins with identifying unmet needs through user research, followed by rapid prototyping and iterative testing. This methodology allows us to validate assumptions early and pivot when necessary, reducing both time-to-market and development costs.
            </span>
          </div>

          <div className={styles.inlineContent}>
            <h3 className={styles.inlineTitle}>Market Impact: </h3>
            <span className={styles.inlineText}>
              By focusing on democratization of technology, we aim to level the playing field for small businesses and individual creators. Our solutions enable users to access sophisticated tools and capabilities that were traditionally reserved for large enterprises. This approach not only creates new market opportunities but also fosters innovation at the grassroots level, encouraging diverse perspectives and creative solutions to emerge from various communities.
            </span>
          </div>

          <div className={styles.inlineContent}>
            <h3 className={styles.inlineTitle}>Technology Stack: </h3>
            <span className={styles.inlineText}>
              We leverage cutting-edge technologies including artificial intelligence, blockchain, and cloud computing to build scalable, secure, and user-friendly platforms. Our technical architecture prioritizes privacy, security, and accessibility, ensuring that our solutions can be trusted and used by diverse user populations. The integration of these technologies allows us to create innovative features while maintaining the highest standards of data protection and user experience.
            </span>
          </div>
        </section>

        {/* Second Image Section */}
        <section className={styles.imageSection}>
          <img 
            src="/startup-image2.jpg" 
            alt="Societal Impact Visualization"
            className={styles.sectionImage}
          />
          <figcaption className={styles.imageCaption}>
            Creating positive societal impact through technology democratization
          </figcaption>
        </section>

        {/* Final Content Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Future Vision</h2>
          <p className={styles.contentText}>
            Looking ahead, our vision extends beyond building a successful business to creating a sustainable ecosystem that empowers creativity and innovation across all sectors of society. We envision a future where access to advanced technology tools is no longer determined by economic status or institutional affiliation, but by individual passion and creativity. Through strategic partnerships, open-source initiatives, and educational programs, we aim to build a community of innovators who can contribute to solving global challenges.
          </p>
          
          <p className={styles.contentText}>
            Our commitment to societal impact drives every decision we make, from product development to business strategy. We measure success not only in terms of revenue and growth but also in the positive changes we enable in our users' lives and communities. By maintaining this dual focus on commercial viability and social responsibility, we believe we can build a lasting organization that contributes meaningfully to human progress and technological advancement.
          </p>
        </section>
      </main>
    </div>
  );
}

export default StartupPage;
