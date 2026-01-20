import { Link } from "react-router-dom";
import styles from "./styles.module.css";

export default function Card({ item }) {
  return (
    <Link to={`/detalhes/${item.tipo}/${item.id}`} className={styles.card}>
      {item.banner && <img src={item.banner} alt={item.nome} />}

      <div className={styles.cardText}>
        <h3>{item.nome}</h3>
      </div>
    </Link>
  );
}
