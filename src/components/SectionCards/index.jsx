import styles from "./styles.module.css";
import Card from "../Card";

export default function SectionCards({ title, highlight, data }) {
  if (!data || !Array.isArray(data)) {
    return null;
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          {title} <span className={styles.highlight}>{highlight}</span>
        </h2>

        <div className={styles.cards}>
          {data.length > 0 ? (
            data.map((item) => <Card key={item.id || item.slug} item={item} />)
          ) : (
            <p className={styles.empty}>Nenhum item disponível em Jardim</p>
          )}
        </div>
      </div>
    </section>
  );
}
