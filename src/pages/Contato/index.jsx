import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./styles.module.css";

export default function Contato() {
  return (
    <>
      <Navbar />

      <main className={styles.contato}>
        {/* Hero */}
        <section className={styles.hero}>
          <h1>Contato</h1>
          <p>Fale conosco e tire suas dúvidas sobre o Jardim Turismo</p>
        </section>

        {/* Conteúdo */}
        <section className={styles.section}>
          {/* Informações */}
          <div className={styles.info}>
            <h2>Informações de contato</h2>

            <p>
              Entre em contato para sugestões, correções de informações ou
              parcerias relacionadas ao turismo de Jardim – MS.
            </p>

            <p>
              📧 <strong>Email:</strong> contato@emjardim.com
            </p>
            <p>
              📱 <strong>WhatsApp:</strong> (67) 9xxxx-xxxx
            </p>
            <p>
              📍 <strong>Localização:</strong> Jardim – MS
            </p>
          </div>

          {/* Formulário */}
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <h2>Envie uma mensagem</h2>

            <label>
              Nome
              <input type="text" placeholder="Seu nome" required />
            </label>

            <label>
              Email
              <input type="email" placeholder="Seu email" required />
            </label>

            <label>
              Mensagem
              <textarea placeholder="Digite sua mensagem" required></textarea>
            </label>

            <button type="submit">Enviar mensagem</button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
