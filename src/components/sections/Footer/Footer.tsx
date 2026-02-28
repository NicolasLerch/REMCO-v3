import styles from "./Footer.module.css";

import { FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { LiaLinkedin } from "react-icons/lia";
import footerContent from "../../../content/Footer";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.footerTop}>
          <span className={styles.title}>{footerContent.title}</span>
          <div className={styles.logo}>
            <img src={`/logos/${footerContent.logo}`} alt="Logo" className={styles.logoImage} />
          </div>
          <span className={styles.subtitle}>{footerContent.subtitle}</span>
        </div>
        <div className={styles.social}>
          <a
            href={footerContent.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className={styles.icon} />
          </a>
          <a
            href={footerContent.social.x}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter className={styles.icon} />
          </a>
          <a
            href={footerContent.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LiaLinkedin className={styles.icon} />
          </a>
          <a
            href={footerContent.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className={styles.icon} />
          </a>
        </div>

        <p className={styles.copyright}>
          {footerContent.legals}
        </p>
      </div>
    </footer>
  );
}
