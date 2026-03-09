import styles from "./styles.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar}></div>

      <div className={styles.content}>
        <p>em Jardim - Mato Grosso do SULLL - Brasil</p>

        <p>Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
