import React from "react";
import styles from "./ProjectsPage.module.css";

// Academic Projects data
const academicProjects = [
  {
    id: 1,
    title: "VR Security Interface Framework",
    year: "2024",
    description: "A comprehensive framework for implementing secure user interfaces in virtual reality environments. This project addresses the unique challenges of displaying sensitive information in immersive 3D spaces while maintaining both security and usability. The framework includes gesture-based authentication, spatial privacy controls, and adaptive interface elements that respond to user context and threat levels.",
    technologies: ["Unity", "C#", "VR SDKs", "Cryptography", "User Studies"],
    image: { src: "/academic-project1.jpg", caption: "VR Security Interface Prototype" },
    githubLink: "https://github.com/yourusername/vr-security-framework"
  },
  {
    id: 2,
    title: "Blockchain Identity Management System",
    year: "2023",
    description: "A decentralized identity management platform built on Ethereum blockchain that allows users to control their personal data and share verified credentials without relying on centralized authorities. The system implements zero-knowledge proofs for privacy-preserving verification and includes smart contracts for credential issuance and validation.",
    technologies: ["Solidity", "React", "Web3.js", "IPFS", "Ethereum", "Zero-Knowledge Proofs"],
    image: { src: "/academic-project2.jpg", caption: "Blockchain Identity System Dashboard" },
    githubLink: "https://github.com/yourusername/blockchain-identity"
  },
  {
    id: 3,
    title: "AI-Powered Privacy Policy Analyzer",
    year: "2023",
    description: "An intelligent system that uses natural language processing to analyze privacy policies and provide users with clear, understandable summaries of how their data will be used. The project includes a machine learning model trained on thousands of privacy policies and a user-friendly interface that highlights key privacy risks and data usage practices.",
    technologies: ["Python", "NLP", "TensorFlow", "Flask", "React", "Machine Learning"],
    image: { src: "/academic-project3.jpg", caption: "Privacy Policy Analysis Interface" },
    githubLink: "https://github.com/yourusername/privacy-policy-analyzer"
  }
];

// Personal Projects data
const personalProjects = [
  {
    id: 1,
    title: "CryptoWallet Security Auditor",
    year: "2024",
    description: "A personal project that helps users evaluate the security practices of different cryptocurrency wallets. The tool analyzes wallet implementations, checks for common vulnerabilities, and provides security recommendations. It includes a scoring system based on industry best practices and real-time monitoring of wallet security updates.",
    technologies: ["Node.js", "Express", "MongoDB", "React", "Cryptocurrency APIs"],
    image: { src: "/personal-project1.jpg", caption: "Wallet Security Analysis Dashboard" },
    githubLink: "https://github.com/yourusername/cryptowallet-auditor"
  },
  {
    id: 2,
    title: "Personal Data Tracker",
    year: "2023",
    description: "A privacy-focused application that helps users track what personal data they've shared with various online services. The app allows users to log data sharing activities, set privacy reminders, and monitor data usage across different platforms. Built with a focus on local data storage and user control.",
    technologies: ["React Native", "SQLite", "Node.js", "Express", "Privacy APIs"],
    image: { src: "/personal-project2.jpg", caption: "Data Tracking Mobile Interface" },
    githubLink: "https://github.com/yourusername/personal-data-tracker"
  },
  {
    id: 3,
    title: "Smart Home Security Monitor",
    year: "2022",
    description: "An IoT security monitoring system for smart homes that detects and alerts users about potential security vulnerabilities in their connected devices. The system includes network traffic analysis, device behavior monitoring, and automated security recommendations for maintaining a secure smart home environment.",
    technologies: ["Python", "Raspberry Pi", "IoT Protocols", "Network Security", "Flask"],
    image: { src: "/personal-project3.jpg", caption: "Smart Home Security Dashboard" },
    githubLink: "https://github.com/yourusername/smart-home-security"
  }
];

function ProjectsPage() {
  return (
    <div className={styles.container}>
      <main className={styles.projectsPage}>
        {/* Page Title */}
        <section className={styles.titleSection}>
          <h1 className={styles.pageTitle}>Projects</h1>
          <p className={styles.introText}>
            My project portfolio spans both academic research implementations and personal explorations in security, privacy, and human-computer interaction. These projects demonstrate practical applications of theoretical concepts and showcase my commitment to developing solutions that address real-world challenges. Each project represents a learning journey and contributes to my understanding of how technology can be designed to better serve users while maintaining security and privacy.
          </p>
        </section>

        {/* Academic Projects Section */}
        <section className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>Academic Projects</h2>
          {academicProjects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectYear}>{project.year}</p>
                  <p className={styles.projectDescription}>{project.description}</p>
                  
                  <div className={styles.technologiesSection}>
                    <h4 className={styles.technologiesTitle}>Technologies Used</h4>
                    <div className={styles.technologiesList}>
                      {project.technologies.map((tech, index) => (
                        <span key={index} className={styles.technologyTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.linkSection}>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
                
                <div className={styles.imageContent}>
                  <figure className={styles.imageContainer}>
                    <img 
                      src={project.image.src} 
                      alt={project.image.caption}
                      className={styles.projectImage}
                    />
                    <figcaption className={styles.imageCaption}>
                      {project.image.caption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Personal Projects Section */}
        <section className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>Personal Projects</h2>
          {personalProjects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectYear}>{project.year}</p>
                  <p className={styles.projectDescription}>{project.description}</p>
                  
                  <div className={styles.technologiesSection}>
                    <h4 className={styles.technologiesTitle}>Technologies Used</h4>
                    <div className={styles.technologiesList}>
                      {project.technologies.map((tech, index) => (
                        <span key={index} className={styles.technologyTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.linkSection}>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
                
                <div className={styles.imageContent}>
                  <figure className={styles.imageContainer}>
                    <img 
                      src={project.image.src} 
                      alt={project.image.caption}
                      className={styles.projectImage}
                    />
                    <figcaption className={styles.imageCaption}>
                      {project.image.caption}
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

export default ProjectsPage;
