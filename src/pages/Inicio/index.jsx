import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SectionCards from "../../components/SectionCards";

import styles from "./styles.module.css";

import atrativos from "../../data/atrativos.json";
import hospedagens from "../../data/hospedagens.json";
import restaurantes from "../../data/restaurantes.json";

export default function Inicio() {
  return (
    <>
      <Navbar />

      <main>
        <section className={styles.hero}>
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/images/image_jd_mobile.jpg"
            />

            <source
              media="(max-width: 1024px)"
              srcSet="/images/image_jd_tablet.jpg"
            />

            <img
              src="/images/image-jardim-oficial.jpg"
              alt="Paisagem natural de Jardim Mato Grosso do Sul"
              className={styles.heroImage}
              loading="eager"
            />
          </picture>

          <div className={styles.heroContent}>
            <h1>Descubra Jardim - MS</h1>
            <p>Sua próxima aventura começa nas águas de Jardim.</p>
          </div>
        </section>

        {/* <SectionCards
          title="Agenda Cultural"
          highlight="em Jardim"
          data={eventos}
        /> */}

        <SectionCards
          title="Atrativos turísticos"
          highlight="em Jardim"
          variant="destaque"
          data={atrativos}
        />

        {/* <SectionCards
          title="Artesanato e Compras"
          highlight="local"
          data={lojas}
        /> */}

        <SectionCards
          title="Hospedagens"
          highlight="em Jardim"
          variant="evento"
          data={hospedagens}
        />

        <SectionCards
          title="Restaurantes"
          highlight="em Jardim"
          data={restaurantes}
        />
      </main>

      <Footer />
    </>
  );
}
