import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./styles.module.css";

export default function QuemSomos() {
  return (
    <>
      <Navbar />

      <main className={styles.quemSomos}>
        {/* Hero */}
        <section className={styles.hero}>
          <h1>Quem Somos</h1>
          <p>Conheça a iniciativa por trás do em Jardim</p>
        </section>

        {/* Sobre */}
        <section className={styles.section}>
          <h2>Sobre o Projeto</h2>

          <p>
            O <strong>em Jardim</strong> é uma iniciativa digital criada
            com o objetivo de centralizar, organizar e divulgar os atrativos
            turísticos da cidade de Jardim – MS.
          </p>

          <p>
            O projeto surgiu a partir da identificação de uma lacuna digital: a
            ausência de um site próprio e confiável que reunisse informações
            atualizadas sobre turismo, hospedagem e gastronomia local.
          </p>

          <p>
            Muitas vezes, Jardim acaba sendo ofuscada por cidades turísticas
            próximas, mesmo possuindo belezas naturais, história e experiências
            únicas que merecem visibilidade.
          </p>
        </section>

        {/* Por que */}
        <section className={styles.sectionAlt}>
          <h2>Por que o em Jardim?</h2>

          <p>
            Antes da criação do site, as informações disponíveis sobre a cidade
            estavam dispersas em plataformas de terceiros, frequentemente
            desatualizadas ou incompletas.
          </p>

          <p>
            O Jardim Turismo nasce como um ponto único de referência,
            facilitando o acesso à informação e contribuindo para o
            fortalecimento do turismo local.
          </p>
        </section>

        {/* O que oferece */}
        <section className={styles.section}>
          <h2>O que você encontra aqui</h2>

          <ul className={styles.list}>
            <li>🌄 Atrativos turísticos da cidade</li>
            <li>🏨 Hotéis, pousadas e hospedagens</li>
            <li>🍽️ Restaurantes e gastronomia local</li>
            <li>📍 Informações úteis para moradores e visitantes</li>
          </ul>
        </section>

        {/* Missão, Visão e Valores */}
        <section className={styles.mission}>
          <div>
            <h3>Missão</h3>
            <p>
              Divulgar Jardim – MS, promovendo seus atrativos e fortalecendo o
              turismo local por meio da informação.
            </p>
          </div>

          <div>
            <h3>Visão</h3>
            <p>
              Tornar-se a principal referência digital em informações turísticas
              da cidade.
            </p>
          </div>

          <div>
            <h3>Valores</h3>
            <p>
              Transparência, acessibilidade, valorização cultural e turismo
              sustentável.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
