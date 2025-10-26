import React, { useState } from "react";
import styles from "./FilmingPage.module.css";

// Videos data (YouTube video IDs and info)
const videosData = [
  {
    id: 1,
    title: "Campus Life Documentary",
    duration: "5:42",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    thumbnail: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`,
    description: "A documentary capturing the essence of university life"
  },
  {
    id: 2,
    title: "Tech Innovation Showcase",
    duration: "8:15",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    thumbnail: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`,
    description: "Showcasing innovative technology projects"
  },
  {
    id: 3,
    title: "Research Lab Tour",
    duration: "3:28",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    thumbnail: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`,
    description: "Behind the scenes at the research laboratory"
  },
  {
    id: 4,
    title: "Conference Highlights",
    duration: "6:33",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    thumbnail: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`,
    description: "Key moments from academic conference"
  }
];

// Photos data
const photosData = [
  {
    id: 1,
    src: "../../public/User Ver 2.png",
    alt: "University Campus Architecture",
    title: "Campus Architecture"
  },
  {
    id: 2,
    src: "/photo2.jpg",
    alt: "Research Lab Equipment",
    title: "Research Lab"
  },
  {
    id: 3,
    src: "/photo3.jpg",
    alt: "Conference Presentation",
    title: "Conference Moment"
  },
  {
    id: 4,
    src: "/photo4.jpg",
    alt: "Technology Showcase",
    title: "Tech Exhibition"
  },
  {
    id: 5,
    src: "/photo5.jpg",
    alt: "Team Collaboration",
    title: "Teamwork"
  },
  {
    id: 6,
    src: "/photo6.jpg",
    alt: "Innovation Fair",
    title: "Innovation Fair"
  }
];

function FilmingPage() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const openVideoModal = (video) => {
    setSelectedVideo(video);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  const openPhotoModal = (photo) => {
    setSelectedPhoto(photo);
  };

  const closePhotoModal = () => {
    setSelectedPhoto(null);
  };

  const handleVideoModalClick = (e) => {
    if (e.target === e.currentTarget) {
      closeVideoModal();
    }
  };

  const handlePhotoModalClick = (e) => {
    if (e.target === e.currentTarget) {
      closePhotoModal();
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.filmingPage}>
        {/* Introduction Section */}
        <section className={styles.titleSection}>
          <h1 className={styles.pageTitle}>Filming & Photography</h1>
          <p className={styles.introText}>
            Beyond research and academics, I am passionate about visual storytelling through filming and photography. This creative outlet allows me to document important moments, capture the essence of academic life, and explore the intersection of technology and art. Through video production and photography, I aim to share stories that inspire, educate, and connect with diverse audiences. Each project represents my commitment to preserving meaningful experiences and communicating complex ideas through compelling visual narratives.
          </p>
        </section>

        {/* Videos Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Random Compilations</h2>
          <div className={styles.videoGrid}>
            {videosData.map((video) => (
              <div 
                key={video.id} 
                className={styles.videoCard}
                onClick={() => openVideoModal(video)}
              >
                <div className={styles.videoThumbnail}>
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className={styles.thumbnailImage}
                  />
                  <div className={styles.playButton}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className={styles.duration}>{video.duration}</div>
                </div>
                <div className={styles.videoInfo}>
                  <h3 className={styles.videoTitle}>{video.title}</h3>
                  <p className={styles.videoDescription}>{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Photos Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Random Clicks</h2>
          <div className={styles.photoGrid}>
            {photosData.map((photo) => (
              <div 
                key={photo.id} 
                className={styles.photoCard}
                onClick={() => openPhotoModal(photo)}
              >
                <img 
                  src={photo.src} 
                  alt={photo.alt}
                  className={styles.photoImage}
                />
                <div className={styles.photoOverlay}>
                  <span className={styles.photoTitle}>{photo.title}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Video Modal */}
        {selectedVideo && (
          <div className={styles.videoModalOverlay} onClick={handleVideoModalClick}>
            <div className={styles.videoModalContent}>
              <button 
                className={styles.videoCloseButton}
                onClick={closeVideoModal}
                aria-label="Close video"
              >
                ×
              </button>
              <div className={styles.videoWrapper}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?rel=0&modestbranding=1`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className={styles.videoModalInfo}>
                <h3 className={styles.videoModalTitle}>{selectedVideo.title}</h3>
                <p className={styles.videoModalDescription}>{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Photo Modal */}
        {selectedPhoto && (
          <div className={styles.photoModalOverlay} onClick={handlePhotoModalClick}>
            <div className={styles.photoModalContent}>
              <button 
                className={styles.photoCloseButton}
                onClick={closePhotoModal}
                aria-label="Close photo"
              >
                ×
              </button>
              <img 
                src={selectedPhoto.src} 
                alt={selectedPhoto.alt}
                className={styles.modalPhoto}
              />
              <div className={styles.photoModalTitle}>{selectedPhoto.title}</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default FilmingPage;
