import styles from "./styles.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />

      <div className={styles.content}>
        <p>Todos os direitos reservados.</p>
        <p>em Jardim - Mato Grosso do SULLL - Brasil</p>
      </div>
    </footer>
  );
}
