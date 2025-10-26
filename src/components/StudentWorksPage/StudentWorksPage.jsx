import React from "react";
import styles from "./StudentWorksPage.module.css";

// Student thesis works data
const studentWorks = [
  {
    id: 1,
    title: "Blockchain-Based Identity Verification System for Educational Institutions",
    student: "Fahim Rahman",
    year: "2024",
    description: "This thesis explores the development of a decentralized identity verification system using blockchain technology for educational credential management. The work focuses on creating a secure, tamper-proof system that allows institutions to issue and verify academic credentials while giving students full control over their educational records.",
    image: { src: "/thesis1.jpg", caption: "Blockchain Identity System Architecture" }
  },
  {
    id: 2,
    title: "Usability Analysis of Privacy Settings in Social Media Applications",
    student: "Sarah Ahmed",
    year: "2024",
    description: "An extensive user experience study examining how users interact with privacy controls across major social media platforms. The research includes user interviews, usability testing, and design recommendations for improving privacy setting interfaces to make them more accessible and understandable for diverse user groups.",
    image: { src: "/thesis2.jpg", caption: "Privacy Settings Interface Mockups" }
  },
  {
    id: 3,
    title: "AI-Powered Phishing Detection for Mobile Banking Applications",
    student: "Aminul Islam",
    year: "2023",
    description: "This work develops a machine learning-based system for real-time phishing detection specifically tailored for mobile banking environments. The thesis includes the development of a novel feature extraction method and a lightweight classification model that can operate efficiently on mobile devices while maintaining high detection accuracy.",
    image: { src: "/thesis3.jpg", caption: "Phishing Detection System Dashboard" }
  },
  {
    id: 4,
    title: "Human-Centered Design of Cryptocurrency Wallet Interfaces",
    student: "Nusrat Jahan",
    year: "2023",
    description: "A comprehensive study on improving the user experience of cryptocurrency wallet applications through human-centered design principles. The research includes user journey mapping, prototype development, and usability testing to create more intuitive interfaces for managing digital assets and understanding transaction processes.",
    image: { src: "/thesis4.jpg", caption: "Cryptocurrency Wallet UI Prototypes" }
  },
  {
    id: 5,
    title: "Security and Privacy in Virtual Reality Gaming Platforms",
    student: "Rashid Khan",
    year: "2022",
    description: "An investigation into privacy and security challenges in VR gaming environments, examining data collection practices, user consent mechanisms, and the effectiveness of privacy controls. The work includes recommendations for developers and policymakers to enhance user privacy protection in immersive gaming experiences.",
    image: { src: "/thesis5.jpg", caption: "VR Privacy Control Interface" }
  }
];

function StudentWorksPage() {
  return (
    <div className={styles.container}>
      <main className={styles.studentWorksPage}>
        {/* Page Title */}
        <section className={styles.titleSection}>
          <h1 className={styles.pageTitle}>Thesis Mentorship</h1>
          <p className={styles.introText}>
            As part of my commitment to mentoring the next generation of researchers, I have had the privilege of supervising undergraduate thesis projects that explore various aspects of human-computer interaction, security, and privacy. These works represent the innovative thinking and dedication of talented students who are pushing the boundaries of technology while addressing real-world challenges. Each project demonstrates the application of theoretical knowledge to practical problems, contributing valuable insights to our field.
          </p>
        </section>

        {/* Student Works Cards */}
        {studentWorks.map((work) => (
          <section key={work.id} className={styles.workCard}>
            <div className={styles.cardContent}>
              <div className={styles.textContent}>
                <h2 className={styles.workTitle}>{work.title}</h2>
                <p className={styles.workStudent}>Student: {work.student}</p>
                <p className={styles.workYear}>{work.year}</p>
                <p className={styles.workDescription}>{work.description}</p>
              </div>
              
              <div className={styles.imageContent}>
                <figure className={styles.imageContainer}>
                  <img 
                    src={work.image.src} 
                    alt={work.image.caption}
                    className={styles.workImage}
                  />
                  <figcaption className={styles.imageCaption}>
                    {work.image.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default StudentWorksPage;
