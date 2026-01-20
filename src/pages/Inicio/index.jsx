import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SectionCards from "../../components/SectionCards";

import styles from "./styles.module.css";

import { atrativos } from "../../data/atrativosData";
import { hospedagens } from "../../data/hospedagensData";
import { restaurantes } from "../../data/restaurantesData";

export default function Inicio() {
  return (
    <>
      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>Descubra Jardim - MS</h1>
            <p>Turismo, natureza e gastronomia</p>
          </div>
        </section>

        <SectionCards
          title="Atrativos turísticos"
          highlight="em Jardim"
          data={atrativos}
        />

        <SectionCards
          title="Hospedagens"
          highlight="em Jardim"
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
