import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo Section */}
        <div className={styles.logo}>
          <Link to="/" className={styles.logoLink}>
            <span className={styles.logoText}>
            Ishmam Tasin
            </span>
          </Link>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li>
              <Link 
                to="/" 
                className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/research" 
                className={`${styles.navLink} ${location.pathname === '/research' ? styles.active : ''}`}
              >
                Research & Publication
              </Link>
            </li>  
            <li>
              <Link 
                to="/thesis-mentorship" 
                className={`${styles.navLink} ${location.pathname === '/thesis-mentorship' ? styles.active : ''}`}
              >
                Thesis Mentorship
              </Link>
            </li>
            <li>
              <Link 
                to="/projects" 
                className={`${styles.navLink} ${location.pathname === '/projects' ? styles.active : ''}`}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link 
                to="/awards" 
                className={`${styles.navLink} ${location.pathname === '/awards' ? styles.active : ''}`}
              >
                Awards & Recognition
              </Link>
            </li>
            <li>
              <Link 
                to="/startup" 
                className={`${styles.navLink} ${location.pathname === '/startup' ? styles.active : ''}`}
                title="From research to startup to societal impact"
              >
                Startup
              </Link>
            </li>
            <li>
              <Link 
                to="/filming" 
                className={`${styles.navLink} ${location.pathname === '/filming' ? styles.active : ''}`}
                title="Filming & Photography"
              >
                Filming & Ph..
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
