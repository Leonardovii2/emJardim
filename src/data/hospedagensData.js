import logoHotelJardim from "../assets/hospedagens/hotel-jardim/logo-hotel-jardim.svg";

import logoEstanciaHotel from "../assets/hospedagens/estancia-hotel/logo-estancia-hotel.jpg";
import foto1EstanciaHotel from "../assets/hospedagens/estancia-hotel/foto1.jpg";
import foto2EstanciaHotel from "../assets/hospedagens/estancia-hotel/foto2.jpg";
import foto3EstanciaHotel from "../assets/hospedagens/estancia-hotel/foto3.jpg";
import foto4EstanciaHotel from "../assets/hospedagens/estancia-hotel/foto4.jpg";

import logoHotelTropical from "../assets/hospedagens/hotel-tropical/logo-hotel-tropical.jpg";
import foto1HotelTropical from "../assets/hospedagens/hotel-tropical/foto1.webp";

import logoHotelGarden from "../assets/hospedagens/hotel-garden/logo-hotel-garden.jpg";
import foto1HotelGarden from "../assets/hospedagens/hotel-garden/foto1.jpg";
import foto2HotelGarden from "../assets/hospedagens/hotel-garden/foto2.jpg";
import foto3HotelGarden from "../assets/hospedagens/hotel-garden/foto3.jpg";
import foto4HotelGarden from "../assets/hospedagens/hotel-garden/foto4.jpg";
import foto5HotelGarden from "../assets/hospedagens/hotel-garden/foto5.jpg";

export const hospedagens = [
  {
    id: "hotel-jardim",
    nome: "Hotel Jardim",
    tipo: "hospedagem",
    banner: logoHotelJardim,
    imagens: [],
    cardImage: logoHotelJardim,
    descricao:
      "Localizado no centro da cidade, este hotel é uma das opções mais bem avaliadas de Jardim, oferecendo estrutura completa para hóspedes, incluindo piscina, sauna, café da manhã incluso, estacionamento e internet.",
    endereco: "Rua Primeiro de Maio, 291, Centro Jardim – MS",
    horarioFuncionamento: "Check-in: 14:00 | Check-out: 12:00",
    telefone: "(67) 3251-1388 | (67) 3251-2233",
    site: "hoteljardim.tur.br",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sPousada%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v1765322958577!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/pousadadasararas",
  },
  {
    id: "estancia-hotel",
    nome: "Estância Hotel",
    tipo: "hospedagem",
    banner: logoEstanciaHotel,
    imagens: [
      foto1EstanciaHotel,
      foto2EstanciaHotel,
      foto3EstanciaHotel,
      foto4EstanciaHotel,
    ],
    cardImage: logoEstanciaHotel,
    descricao:
      "Um hotel com ambiente aconchegante e localização prática para quem visita Jardim a negócios ou lazer. Oferece serviços básicos de hospedagem com conforto e atendimento acolhedor.",
    endereco: "Av Duque de Caxias,2041 saída p/Bela Vista",
    horarioFuncionamento: "Check-in: 14:00 | Check-out: 12:00",
    telefone: "(67) 3251-5634",
    site: "https://www.instagram.com/estancia_hotel/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sPousada%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v1765322958577!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/pousadadasararas",
  },
  {
    id: "hotel-tropical",
    nome: "Hotel Tropical",
    tipo: "hospedagem",
    banner: foto1HotelTropical,
    imagens: [foto1HotelTropical],
    cardImage: logoHotelTropical,
    descricao:
      "A Pousada das Araras oferece acomodações confortáveis e uma atmosfera acolhedora, perfeita para relaxar após um dia explorando os atrativos naturais de Jardim-MS.",
    endereco: "Rua Primeiro de Maio, 560 – Centro, Jardim – MS",
    horarioFuncionamento: "Check-in: 14:00 | Check-out: 12:00",
    telefone: "(67) 3251-1403",
    site: "https://www.pousadadasararas.com.br/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sPousada%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v1765322958577!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/pousadadasararas",
  },
  {
    id: "hotel-garden",
    nome: "Hotel Garden",
    tipo: "hospedagem",
    banner: logoHotelGarden,
    imagens: [
      foto1HotelGarden,
      foto2HotelGarden,
      foto3HotelGarden,
      foto4HotelGarden,
      foto5HotelGarden,
    ],
    cardImage: logoHotelGarden,
    descricao:
      "A Pousada das Araras oferece acomodações confortáveis e uma atmosfera acolhedora, perfeita para relaxar após um dia explorando os atrativos naturais de Jardim-MS.",
    endereco: "Av. Fernando Aranha, 1.200, Centro - Jardim/MS",
    horarioFuncionamento: "Check-in: 14:00 | Check-out: 12:00",
    telefone: "(67) 404-3959",
    site: "https://www.instagram.com/hotelgardenjd/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sPousada%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v1765322958577!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/pousadadasararas",
  },
];
