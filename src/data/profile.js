// Todo o conteúdo do site fica aqui. Para atualizar textos, projetos ou links,
// edite só este arquivo.

export const profile = {
  name: "Artur Silva Araújo",
  shortName: "Artur",
  role: "Engenharia de Software · Desenvolvimento web · Cybersecurity",
  tagline:
    "Estudante de Engenharia de Software e entusiasta de cybersecurity. Crio sites para negócios locais e soluções com IA pela Verus, e desenvolvo projetos próprios para aprender na prática.",
  location: "Teixeira de Freitas, BA",
  remote: "Aberto a trabalho remoto",
  email: "artursilvaaraujo31@gmail.com",
  // Foto em public/foto.webp (recortada em 4:5)
  photo: "./foto.webp",
  about: [
    "Estou construindo minha carreira com curiosidade, disciplina e atenção aos detalhes. Gosto de entender o problema antes de escrever código e de criar soluções fáceis de usar, manter e evoluir.",
    "Pela Verus Soluções Inteligentes, levo isso para negócios reais de Teixeira de Freitas, criando propostas de site para clínicas, academias e escolas.",
    "Também sou entusiasta de cybersecurity. Gosto de entender como sistemas são atacados para construir software mais seguro desde o início. O Sentinel AI nasceu dessa curiosidade, e segurança de aplicações é um dos meus próximos passos de estudo.",
  ],
  highlights: [
    { label: "Fundamentos", text: "Lógica, computação e boas práticas como base técnica." },
    { label: "Produto", text: "Do requisito à publicação: desenho, código, teste e manutenção." },
    { label: "Transparência", text: "Deixo claro o que está implementado e o que ainda é demonstração." },
    { label: "Segurança", text: "Estudo cybersecurity para pensar em proteção desde a primeira linha de código." },
  ],
  links: {
    github: "https://github.com/euartursilva",
    linkedin: "https://www.linkedin.com/in/artur-silva-ara%C3%BAjo-9614a7213",
    instagram: "https://www.instagram.com/verus.solutions/",
  },
};

// kind: "own" (projeto próprio) | "client" (proposta de site para cliente)
// image: coloque screenshots em public/projects/ e informe o caminho, ex. "./projects/radar-local.webp".
// Enquanto image for null, o card mostra um placeholder gerado.
export const projects = [
  {
    slug: "radar-local",
    kind: "own",
    area: "Produto web",
    title: "Radar Local",
    status: "MVP em evolução · repositório privado",
    description:
      "Prospecção local: encontra negócios por nicho e cidade, revisa a presença digital e exporta a lista em CSV. Sem credencial, roda com dados fictícios.",
    tags: ["JavaScript", "Web", "CSV"],
    link: { label: "Pedir acesso", href: "mailto:artursilvaaraujo31@gmail.com?subject=Acesso%20ao%20Radar%20Local" },
    image: null,
  },
  {
    slug: "maos-3d",
    kind: "own",
    area: "Visão computacional",
    title: "Cubos controlados pela mão",
    status: "Executável localmente",
    description:
      "Realidade aumentada com webcam: rastreia a mão com MediaPipe e usa o gesto de pinça para pegar e mover cubos em projeção 2.5D.",
    tags: ["Python", "OpenCV", "MediaPipe", "Pygame"],
    link: { label: "Ver código", href: "https://github.com/euartursilva/projeto-maos-3d" },
    image: null,
  },
  {
    slug: "alarme-sucesso",
    kind: "own",
    area: "Front-end",
    title: "Alarme de Sucesso",
    status: "Protótipo interativo",
    description:
      "Dashboard de rotina matinal com desafios, metas, sequência de dias e progresso. Protótipo de interface, sem backend.",
    tags: ["React", "TypeScript", "Vite"],
    link: { label: "Ver código", href: "https://github.com/euartursilva/alarme-sucesso" },
    image: null,
  },
  {
    slug: "orbit-reply",
    kind: "own",
    area: "Automação",
    title: "Orbit Reply",
    status: "Protótipo de interface",
    description:
      "Painel para organizar conversas e regras de automação do Instagram do EconominApp. Dados demonstrativos; a API da Meta é etapa futura.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: { label: "Ver código", href: "https://github.com/euartursilva/orbit-reply-econominapp" },
    image: null,
  },
  {
    slug: "economin-ios",
    kind: "own",
    area: "Mobile",
    title: "Economin iOS",
    status: "App nativo · repositório privado",
    description:
      "App iOS que integra o Economin em uma WKWebView e implementa compras Premium com StoreKit 2.",
    tags: ["Swift", "SwiftUI", "StoreKit 2"],
    link: { label: "Pedir acesso", href: "mailto:artursilvaaraujo31@gmail.com?subject=Acesso%20ao%20Economin%20iOS" },
    image: null,
  },
  {
    slug: "sentinel-ai",
    kind: "own",
    area: "Interface de segurança",
    title: "Sentinel AI",
    status: "Demonstração conceitual",
    description:
      "Protótipo visual de painel de segurança com arquitetura, detecção e incidentes. Métricas fictícias: não monitora dispositivos.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    link: { label: "Ver código", href: "https://github.com/euartursilva/sentinel-ai" },
    image: null,
  },
  {
    slug: "dr-franch",
    kind: "client",
    area: "Nutrologia e medicina esportiva",
    title: "Dr. Franch Campos",
    status: "Demonstração",
    description: "Proposta de site para consultório de nutrologia e medicina esportiva.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/site-dr.franch/" },
    code: "https://github.com/euartursilva/site-dr.franch",
    image: null,
  },
  {
    slug: "amorim-ct",
    kind: "client",
    area: "Academia",
    title: "Amorim CT",
    status: "Demonstração",
    description: "Proposta de site para centro de treinamento, com modalidades e contato.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/amorim-ct-site/" },
    code: "https://github.com/euartursilva/amorim-ct-site",
    image: null,
  },
  {
    slug: "strike-team",
    kind: "client",
    area: "Escola de muay thai",
    title: "Strike Team",
    status: "Demonstração",
    description: "Proposta de site para escola de muay thai.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/strike-team-site/" },
    code: "https://github.com/euartursilva/strike-team-site",
    image: null,
  },
  {
    slug: "3d-scan",
    kind: "client",
    area: "Radiologia odontológica",
    title: "3D Scan",
    status: "Demonstração",
    description: "Proposta de site para clínica de radiologia odontológica.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/site-3dscan-radiologia/" },
    code: "https://github.com/euartursilva/site-3dscan-radiologia",
    image: null,
  },
  {
    slug: "clinica-inovar",
    kind: "client",
    area: "Odontologia e estética",
    title: "Clínica Inovar",
    status: "Demonstração",
    description: "Proposta de site para clínica de odontologia e estética.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/site-clinica-inovar/" },
    code: "https://github.com/euartursilva/site-clinica-inovar",
    image: null,
  },
  {
    slug: "oral-centter",
    kind: "client",
    area: "Clínica odontológica",
    title: "Oral Centter",
    status: "Demonstração",
    description: "Proposta de site para clínica odontológica.",
    tags: ["Site institucional", "GitHub Pages"],
    link: { label: "Abrir site", href: "https://euartursilva.github.io/site-oral-centter/" },
    code: "https://github.com/euartursilva/site-oral-centter",
    image: null,
  },
];

// Seções da navegação fixa
export const nav = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "contato", label: "Contato" },
];
