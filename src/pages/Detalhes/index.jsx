import { useParams } from "react-router-dom";
import { atrativos } from "../../data/atrativosData";
import { hospedagens } from "../../data/hospedagensData";
import { restaurantes } from "../../data/restaurantesData";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./styles.module.css";

export default function Detalhes() {
  const { tipo, id } = useParams();

  let item = null;

  if (tipo === "atrativo") {
    item = atrativos.find((a) => a.id === id);
  }

  if (tipo === "hospedagem") {
    item = hospedagens.find((h) => h.id === id);
  }

  if (tipo === "restaurante") {
    item = restaurantes.find((r) => r.id === id);
  }

  if (!item) {
    return <h2 style={{ textAlign: "center" }}>Item não encontrado</h2>;
  }

  return (
    <>
      <Navbar />

      {/* Banner */}
      <div className={styles.banner}>
        <img
          src={item.banner}
          alt={item.nome}
          loading="eager"
          decoding="async"
        />
        <h1 className={styles.bannerTitle}>{item.nome}</h1>
      </div>

      <main className={styles.container}>
        {/* Esquerda */}
        <div className={styles.colLeft}>
          <p className={styles.descricao}>{item.descricao}</p>

          <Swiper
            className={styles.carrossel}
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 7000 }}
            loop
          >
            {item.imagens.map((img, index) => (
              <SwiperSlide key={index}>
                <img src={img} alt={item.nome} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Direita */}
        <div className={styles.colRight}>
          <div className={styles.cardMaps}>
            <iframe
              src={item.mapsEmbed}
              width="100%"
              height="auto"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />

            <ul>
              <li>
                <strong>Endereço:</strong> {item.endereco}
              </li>
              <li>
                <strong>Horário:</strong> {item.horarioFuncionamento}
              </li>
              <li>
                <strong>Telefone:</strong> {item.telefone}
              </li>
              <li>
                <strong>Site:</strong> {item.site}
              </li>
            </ul>

            <a
              href={item.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.botaoMaps}
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
