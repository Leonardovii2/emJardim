import logoLagoaMisteriosa from "../assets/atrativos/lagoa-misteriosa/logo-lagoa-misteriosa.svg";
import logoBurcadoDasAraras from "../assets/atrativos/buraco-das-araras/logo-buraco-das-araras.svg";
import logoCemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/logo-cemiterio-dos-herois.svg";
import logoBalnearioEcoPark from "../assets/atrativos/balneario-eco-park/logo-balneario-eco-park.svg";
import logoSantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/logo-santuario-do-prata.svg";
import logoMuseuExercito from "../assets/atrativos/museu-do-exercito/logo-museu-do-exercito.svg";
import logoBalnearioSeuAssis from "../assets/atrativos/balneario-seu-assis/logo-balneario-seu-assis.svg";

import foto1 from "../assets/atrativos/lagoa-misteriosa/foto1.jpg";
import foto2 from "../assets/atrativos/lagoa-misteriosa/foto2.jpg";
import foto3 from "../assets/atrativos/lagoa-misteriosa/foto3.jpg";
import foto4 from "../assets/atrativos/lagoa-misteriosa/foto4.jpg";

import foto1BuracoDasAraras from "../assets/atrativos/buraco-das-araras/foto1.jpg";
import foto2BuracoDasAraras from "../assets/atrativos/buraco-das-araras/foto2.jpg";
import foto3BuracoDasAraras from "../assets/atrativos/buraco-das-araras/foto3.jpg";

import foto1CemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/foto1.jpg";
import foto2CemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/foto2.jpg";
import foto3CemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/foto3.jpg";
import foto4CemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/foto4.jpg";

import foto1BalnearioJardimEcoPark from "../assets/atrativos/balneario-eco-park/foto1.jpg";
import foto2BalnearioJardimEcoPark from "../assets/atrativos/balneario-eco-park/foto2.jpg";
import foto3BalnearioJardimEcoPark from "../assets/atrativos/balneario-eco-park/foto3.jpg";

import foto1SantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/foto1.jpg";
import foto2SantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/foto2.jpg";
import foto3SantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/foto3.jpg";
import foto4SantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/foto4.jpg";

import foto1SeuAssisCamping from "../assets/atrativos/balneario-seu-assis/foto1.jpg";
import foto2SeuAssisCamping from "../assets/atrativos/balneario-seu-assis/foto2.jpg";
import foto3SeuAssisCamping from "../assets/atrativos/balneario-seu-assis/foto3.jpg";
import foto4SeuAssisCamping from "../assets/atrativos/balneario-seu-assis/foto4.jpg";

export const atrativos = [
  {
    id: "lagoa-misteriosa",
    slug: "lagoa-misteriosa",
    tipo: "atrativo",
    nome: "Lagoa Misteriosa",
    banner: logoLagoaMisteriosa,
    cardImage: logoLagoaMisteriosa,
    imagens: [foto1, foto2, foto3, foto4],
    descricao:
      "A Lagoa Misteriosa é um dos principais atrativos da região de Jardim-MS, famosa pela água cristalina e pela profundidade impressionante, ideal para mergulho e ecoturismo.",
    endereco: "Rodovia MS-178, Km 26, Zona Rural — Jardim, MS",
    horarioFuncionamento: "Segunda a Domingo — 07:00 às 17:00",
    telefone: "(67) 3255-1489",
    site: "https://www.lagoamisteriosa.eco.br/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sLagoa%20Misteriosa!5e0!3m2!1spt-BR!2sbr!4v1765322958577!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/pFYLRDt8npFcwVDh9",
  },

  {
    id: "buraco-das-araras",
    slug: "buraco-das-araras",
    tipo: "atrativo",
    nome: "Buraco das Araras",
    banner: logoBurcadoDasAraras,
    cardImage: logoBurcadoDasAraras,
    imagens: [foto1BuracoDasAraras, foto2BuracoDasAraras, foto3BuracoDasAraras],
    descricao:
      "O Buraco das Araras é uma enorme dolina rica em fauna, destacando-se as araras vermelhas e outras aves no seu habitat natural.",
    endereco: "Rodovia MS-447, s/n — Jardim, MS",
    horarioFuncionamento: "Segunda a Domingo — 08:00 às 16:30",
    telefone: "(67) 3255-1489",
    site: "",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3712.4048376556634!2d-56.405675424730525!3d-21.49185718027591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947cc2bdc34221ad%3A0x971a6df4a3f4514!2sReserva%20Particular%20do%20Patrim%C3%B4nio%20Natural%20Buraco%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v1769023426592!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/25CPyQnw8jMrGx7t7",
  },

  {
    id: "cemiterio-dos-herois",
    slug: "cemiterio-dos-herois",
    tipo: "atrativo",
    nome: "Cemitério dos Heróis",
    banner: logoCemiterioDosHerois,
    cardImage: logoCemiterioDosHerois,
    imagens: [
      foto1CemiterioDosHerois,
      foto2CemiterioDosHerois,
      foto3CemiterioDosHerois,
      foto4CemiterioDosHerois,
    ],
    descricao:
      "Um sítio histórico tombado pelo patrimônio cultural que marca o local de sepultamento dos heróis da Retirada da Laguna, episódio importante da Guerra da Tríplice Aliança. Além de valor histórico, o local oferece paisagem tranquila para visitação, observação de aves e contato com a natureza.",
    endereco: "Jardim – MS, 79240-000, Brasil",
    horarioFuncionamento: "Aberto ao público em geral durante o dia",
    telefone: "(67) 00000-0000",
    site: "",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14853.383290544183!2d-56.15410733307087!3d-21.454943361506764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947d21b051340a25%3A0x4586d8d339d18a75!2sCemit%C3%A9rio%20dos%20Her%C3%B3is!5e0!3m2!1spt-BR!2sbr!4v1769023309037!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "balneario-eco-park",
    slug: "balneario-eco-park",
    tipo: "atrativo",
    nome: "Balneário Jardim Eco Park",
    banner: logoBalnearioEcoPark,
    cardImage: logoBalnearioEcoPark,
    imagens: [
      foto1BalnearioJardimEcoPark,
      foto2BalnearioJardimEcoPark,
      foto3BalnearioJardimEcoPark,
    ],
    descricao:
      "Um dos balneários naturais mais populares da região, às margens do Rio da Prata. Oferece day-use com acesso às águas cristalinas, restaurante, áreas de churrasco, quadras de areia, playground, Wi-Fi, estacionamento e estrutura de lazer. Ideal para famílias, grupos e dias de descanso na natureza.",
    endereco: "Rodovia BR-267, Km 510, Zona Rural, Jardim – MS",
    horarioFuncionamento: "08:00 às 17:00",
    telefone: "(67) 3255-4344",
    site: "jardimecopark.com.br",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "santuario-rio-do-prata",
    slug: "santuario-rio-do-prata",
    tipo: "atrativo",
    nome: "Santuário Rio do Prata",
    banner: logoSantuarioRioDoPrata,
    cardImage: logoSantuarioRioDoPrata,
    imagens: [
      foto1SantuarioRioDoPrata,
      foto2SantuarioRioDoPrata,
      foto3SantuarioRioDoPrata,
      foto4SantuarioRioDoPrata,
    ],
    descricao:
      "Localizado às margens do Rio da Prata, o Santuário do Prata é um balneário natural com camping, áreas para banho, churrasqueira e lanchonete — perfeito para quem quer aproveitar a natureza e relaxar junto ao rio",
    endereco: "Jardim – MS, 79240-000",
    horarioFuncionamento: "Sexta a domingo",
    telefone: "(67) 99968-0134",
    site: "https://www.instagram.com/santuariodoprata/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29709.537084332165!2d-56.38529757644292!3d-21.441342640019357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce637cddd00d7%3A0xb3aa8b52640e50bf!2sBalne%C3%A1rio%20Santu%C3%A1rio%20Do%20Prata!5e0!3m2!1spt-BR!2sbr!4v1769024233561!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "museu-do-exercito",
    slug: "museu-do-exercito",
    tipo: "atrativo",
    nome: "Museu do Exército",
    banner: logoMuseuExercito,
    cardImage: logoMuseuExercito,
    imagens: ["", "", ""],
    descricao:
      "Espaço cultural e museu histórico militar ligado à 4ª Companhia de Engenharia de Combate Mecanizada, com acervo referente à história da construção da região e à presença militar local. É um ponto imperdível para quem se interessa por história e memória militar da região sudoeste de MS.",
    endereco: "R. Ten. Ari Rodrigues, 252 – Jardim – MS",
    horarioFuncionamento: "Terça a sexta geralmente das 09:30 às 16:30",
    telefone: "(67) 99290-2133",
    site: "https://www.instagram.com/4ciaecmbmec.exercito/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3712.729287308249!2d-56.1375603!3d-21.4791362!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947d21011807961f%3A0x7527f5e2e7f9d814!2sMuseu%20CER-3!5e0!3m2!1spt-BR!2sbr!4v1769024334243!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "balneario-seu-assis",
    slug: "balneario-seu-assis",
    tipo: "atrativo",
    nome: "Seu Assis Camping",
    banner: logoBalnearioSeuAssis,
    cardImage: logoBalnearioSeuAssis,
    imagens: [
      foto1SeuAssisCamping,
      foto2SeuAssisCamping,
      foto3SeuAssisCamping,
      foto4SeuAssisCamping,
    ],
    descricao:
      "O Recanto Ecológico Rio da Prata é um destino popular para flutuação em águas cristalinas e contato direto com a natureza.",
    endereco: "Rodovia BR 267, Km 510 Jardim/P.Murtinhos/n",
    horarioFuncionamento: "geralmente todos os dias",
    telefone: "(67) 99954-8040",
    site: "https://www.instagram.com/seuassiscamping/",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3714.2175597664254!2d-56.39112712473251!3d-21.420691980328602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947cc276c729b413%3A0x26007b3ca6d733a5!2sSEU%20ASSIS%20Camping%20E%20Balne%C3%A1rio!5e0!3m2!1spt-BR!2sbr!4v1769024670452!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/...",
  },
];
