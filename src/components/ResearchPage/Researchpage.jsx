import React, { useState } from "react";
import styles from "./ResearchPage.module.css";



const allPublications = [
    {
      category: "Usable Security of VR Applications",
      papers: [
        "Tasin, M. I., et al. (2025). 'Security Challenges in Virtual Reality: A User-Centered Approach.' CHI Conference on Human Factors in Computing Systems.",
        "Tasin, M. I., Rahman, S. (2024). 'Privacy Management in Immersive Environments: Design Guidelines for VR Applications.' USENIX Security Symposium."
      ]
    },
    {
      category: "Human-Centered AI for Privacy Protection",
      papers: [
        "Tasin, M. I., et al. (2024). 'Explainable Privacy: User Understanding of AI-Driven Privacy Tools.' Symposium on Usable Privacy and Security (SOUPS).",
        "Tasin, M. I., Khan, A. (2024). 'Designing Transparent Privacy-Preserving AI Systems.' ACM Conference on Computer and Communications Security."
      ]
    },
    {
      category: "Blockchain Security and Usability",
      papers: [
        "Tasin, M. I., et al. (2023). 'Understanding User Mental Models of Blockchain Security.' IEEE Symposium on Security and Privacy.",
        "Tasin, M. I., et al. (2023). 'Usable Wallet Design for Cryptocurrency Management.' Network and Distributed System Security Symposium."
      ]
    }
  ];


// Updated research data with image captions
const researchAreas = [
  {
    id: 1,
    title: "Usable Security of VR Applications",
    description: "My work in this area focuses on understanding how users interact with security mechanisms in virtual reality environments. I have investigated the challenges users face when managing privacy settings, authentication processes, and data sharing in immersive VR applications. Through user studies and prototype development, I explore how traditional security paradigms translate to three-dimensional virtual spaces and identify design principles for more intuitive security interfaces in VR contexts.",
    images: [
      { src: "../../public/User Ver 2.png", caption: "VR Security Interface Prototype" },
      { src: "../../public/User Ver 2.png", caption: "User Study Setup for VR Privacy Settings" }
    ],
    publications: [
      "Tasin, M. I., et al. (2025). 'Security Challenges in Virtual Reality: A User-Centered Approach.' CHI Conference on Human Factors in Computing Systems.",
      "Tasin, M. I., Rahman, S. (2024). 'Privacy Management in Immersive Environments: Design Guidelines for VR Applications.' USENIX Security Symposium."
    ]
  },
  {
    id: 2,
    title: "Human-Centered AI for Privacy Protection",
    description: "This research stream investigates how artificial intelligence systems can be designed to better protect user privacy while maintaining transparency and user control. I examine the intersection of explainable AI and privacy-preserving technologies, focusing on how users understand and interact with AI-driven privacy tools. My work includes developing user interfaces for privacy-preserving machine learning systems and studying user perceptions of algorithmic privacy decisions.",
    images: [
      { src: "/ai-privacy1.jpg", caption: "AI Privacy Dashboard Interface Design" }
    ],
    publications: [
      "Tasin, M. I., et al. (2024). 'Explainable Privacy: User Understanding of AI-Driven Privacy Tools.' Symposium on Usable Privacy and Security (SOUPS).",
      "Tasin, M. I., Khan, A. (2024). 'Designing Transparent Privacy-Preserving AI Systems.' ACM Conference on Computer and Communications Security."
    ]
  },
  {
    id: 3,
    title: "Blockchain Security and Usability",
    description: "My research in blockchain focuses on bridging the gap between security and usability in decentralized systems. I investigate how users understand and manage cryptographic keys, interact with smart contracts, and navigate decentralized applications. Through empirical studies and design interventions, I work on developing more accessible interfaces for blockchain technologies while maintaining their security properties.",
    images: [
      { src: "/blockchain1.jpg", caption: "Usable Cryptocurrency Wallet Design" },
      { src: "/blockchain2.jpg", caption: "Smart Contract Interaction Flow" }
    ],
    publications: [
      "Tasin, M. I., et al. (2023). 'Understanding User Mental Models of Blockchain Security.' IEEE Symposium on Security and Privacy.",
      "Tasin, M. I., et al. (2023). 'Usable Wallet Design for Cryptocurrency Management.' Network and Distributed System Security Symposium."
    ]
  }
];


function ResearchPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
  
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
  
    // Close modal when clicking outside
    const handleModalClick = (e) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    };
  
    return (
      <div className={styles.container}>
        <main className={styles.researchPage}>
          {/* Introduction Section */}
          <section className={styles.introSection}>
            <h1 className={styles.pageTitle}>Research and Publications</h1>
            <p className={styles.introText}>
              My research is motivated by the fundamental challenge of making security and privacy technologies more accessible and usable for diverse user populations. I focus on understanding how people interact with complex security systems and developing design solutions that enhance both security and usability. My work spans multiple domains including virtual reality, artificial intelligence, and blockchain technologies, always with a human-centered approach that prioritizes user needs and experiences. Through empirical studies, prototype development, and interdisciplinary collaboration, I aim to bridge the gap between theoretical security concepts and practical, usable implementations.
            </p>
            
            {/* Publications Button */}
            <button 
              className={styles.publicationsButton}
              onClick={openModal}
            >
              View All Publications
            </button>
          </section>
  
          {/* Research Areas Cards */}
          {researchAreas.map((area) => (
            <section key={area.id} className={styles.researchCard}>
              <h2 className={styles.cardTitle}>{area.title}</h2>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <p className={styles.description}>{area.description}</p>
                  <div className={styles.publicationsSection}>
                    <h3 className={styles.publicationsTitle}>Publications</h3>
                    <ul className={styles.publicationsList}>
                      {area.publications.map((pub, index) => (
                        <li key={index} className={styles.publicationItem}>
                          {pub}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={styles.imageContent}>
                  {area.images.map((image, index) => (
                    <figure key={index} className={styles.imageContainer}>
                      <img 
                        src={image.src} 
                        alt={image.caption}
                        className={styles.researchImage}
                      />
                      <figcaption className={styles.imageCaption}>
                        {image.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          ))}
  
          {/* Publications Modal */}
          {isModalOpen && (
            <div className={styles.modalOverlay} onClick={handleModalClick}>
              <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                  <h2 className={styles.modalTitle}>All Publications</h2>
                  <button 
                    className={styles.closeButton}
                    onClick={closeModal}
                    aria-label="Close modal"
                  >
                    ×
                  </button>
                </div>
                
                <div className={styles.modalBody}>
                  {allPublications.map((category, index) => (
                    <div key={index} className={styles.publicationCategory}>
                      <h3 className={styles.categoryTitle}>{category.category}</h3>
                      <ul className={styles.modalPublicationsList}>
                        {category.papers.map((paper, paperIndex) => (
                          <li key={paperIndex} className={styles.modalPublicationItem}>
                            {paper}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }
  
  export default ResearchPage;


// function ResearchPage() {
//   return (
//     <div className={styles.container}>
//       <main className={styles.researchPage}>
//         {/* Introduction Section */}
//         <section className={styles.introSection}>
//           <h1 className={styles.pageTitle}>Research and Publications</h1>
//           <p className={styles.introText}>
//             My research is motivated by the fundamental challenge of making security and privacy technologies more accessible and usable for diverse user populations. I focus on understanding how people interact with complex security systems and developing design solutions that enhance both security and usability. My work spans multiple domains including virtual reality, artificial intelligence, and blockchain technologies, always with a human-centered approach that prioritizes user needs and experiences. Through empirical studies, prototype development, and interdisciplinary collaboration, I aim to bridge the gap between theoretical security concepts and practical, usable implementations.
//           </p>
//         </section>

//         {/* Research Areas */}
//         {researchAreas.map((area) => (
//           <section key={area.id} className={styles.researchCard}>
//             <h2 className={styles.cardTitle}>{area.title}</h2>
//             <div className={styles.cardContent}>
//               <div className={styles.textContent}>
//                 <p className={styles.description}>{area.description}</p>
//                 <div className={styles.publicationsSection}>
//                   <h3 className={styles.publicationsTitle}>Publications</h3>
//                   <ul className={styles.publicationsList}>
//                     {area.publications.map((pub, index) => (
//                       <li key={index} className={styles.publicationItem}>
//                         {pub}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//               <div className={styles.imageContent}>
//                 {area.images.map((image, index) => (
//                   <figure key={index} className={styles.imageContainer}>
//                     <img 
//                       src={image.src} 
//                       alt={image.caption}
//                       className={styles.researchImage}
//                     />
//                     <figcaption className={styles.imageCaption}>
//                       {image.caption}
//                     </figcaption>
//                   </figure>
//                 ))}
//               </div>
//             </div>
//           </section>
//         ))}
//       </main>
//     </div>
//   );
// }

// export default ResearchPage;
