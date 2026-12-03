import Confidence from "../assets/imgs/confidence.webp";
import {
  agendaVideo,
  apiVideo,
  agendaPoster,
  apiPoster,
  videoEmBreve,
} from "../assets/Media/Videos/index";

export const Posts = [
  {
    id: 1,
    title: "Cadastro de alunos",
    img: apiVideo,
    poster: apiPoster,
    textPreview:
      "O sistema consome uma API REST e permite realizar operações completas de CRUD de alunos, incluindo criação, edição, exclusão, listagem e upload de fotos.",
    text: [
      {
        title: "Resumo",
        content:
          "O sistema consome uma API REST e permite realizar operações completas de CRUD de alunos, incluindo criação, edição, exclusão, listagem e upload de fotos.",
      },
      {
        title: "Arquitetura",
        content:
          "A aplicação segue uma arquitetura modular baseada em React. O roteamento é feito com React Router, incluindo proteção de rotas privadas. O gerenciamento de estado global é realizado com Redux Toolkit, Redux Saga e Redux Persist, sendo responsável principalmente pela autenticação e sessão do usuário.",
      },
      {
        title: "Autenticação",
        content:
          "Durante o login, uma action Redux dispara uma saga que realiza a requisição para a API. Após a autenticação, o token JWT é armazenado no estado global e automaticamente configurado no Axios para autenticar requisições subsequentes.",
      },
      {
        title: "Persistência de sessão",
        content:
          "Com o Redux Persist, o estado de autenticação é salvo no storage do navegador. Dessa forma, ao atualizar a página, o estado é restaurado e o token volta a ser aplicado nos headers de autorização das requisições HTTP.",
      },
      {
        title: "Gerenciamento de alunos",
        content:
          "As telas responsáveis pelo gerenciamento de alunos utilizam principalmente estado local do React com chamadas diretas via Axios para a API. Essa abordagem mantém o Redux focado apenas no controle de autenticação.",
      },
      {
        title: "Interface",
        content:
          "A interface foi construída utilizando styled-components para estilização, react-icons para ícones e react-toastify para feedback visual ao usuário, como notificações de sucesso ou erro.",
      },
      {
        title: "Boas práticas",
        content:
          "O projeto demonstra práticas importantes como separação de responsabilidades, arquitetura modular, centralização de requisições HTTP com Axios e proteção de rotas privadas.",
      },
    ],
    tags: ["express", "node", "redux", "axios", "mysql"],
    created_at: new Date("2024/10/28"),
    link: "https://github.com/HenriqueTamashiro/Alunos",
  },
  {
    id: 2,
    title: "Agenda",
    img: agendaVideo,
    poster: agendaPoster,
    textPreview:
      "A aplicação consiste em uma API REST desenvolvida em Node.js responsável pelo gerenciamento de dados e recursos da aplicação. O sistema permite realizar operações completas de criação, edição, exclusão e listagem de registros, além do envio e gerenciamento de arquivos associados.",

    text: [
      {
        title: "Resumo",
        content:
          "A aplicação consiste em uma API REST desenvolvida em Node.js responsável pelo gerenciamento de dados e recursos da aplicação. O sistema permite realizar operações completas de criação, edição, exclusão e listagem de registros, além do envio e gerenciamento de arquivos associados.",
      },
      {
        title: "Arquitetura",
        content:
          "A aplicação segue uma arquitetura em camadas que separa responsabilidades entre rotas, controladores, modelos e middlewares. Essa organização mantém a lógica de negócio desacoplada da camada de roteamento, facilitando manutenção, escalabilidade e organização do código.",
      },
      {
        title: "Autenticação",
        content:
          "O sistema utiliza autenticação baseada em JSON Web Token (JWT). Durante o processo de login, as credenciais do usuário são validadas e, após a autenticação bem-sucedida, um token é gerado para ser utilizado nas requisições subsequentes.",
      },
      {
        title: "Proteção de rotas",
        content:
          "As rotas privadas da aplicação são protegidas por um middleware responsável por validar o token JWT enviado pelo cliente. Esse processo garante que apenas usuários autenticados possam acessar ou modificar os recursos disponíveis na API.",
      },
      {
        title: "Manipulação de dados",
        content:
          "A API disponibiliza endpoints responsáveis pela criação, atualização, listagem e remoção de registros. As operações seguem o padrão REST, permitindo uma comunicação clara e consistente entre cliente e servidor.",
      },
      {
        title: "Upload de arquivos",
        content:
          "A aplicação também permite o envio de arquivos para o servidor utilizando middleware especializado para upload. Os arquivos são armazenados em diretórios específicos da aplicação e podem ser vinculados a registros existentes no banco de dados.",
      },
      {
        title: "Tecnologias",
        content:
          "O projeto foi desenvolvido utilizando Node.js e Express para construção da API REST, Sequelize como ORM para comunicação com o banco de dados relacional, além de bibliotecas auxiliares para autenticação, upload de arquivos e gerenciamento de variáveis de ambiente.",
      },
      {
        title: "Boas práticas",
        content:
          "O projeto demonstra boas práticas como separação de responsabilidades, organização modular do código, uso de autenticação segura, abstração do banco de dados através de ORM e estrutura preparada para ambientes de desenvolvimento e produção.",
      },
    ],
    tags: ["express", "node", "mysql"],
    created_at: new Date("2024/08/15"),
    link: "https://github.com/HenriqueTamashiro/Agenda",
  },
  {
    id: 3,
    title: "Confidence",
    img: Confidence,
    textPreview:
      "Esta foi uma das primeiras aplicações web que desenvolvi. O projeto consiste em um sistema monolítico para gestão e liberação de acessos, onde o frontend estático e o backend em Node.js são executados no mesmo servidor. A aplicação foi criada com o objetivo de praticar conceitos fundamentais de desenvolvimento web, autenticação de usuários e integração com banco de dados.",
    text: [
      {
        title: "Resumo",
        content:
          "Esta foi uma das primeiras aplicações web que desenvolvi. O projeto consiste em um sistema monolítico para gestão e liberação de acessos, onde o frontend estático e o backend em Node.js são executados no mesmo servidor. A aplicação foi criada com o objetivo de praticar conceitos fundamentais de desenvolvimento web, autenticação de usuários e integração com banco de dados.",
      },
      {
        title: "Arquitetura",
        content:
          "A aplicação segue uma arquitetura monolítica simples. O servidor Express é responsável tanto pelas rotas da API quanto pela entrega dos arquivos estáticos do frontend. As páginas HTML e scripts JavaScript compõem a camada de apresentação, enquanto o backend centraliza as regras de negócio e a comunicação com o banco de dados.",
      },
      {
        title: "Autenticação",
        content:
          "O sistema implementa autenticação utilizando JSON Web Token (JWT). Durante o login, as credenciais do usuário são verificadas e um token é gerado para autenticar requisições subsequentes nas rotas administrativas. As senhas são armazenadas utilizando hash criptográfico com bcrypt.",
      },
      {
        title: "Fluxo da aplicação",
        content:
          "Usuários podem consultar acessos através da página principal informando um identificador e uma chave de acesso. O backend retorna as informações correspondentes e remove o registro após a consulta, implementando um fluxo de acesso de uso único. Usuários autenticados possuem acesso a páginas administrativas para geração de chaves e cadastro de novos acessos.",
      },
      {
        title: "Persistência de dados",
        content:
          "Os dados da aplicação são armazenados em um banco de dados MySQL. O backend se comunica com o banco utilizando o driver mysql, mantendo registros de usuários operadores e dos acessos cadastrados no sistema.",
      },
      {
        title: "Tecnologias",
        content:
          "O backend foi desenvolvido utilizando Node.js e Express, com integração ao banco de dados MySQL. Para autenticação e segurança são utilizadas bibliotecas como jsonwebtoken e bcrypt. O frontend foi construído utilizando HTML, CSS e JavaScript puro. O projeto também utiliza dotenv para variáveis de ambiente, cors para controle de origem e express-session para gerenciamento de sessões.",
      },
      {
        title: "Deploy",
        content:
          "O deploy da aplicação é realizado em um servidor EC2 utilizando GitHub Actions. O pipeline automatiza a atualização do código no servidor através de conexão SSH sempre que alterações são enviadas ao repositório.",
      },
      {
        title: "Boas práticas",
        content:
          "Mesmo sendo um projeto inicial, a aplicação demonstra conceitos importantes como autenticação baseada em token, integração com banco de dados relacional, organização básica entre frontend e backend e automação de deploy utilizando GitHub Actions.",
      },
    ],
    tags: ["express", "node"],
    created_at: new Date("2024/02/01"),
    link: "https://github.com/HenriqueTamashiro/Projeto-Conference",
  },

  /*
   * ---------------------------------------------------------------------
   * Projetos sem gravação ainda: `img: videoEmBreve` mostra o placeholder.
   * Para trocar pelo vídeo real:
   *   1. coloque o .mp4 em src/assets/Media/Videos/ (e a capa .webp, se tiver);
   *   2. importe e exporte em src/assets/Media/Videos/index.jsx;
   *   3. aqui: img: seuVideo, poster: suaCapa.
   * Projetos de clientes usam nomes genéricos. Só repositórios públicos têm
   * link; os privados ficam com link: "" (botão GitHub desativado) até
   * serem abertos.
   * ---------------------------------------------------------------------
   */
  {
    id: 4,
    title: "Bot de lembretes para Microsoft Teams",
    img: videoEmBreve,
    textPreview:
      "Bot e aplicativo (aba) do Microsoft Teams que transformam uma frase como \"reunião do projeto amanhã às 14:30\" em um lembrete, avisando o usuário no chat na hora marcada.",
    text: [
      {
        title: "Resumo",
        content:
          "Bot e aplicativo (aba) do Microsoft Teams que transformam uma frase como \"reunião do projeto amanhã às 14:30\" em um lembrete, avisando o usuário no chat na hora marcada. Também há um painel web dentro do próprio Teams para listar, editar e excluir lembretes.",
      },
      {
        title: "Arquitetura",
        content:
          "Backend em NestJS organizado em módulos (bot, lembretes, usuários, calendário, autenticação e segurança). O Teams envia cada mensagem para o endpoint do bot, um parser extrai \"o quê\" e \"quando\", o serviço de lembretes persiste no PostgreSQL via Prisma e um agendador dispara a mensagem proativa no horário certo.",
      },
      {
        title: "Integração com a Microsoft",
        content:
          "O bot usa o Bot Framework (botbuilder) com cards adaptativos e mensagens proativas. A aba usa o SDK do Teams (teams-js) para identificar o usuário, e o módulo de calendário consulta o Microsoft Graph. Fusos horários são tratados com date-fns-tz.",
      },
      {
        title: "Segurança",
        content:
          "A identidade do usuário vem do token do Teams validado no servidor, nunca de um ID enviado pelo cliente. Senhas usam argon2, as rotas têm limite de requisições (throttler) e os dados de entrada passam por class-validator.",
      },
      {
        title: "Frontend",
        content:
          "Painel em React + TypeScript + Vite com styled-components, animações com GSAP e o React Compiler para otimizar renderizações.",
      },
    ],
    tags: ["nestjs", "typescript", "prisma", "postgresql", "react", "teams"],
    created_at: new Date("2026/04/15"),
    link: "",
  },
  {
    id: 5,
    title: "Bot de celebrações corporativas",
    img: videoEmBreve,
    textPreview:
      "Bot do Microsoft Teams com painel web que publica automaticamente no canal da equipe os aniversários, o tempo de empresa e as datas especiais de cada colaborador.",
    text: [
      {
        title: "Resumo",
        content:
          "Bot do Microsoft Teams com painel web que publica automaticamente no canal da equipe os aniversários, o tempo de empresa e as datas especiais de cada colaborador. Exemplo: em 10/02, às 9h, aparece no canal \"Hoje João completa 6 anos de empresa!\".",
      },
      {
        title: "Multiempresa",
        content:
          "A mesma instalação atende várias empresas, cada uma com os próprios dados. Há três níveis de acesso: administrador da plataforma, administrador da empresa (RH) e colaborador, que apenas recebe as homenagens.",
      },
      {
        title: "Arquitetura",
        content:
          "API em NestJS com Prisma e PostgreSQL. Um agendador (@nestjs/schedule) roda a cada 5 minutos, publica cada celebração no horário configurado e registra o que já foi enviado para nunca repetir uma mensagem.",
      },
      {
        title: "Integrações",
        content:
          "Os colaboradores podem ser sincronizados do Microsoft Entra ID (nome, cargo, nascimento e admissão) ou importados de planilhas Excel. O painel faz login com a conta Microsoft (MSAL) e as mensagens de parabéns podem ser redigidas com IA (Claude).",
      },
      {
        title: "Frontend",
        content:
          "Painel em React 19 + TypeScript + Vite com styled-components e React Router: dashboard, agenda, colaboradores, canais, avisos e configurações de IA.",
      },
    ],
    tags: ["nestjs", "typescript", "prisma", "postgresql", "react", "teams", "claude"],
    created_at: new Date("2026/11/12"),
    link: "",
  },
  {
    id: 6,
    title: "Portal jurídico multiempresa com IA",
    img: videoEmBreve,
    textPreview:
      "Plataforma para escritórios e empresas gerarem e acompanharem petições com apoio de IA, com usuários, cargos, créditos e arquivos separados por empresa.",
    text: [
      {
        title: "Resumo",
        content:
          "Plataforma para escritórios e empresas gerarem e acompanharem petições com apoio de IA, com usuários, cargos, créditos e arquivos separados por empresa. Projeto desenvolvido para um cliente.",
      },
      {
        title: "Arquitetura",
        content:
          "API em NestJS organizada por funcionalidades, com Prisma e PostgreSQL. Jobs de processamento rodam em segundo plano com Redis e ferramentas em Python, e os arquivos das empresas ficam no Azure Blob Storage.",
      },
      {
        title: "Inteligência artificial",
        content:
          "Modelos de petição combinam fluxo, prompt e instruções de agente. A geração usa provedores de IA (OpenAI e Anthropic) configuráveis por empresa, com controle de créditos e de consumo de tokens. O resultado pode ser exportado para DOCX e PDF (Puppeteer).",
      },
      {
        title: "Segurança",
        content:
          "Login com access e refresh token, MFA por e-mail, guards de permissão por perfil, recuperação de senha e criptografia AES-256-GCM das instruções de agente e das chaves de IA. As entradas são validadas com Zod.",
      },
      {
        title: "Frontend",
        content:
          "Aplicação em React + TypeScript + Vite com telas de casos, precedentes, arquivos, equipe, dashboard da empresa e acompanhamento de jobs.",
      },
    ],
    tags: ["nestjs", "typescript", "prisma", "postgresql", "redis", "openai", "claude", "react"],
    created_at: new Date("2026/06/24"),
    link: "",
  },
  {
    id: 7,
    title: "E-commerce de colecionáveis 3D",
    img: videoEmBreve,
    textPreview:
      "Loja virtual de colecionáveis produzidos em impressão 3D, com catálogo filtrável, pedidos personalizados, checkout, área do cliente e painel administrativo.",
    text: [
      {
        title: "Resumo",
        content:
          "Loja virtual de colecionáveis produzidos em impressão 3D, com catálogo filtrável, pedidos personalizados, checkout, área do cliente e painel administrativo. Projeto desenvolvido para um cliente.",
      },
      {
        title: "Frontend",
        content:
          "React 19 + TypeScript + Vite com styled-components e React Router, recriado em alta fidelidade a partir do design original. Cada página tem seu index.tsx e um handler.ts com os hooks e o estado, separando a lógica da apresentação.",
      },
      {
        title: "Backend",
        content:
          "API em NestJS com módulos de autenticação, usuários, perfil, produtos, pedidos, pagamentos, uploads e administração, usando Prisma com PostgreSQL.",
      },
      {
        title: "Segurança",
        content:
          "Senhas com argon2, JWT, cabeçalhos de segurança com Helmet, limite de requisições com throttler e validação de todos os dados de entrada com class-validator. O preço do pedido é calculado no servidor, não confiado ao cliente.",
      },
    ],
    tags: ["nestjs", "typescript", "prisma", "postgresql", "react", "styled-components"],
    created_at: new Date("2026/06/23"),
    link: "https://github.com/HenriqueTamashiro/savepoint3d-frontend",
    // Vários repositórios: a página Projetos mostra um botão para cada
    repos: [
      { label: "Frontend", url: "https://github.com/HenriqueTamashiro/savepoint3d-frontend" },
      { label: "Backend", url: "https://github.com/HenriqueTamashiro/savepoint3d-backend" },
    ],
  },
  {
    id: 8,
    title: "App de agendamento para salão de beleza",
    img: videoEmBreve,
    textPreview:
      "Aplicativo mobile para clientes agendarem serviços com os profissionais do salão, com avaliações, ofertas e painel do administrador.",
    text: [
      {
        title: "Resumo",
        content:
          "Aplicativo mobile para clientes agendarem serviços com os profissionais do salão, com avaliações, ofertas e painel do administrador. Projeto desenvolvido para um cliente.",
      },
      {
        title: "Aplicativo",
        content:
          "Feito com React Native e Expo (expo-router) em TypeScript, com navegação por abas, animações com Reanimated e ícones Lucide.",
      },
      {
        title: "Backend em Clean Architecture",
        content:
          "API em Node.js + Express + Prisma + PostgreSQL dividida em domínio, casos de uso, infraestrutura e HTTP. Cada caso de uso tem uma única responsabilidade e os providers (hash, token, e-mail) são trocáveis sem alterar a regra de negócio, aplicando os princípios SOLID.",
      },
      {
        title: "Segurança e observabilidade",
        content:
          "JWT com refresh token, bcrypt, Helmet, limite de requisições, validação com Zod e logs estruturados com Winston e Morgan.",
      },
    ],
    tags: ["expo", "typescript", "node", "express", "prisma", "postgresql"],
    created_at: new Date("2025/06/02"),
    link: "https://github.com/HenriqueTamashiro/salaoAPP-Frontend",
    // Vários repositórios: a página Projetos mostra um botão para cada
    repos: [
      { label: "Frontend", url: "https://github.com/HenriqueTamashiro/salaoAPP-Frontend" },
      { label: "Backend", url: "https://github.com/HenriqueTamashiro/salaoApp-Backend" },
    ],
  },
  {
    id: 9,
    title: "App de apadrinhamento para ONG",
    img: videoEmBreve,
    textPreview:
      "Aplicativo que conecta padrinhos, afilhados e a equipe de uma instituição social, com acompanhamento das crianças, mensagens, fotos, eventos e notícias.",
    text: [
      {
        title: "Resumo",
        content:
          "Aplicativo que conecta padrinhos, afilhados e a equipe de uma instituição social, com acompanhamento das crianças, mensagens, fotos, eventos e notícias. Projeto desenvolvido em equipe.",
      },
      {
        title: "Aplicativo",
        content:
          "React Native com Expo e TypeScript, navegação com expo-router, dados com TanStack React Query e tRPC, tema claro e escuro e notificações.",
      },
      {
        title: "Backend",
        content:
          "API em Node.js + Express com PostgreSQL e Prisma, autenticação com JWT e bcrypt, upload de fotos com Multer e mensagens em tempo real com Socket.IO. O banco roda localmente com Docker Compose.",
      },
    ],
    tags: ["expo", "typescript", "node", "express", "prisma", "postgresql", "socketio", "docker"],
    created_at: new Date("2026/08/10"),
    link: "",
  },
  {
    id: 10,
    title: "Site institucional de advocacia",
    img: videoEmBreve,
    textPreview:
      "Site institucional estático para um escritório de advocacia, construído a partir do manual de identidade visual da marca, com contato direto pelo WhatsApp.",
    text: [
      {
        title: "Resumo",
        content:
          "Site institucional estático para um escritório de advocacia, construído a partir do manual de identidade visual da marca, com contato direto pelo WhatsApp. Projeto desenvolvido para um cliente.",
      },
      {
        title: "Arquitetura",
        content:
          "React 19 + TypeScript + Vite com styled-components e React Router. O conteúdo (contatos, menu, áreas de atuação) fica separado em arquivos de dados, e um pequeno serviço monta o link do WhatsApp no lugar de uma API.",
      },
      {
        title: "Publicação",
        content:
          "Gera arquivos estáticos que rodam em qualquer hospedagem; o fallback de rotas da SPA já vem configurado para Apache/LiteSpeed, Netlify e Cloudflare Pages. Os textos seguem as regras de publicidade da OAB.",
      },
    ],
    tags: ["react", "typescript", "styled-components"],
    created_at: new Date("2026/12/01"),
    link: "",
  },
  {
    id: 11,
    title: "CMS de portfólio",
    img: videoEmBreve,
    textPreview:
      "Gerenciador de conteúdo para portfólio: API com área administrativa para publicar posts e imagens, consumida por um frontend em React.",
    text: [
      {
        title: "Resumo",
        content:
          "Gerenciador de conteúdo para portfólio: API com área administrativa para publicar posts e imagens, consumida por um frontend em React.",
      },
      {
        title: "Backend",
        content:
          "NestJS com Prisma e PostgreSQL, módulos de autenticação, usuários, posts, uploads e administração. Senhas com argon2, sessão com JWT e validação com class-validator.",
      },
      {
        title: "Frontend",
        content:
          "React + TypeScript + Vite. Em desenvolvimento, as chamadas para /api são encaminhadas pelo proxy do Vite ao backend, evitando problemas de CORS.",
      },
    ],
    tags: ["nestjs", "typescript", "prisma", "postgresql", "react"],
    created_at: new Date("2026/06/23"),
    link: "",
  },
];
