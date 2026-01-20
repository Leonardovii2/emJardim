import { useState } from "react";
import { Link } from "react-router-dom";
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
              <Link className={styles.navLink} to="/">
                Início
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link className={styles.navLink} to="/jardim">
                Jardim
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link className={styles.navLink} to="/quem-somos">
                Quem somos?
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link className={styles.navLink} to="/contato">
                Contato
              </Link>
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
            <Link className={styles.navLink} to="/" onClick={toggleMenu}>
              Início
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link className={styles.navLink} to="/jardim" onClick={toggleMenu}>
              Jardim
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link
              className={styles.navLink}
              to="/quem-somos"
              onClick={toggleMenu}
            >
              Quem somos?
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link className={styles.navLink} to="/contato" onClick={toggleMenu}>
              Contato
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
