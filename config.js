/* ============================================================
   CONFIGURAÇÃO DO PORTFÓLIO — edite só este arquivo
   ============================================================ */

window.CONFIG = {
  // WhatsApp com DDI + DDD, só números
  whatsapp: "5591993616275",

  // @ do Instagram, sem o @
  instagram: "_pauloesquerdo",

  // Mensagem que já vem escrita quando a pessoa clica no botão
  mensagem: "Olá, Paulo! Vi seu portfólio e quero um site para o meu negócio."
};

/* ------------------------------------------------------------
   TRABALHOS — um item por card, na ordem da grade.
   tipo:  "Projeto" (cliente real) ou "Modelo" (demonstração)
   link:  endereço do site publicado; deixe "" para mostrar "Em breve"
   capa:  imagem dentro da pasta img/
   fundo: cor atrás da capa (usada nas logos)
   ------------------------------------------------------------ */
window.SITES = [
  {
    nome: "Esquerdo Refrigeração",
    nicho: "Ar-condicionado · Belém",
    tipo: "Projeto",
    link: "https://esquerdo-refrigeracao.netlify.app",
    capa: "img/esquerdo.jpg",
    fundo: "#0b1220",
    foto: true
  },
  {
    nome: "Ipê Odonto",
    nicho: "Clínica odontológica",
    tipo: "Modelo",
    link: "https://ipe-odonto-modelo.netlify.app",
    capa: "img/ipe-odonto.jpg",
    fundo: "#0F2A3D",
    foto: true
  },
  {
    nome: "Torque Norte Auto Center",
    nicho: "Oficina mecânica",
    tipo: "Modelo",
    link: "https://torque-norte-modelo.netlify.app",
    capa: "img/torque-norte.jpg",
    fundo: "#111827",
    foto: true
  },
  {
    nome: "Mangueira Barber Club",
    nicho: "Barbearia",
    tipo: "Modelo",
    link: "https://mangueira-barber-modelo.netlify.app",
    capa: "img/mangueira-barber-2.jpg",
    fundo: "#1C1917",
    foto: true
  },
  {
    nome: "Vila Pet",
    nicho: "Veterinária e pet shop",
    tipo: "Modelo",
    link: "",
    capa: "img/04-vila-pet.png",
    fundo: "#3B1F5C"
  },
  {
    nome: "Prisma Contabilidade",
    nicho: "Escritório de contabilidade",
    tipo: "Modelo",
    link: "",
    capa: "img/05-prisma-contabil.png",
    fundo: "#0F172A"
  }
];
