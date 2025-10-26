import React from "react";
import styles from "./AwardsPage.module.css";

// Academic Recognitions data
const academicRecognitions = [
  {
    id: 1,
    title: "Dean's Recognition List",
    year: "2019-2023",
    description: "Honourable mention in the Dean's recognition list for excellent performance as undergraduate student for 6 semesters",
    image: { src: "/academic1.jpg", caption: "Dean's Recognition Certificate" }
  },
  {
    id: 2,
    title: "Graduated with High Distinction",
    year: "2023",
    description: "Awarded to candidates for academic excellence achieved over the duration of an entire undergraduate career",
    image: { src: "/academic2.jpg", caption: "Graduation with High Distinction" }
  },
  {
    id: 3,
    title: "Merit Scholarship in Undergraduate at Brac University",
    year: "2019",
    description: "Merit-based scholarship awarded for outstanding academic performance during undergraduate studies at BRAC University",
    image: { src: "/academic3.jpg", caption: "BRAC University Merit Scholarship" }
  },
  {
    id: 4,
    title: "Merit Scholarship in Higher Secondary Certificate Exam (HSC)",
    year: "2017",
    description: "Merit scholarship awarded for exceptional performance in Higher Secondary Certificate examination",
    image: { src: "/academic4.jpg", caption: "HSC Merit Scholarship Certificate" }
  }
];

// Competitions data
const competitions = [
  {
    id: 1,
    title: "Runner Up: Affine Blockchain Hackathon 2022",
    year: "2022",
    description: "BdOSN and Affine had partnered with Wind and Anchorblock, two leading Web3 companies from Bangladesh to host this competitive Hackathon",
    image: { src: "/competition1.jpg", caption: "Blockchain Hackathon Achievement" }
  },
  {
    id: 2,
    title: "Champion: DataBird Launchpad 2021",
    year: "2021",
    description: "DataBird LaunchPad 2021 brought in exciting partnerships with ICT Division, Bangladesh, LICT Bangladesh, Durbar, BASIS, and The Daily Star, giving budding entrepreneurs and their innovative ideas the opportunity to shine on both international and local stages",
    image: { src: "/competition2.jpg", caption: "DataBird Launchpad Champion Trophy" }
  },
  {
    id: 3,
    title: "Finalist: Bangladesh Blockchain Olympiad (BCOLBD) 2021",
    year: "2021",
    description: "The Blockchain Olympiad Bangladesh (BCOLBD) invited university students and recent graduates to submit blockchain solutions to solve real-world problems. BCOLBD 2021 was held from 25 to 27 February 2021",
    image: { src: "/competition3.jpg", caption: "Blockchain Olympiad Certificate" }
  }
];

function AwardsPage() {
  return (
    <div className={styles.container}>
      <main className={styles.awardsPage}>
        {/* Page Title */}
        <section className={styles.titleSection}>
          <h1 className={styles.pageTitle}>Awards & Recognition</h1>
          <p className={styles.introText}>
            Throughout my academic and professional journey, I have been fortunate to receive recognition for my work in research, innovation, and academic excellence. These achievements reflect my commitment to pushing the boundaries of technology and contributing meaningful solutions to real-world challenges.
          </p>
        </section>

        {/* Competitions Section */}
        <section className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>Competitions</h2>
          {competitions.map((award) => (
            <div key={award.id} className={styles.awardCard}>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={styles.awardYear}>{award.year}</p>
                  <p className={styles.awardDescription}>{award.description}</p>
                </div>
                
                <div className={styles.imageContent}>
                  <figure className={styles.imageContainer}>
                    <img 
                      src={award.image.src} 
                      alt={award.image.caption}
                      className={styles.awardImage}
                    />
                    <figcaption className={styles.imageCaption}>
                      {award.image.caption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          ))}
        </section>


         {/* Academic Recognitions Section */}
         <section className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>Academic Recognitions</h2>
          {academicRecognitions.map((award) => (
            <div key={award.id} className={styles.awardCard}>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={styles.awardYear}>{award.year}</p>
                  <p className={styles.awardDescription}>{award.description}</p>
                </div>
                
                <div className={styles.imageContent}>
                  <figure className={styles.imageContainer}>
                    <img 
                      src={award.image.src} 
                      alt={award.image.caption}
                      className={styles.awardImage}
                    />
                    <figcaption className={styles.imageCaption}>
                      {award.image.caption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default AwardsPage;
