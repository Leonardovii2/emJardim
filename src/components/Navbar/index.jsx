import { useState } from "react";
import styles from "./styles.module.css";
import { MdMenu, MdClose } from "react-icons/md";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header>
      <div className={styles.topNav}></div>
      <nav className={styles.navBar}>
        <div className={styles.logo}>
          <h1>em Jardim</h1>
        </div>
        <div className={styles.navList}>
          <ul>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="">
                Início
              </a>
            </li>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="">
                Jardim
              </a>
            </li>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="">
                Quem somos?
              </a>
            </li>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="">
                Contato
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.mobileMenuIcon}>
          <button onClick={toggleMenu} className={styles.menuButton}>
            {menuOpen ? <MdClose size={39} /> : <MdMenu size={39} />}
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
        <ul>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="">
              Início
            </a>
          </li>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="">
              Jardim
            </a>
          </li>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="">
              Quem somos?
            </a>
          </li>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="">
              Contato
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
