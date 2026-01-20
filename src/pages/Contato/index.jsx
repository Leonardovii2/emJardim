import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./styles.module.css";

export default function Contato() {
  return (
    <>
      <Navbar />

      <main className={styles.contato}>
        <section className={styles.hero}>
          <h1>Contato</h1>
          <p>Entre em contato conosco</p>
        </section>

        <section className={styles.section}>
          <div className={styles.info}>
            <p>📧 Email: contato@emjardim.com</p>
            <p>📱 WhatsApp: (67) 9xxxx-xxxx</p>
            <p>📍 Jardim – MS</p>
          </div>

          <form className={styles.form}>
            <input type="text" placeholder="Seu nome" />
            <input type="email" placeholder="Seu email" />
            <textarea placeholder="Sua mensagem"></textarea>
            <button type="submit">Enviar mensagem</button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
