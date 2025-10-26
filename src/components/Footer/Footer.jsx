import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.copyright}>
          © 2025 Md Ishmam Tasin. All rights reserved.
        </div>
        <div className={styles.copyright}>
          Last updated: August 21, 2025
        </div>
      </div>
    </footer>
  );
}

export default Footer;
