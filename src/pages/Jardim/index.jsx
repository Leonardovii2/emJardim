import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./styles.module.css";

export default function Jardim() {
  return (
    <>
      <Navbar />

      <main className={styles.jardim}>
        {/* Hero */}
        <section className={styles.hero}>
          <h1>Jardim – MS</h1>
          <p>Natureza, história e turismo na Serra da Bodoquena</p>
        </section>

        {/* História */}
        <section className={styles.section}>
          <h2>História da Cidade</h2>
          <p>
            Jardim é um município localizado no estado de Mato Grosso do Sul,
            inserido na região da Serra da Bodoquena. A cidade surgiu a partir do
            desenvolvimento da pecuária e da agricultura, crescendo ao longo dos
            anos e se tornando referência regional.
          </p>
          <p>
            Além de sua importância histórica, Jardim se destaca por suas
            belezas naturais, rios de águas cristalinas, balneários e atrativos
            culturais que fazem parte da identidade local.
          </p>
        </section>

        {/* Informações rápidas */}
        <section className={styles.infoGrid}>
          <div>
            <strong>📍 Localização</strong>
            <p>Serra da Bodoquena – MS</p>
          </div>
          <div>
            <strong>👥 População</strong>
            <p>Aproximadamente 26 mil habitantes</p>
          </div>
          <div>
            <strong>🌿 Destaque</strong>
            <p>Turismo ecológico e cultural</p>
          </div>
        </section>

        {/* Galeria */}
        <section className={styles.section}>
          <h2>Galeria</h2>
          <div className={styles.gallery}>
            {/* Depois você pode transformar isso em map */}
            <div className={styles.photo}></div>
            <div className={styles.photo}></div>
            <div className={styles.photo}></div>
            <div className={styles.photo}></div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
