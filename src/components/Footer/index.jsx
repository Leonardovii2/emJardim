import styles from "./styles.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />

      <div className={styles.content}>
        <p>
          © {new Date().getFullYear()} Leonardo Viana. Todos os direitos
          reservados.
        </p>
        <p>Jardim – MS, Brasil</p>
      </div>
    </footer>
  );
}
