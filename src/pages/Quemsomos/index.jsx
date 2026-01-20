import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./styles.module.css";

export default function QuemSomos() {
  return (
    <>
      <Navbar />

      <main className={styles.quemSomos}>
        <section className={styles.hero}>
          <h1>Quem Somos</h1>
          <p>Conheça a história por trás do Jardim Turismo</p>
        </section>

        <section className={styles.section}>
          <p>
            O site <strong>Jardim Turismo</strong> nasceu com o objetivo de
            valorizar e divulgar os atrativos turísticos da cidade de Jardim –
            MS.
          </p>

          <p>
            O projeto teve início a partir de um aluno do curso técnico em
            Informática do IFMS, que percebeu a ausência de um site próprio e
            centralizado sobre os atrativos da cidade.
          </p>

          <p>
            Muitas pessoas conhecem cidades próximas, como Bonito, mas acabam
            não percebendo que Jardim também possui belezas naturais, história e
            turismo de qualidade.
          </p>

          <p>
            A proposta é oferecer uma plataforma simples, organizada e
            acessível, reunindo informações sobre atrativos turísticos,
            hospedagens e restaurantes.
          </p>
        </section>

        <section className={styles.mission}>
          <div>
            <h3>Missão</h3>
            <p>Divulgar Jardim e fortalecer o turismo local.</p>
          </div>

          <div>
            <h3>Visão</h3>
            <p>Tornar-se referência em informações turísticas da cidade.</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
