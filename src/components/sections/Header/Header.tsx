import { useState, useEffect } from "react";

import styles from "./Header.module.css";

const labels = [
  {
    text: "SERVICIOS",
    href: "#services",
  },
  {
    text: "QUIENES SOMOS",
    href: "#about",
  },
  {
    text: "CONTACTO",
    href: "#contact",
  },
  {
    text: "WHATSAPP",
    href: "#contact",
  },
];

const logo = "/logos/LOGO_REMCO-2.NB.png";
const logoScrolled = "/logos/LOGO_REMCO-2.P.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <div className={styles.logoContainer}>
          <a href="#home">
            <img src={scrolled ? logoScrolled : logo} alt="Logo" className={styles.logo} />
          </a>
          
        </div>
        <div className={styles.navBar}>
          {labels.map((label) => (
            <a href={label.href} key={label.text} className={`${styles.navLink} ${scrolled ? styles.navLinkScrolled : ""}`}>
              {label.text}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
