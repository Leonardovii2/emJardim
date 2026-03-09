import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";
import { MdMenu, MdClose } from "react-icons/md";
import "flag-icons/css/flag-icons.min.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const changeLanguage = (lang) => {
    console.log("Idioma:", lang);
    // futuramente você coloca a lógica do tradutor aqui
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header ref={menuRef}>
      <nav className={styles.topNav} aria-label="Idioma do site">
        <button
          onClick={() => changeLanguage("pt")}
          className={styles.langBtn}
          aria-label="Mudar idioma para português"
        >
          <span className="fi fi-br"></span>
        </button>

        <button
          onClick={() => changeLanguage("en")}
          className={styles.langBtn}
          aria-label="Change language to English"
        >
          <span className="fi fi-us"></span>
        </button>
      </nav>
      <nav className={styles.navBar} aria-label="Navegação principal">
        <div className={styles.logo}>
          <Link className={styles.navLink} to="/">
            em Jardim
          </Link>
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
          <button
            onClick={toggleMenu}
            className={styles.menuButton}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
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
