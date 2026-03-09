import { Link } from "react-router-dom";
import styles from "./styles.module.css";

export default function Card({ item }) {
  const tipo = item.tipo || "atrativo";
  const idParaURL = item.slug;

  return (
    <Link to={`/detalhes/${tipo}/${idParaURL}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {item.logo && (
          <img
            src={item.logo}
            alt={item.nome}
            className={styles.image}
            // Prioridade alta para carregar assim que o site abrir
            fetchpriority="high"
            // Garante que o navegador não espere para processar
            loading="eager"
            // Decodificação assíncrona para não travar a thread principal
            decoding="async"
          />
        )}
      </div>

      <div className={styles.cardText}>
        <h3>{item.nome}</h3>
      </div>
    </Link>
  );
}
