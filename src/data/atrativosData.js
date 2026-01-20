import logoLagoaMisteriosa from "../assets/atrativos/lagoa-misteriosa/logo-lagoa-misteriosa.svg";
import logoBurcadoDasAraras from "../assets/atrativos/buraco-das-araras/logo-buraco-das-araras.svg";
import logoRecantoEcologico from "../assets/atrativos/recanto-ecologico-rio-da-prata/logo-recanto-ecologico-rio-da-prata.svg";
import logoCemiterioDosHerois from "../assets/atrativos/cemiterio-dos-herois/logo-cemiterio-dos-herois.svg";
import logoBalnearioEcoPark from "../assets/atrativos/balneario-eco-park/logo-balneario-eco-park.svg";
import logoSantuarioRioDoPrata from "../assets/atrativos/santuario-rio-do-prata/logo-santuario-do-prata.svg";
import logoMuseuExercito from "../assets/atrativos/museu-do-exercito/logo-museu-do-exercito.svg";
import logoBalnearioSeuAssis from "../assets/atrativos/balneario-seu-assis/logo-balneario-seu-assis.svg";

import foto1 from "../assets/atrativos/lagoa-misteriosa/foto1.jpg";
import foto2 from "../assets/atrativos/lagoa-misteriosa/foto2.jpg";
import foto3 from "../assets/atrativos/lagoa-misteriosa/foto3.jpg";
import foto4 from "../assets/atrativos/lagoa-misteriosa/foto4.jpg";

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
    imagens: [],
    descricao:
      "O Buraco das Araras é uma enorme dolina rica em fauna, destacando-se as araras vermelhas e outras aves no seu habitat natural.",
    endereco: "Rodovia MS-447, s/n — Jardim, MS",
    horarioFuncionamento: "Segunda a Domingo — 08:00 às 16:30",
    telefone: "(67) 3255-1489",
    site: "",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.2544875793305!2d-56.45583442384595!3d-21.45852898772381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x947ce98611a28d97%3A0x1b8ed4a751113ecf!2sBuraco%20das%20Araras!5e0!3m2!1spt-BR!2sbr!4v...!5m2!1spt-BR!2sbr",
    mapsUrl: "https://maps.app.goo.gl/25CPyQnw8jMrGx7t7",
  },

  {
    id: "recanto-ecologico",
    slug: "recanto-ecologico",
    tipo: "atrativo",
    nome: "Recanto Ecológico Rio da Prata",
    banner: logoRecantoEcologico,
    cardImage: logoRecantoEcologico,
    imagens: ["", "", ""],
    descricao:
      "O Recanto Ecológico Rio da Prata é um destino popular para flutuação em águas cristalinas e contato direto com a natureza.",
    endereco: "Fazenda São Francisco — Jardim, MS",
    horarioFuncionamento: "Segunda a Domingo — 07:30 às 17:30",
    telefone: "(67) 3255-1489",
    site: "",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
    mapsUrl: "https://maps.app.goo.gl/...",
  },
  {
    id: "cemiterio-dos-herois",
    slug: "cemiterio-dos-herois",
    tipo: "atrativo",
    nome: "Cemitério dos Heróis",
    banner: logoCemiterioDosHerois,
    cardImage: logoCemiterioDosHerois,
    imagens: ["", "", ""],
    descricao:
      "Um sítio histórico tombado pelo patrimônio cultural que marca o local de sepultamento dos heróis da Retirada da Laguna, episódio importante da Guerra da Tríplice Aliança. Além de valor histórico, o local oferece paisagem tranquila para visitação, observação de aves e contato com a natureza.",
    endereco: "Jardim – MS, 79240-000, Brasil",
    horarioFuncionamento: "Aberto ao público em geral durante o dia",
    telefone: "(67) 3231-1045",
    site: "",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "balneario-eco-park",
    slug: "balneario-eco-park",
    tipo: "atrativo",
    nome: "Balneário Eco Park",
    banner: logoBalnearioEcoPark,
    cardImage: logoBalnearioEcoPark,
    imagens: ["", "", ""],
    descricao:
      "Um dos balneários naturais mais populares da região, às margens do Rio da Prata. Oferece day-use com acesso às águas cristalinas, restaurante, áreas de churrasco, quadras de areia, playground, Wi-Fi, estacionamento e estrutura de lazer. Ideal para famílias, grupos e dias de descanso na natureza.",
    endereco: "Rodovia BR-267, Km 510, Zona Rural, Jardim – MS",
    horarioFuncionamento: "08:00 às 17:00",
    telefone: "(67) 3255-1489",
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
    imagens: ["", "", ""],
    descricao:
      "Localizado às margens do Rio da Prata, o Santuário do Prata é um balneário natural com camping, áreas para banho, churrasqueira e lanchonete — perfeito para quem quer aproveitar a natureza e relaxar junto ao rio",
    endereco: "Jardim – MS, 79240-000",
    horarioFuncionamento: "Sexta a domingo",
    telefone: "(67) 99968-0134",
    site: "",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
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
    telefone: "via 4ª Companhia de Engenharia de Combate Mecanizada",
    site: "",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
    mapsUrl: "https://maps.app.goo.gl/...",
  },

  {
    id: "balneario-seu-assis",
    slug: "balneario-seu-assis",
    tipo: "atrativo",
    nome: "Balneário Seu Assis",
    banner: logoBalnearioSeuAssis,
    cardImage: logoBalnearioSeuAssis,
    imagens: ["", "", ""],
    descricao:
      "O Recanto Ecológico Rio da Prata é um destino popular para flutuação em águas cristalinas e contato direto com a natureza.",
    endereco: "Jardim – MS",
    horarioFuncionamento: "geralmente todos os dias",
    telefone: "(67) 99954-8040",
    site: "",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!...",
    mapsUrl: "https://maps.app.goo.gl/...",
  },
];
