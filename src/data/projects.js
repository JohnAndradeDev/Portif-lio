// As imagens ficam em /public/images
// Projetos podem ter "description" (texto simples) ou "summary" + "details" (lista detalhada).
export const projects = [
  {
    title: "Book Notes",
    description:
      "Um pequeno blog pessoal, em que cada pessoa pode fazer o login e adicionar resenhas dos livros lidos, e as resenhas são pessoais, assim você só pode ler as suas próprias resenhas.",
    image: "images/bookNotes.webp",
    github: "https://github.com/JohnAndradeDev/Book-Notes-Project.git",
    demo: "https://book-notes-project-s8sx.onrender.com",
  },
  {
    title: "Api GymPass",
    description:
      "Projeto que simula o GymPass, em que é possível fazer check-in em academias próximas a você. Desenvolvido com arquitetura em camadas, utilizando controllers, services e repositories. O projeto conta com autenticação, regras de negócio, persistência de dados com Prisma e PostgreSQL, testes automatizados e ambiente de desenvolvimento utilizando Docker.",
    image: "images/gympass-logo.webp",
    github: "https://github.com/JohnAndradeDev/Gym_Api",
  },
  {
    title: "Nexus Gamification",
    summary:
      "Plataforma corporativa de gamificação e performance, com dashboards por perfil, gestão de squads, missões, rankings, conquistas e painel administrativo.",
    details: [
      {
        label: "Backend",
        text: "Node.js, Fastify 5, TypeScript, Prisma ORM 7 (adaptador pg), PostgreSQL, JWT em cookie HttpOnly, bcryptjs, Zod, @fastify/helmet, @fastify/cors, @fastify/rate-limit e @fastify/cookie.",
      },
      {
        label: "Frontend",
        text: "React 19, Vite, TypeScript, Tailwind CSS 4, React Router e lucide-react.",
      },
      {
        label: "Infraestrutura",
        text: "Backend no Render, frontend no Netlify e banco no Neon.",
      },
      {
        label: "Acesso",
        text: "Usuário: admin@nexus.com  Senha: Admin1234",
      },
    ],
    image: "images/nexus.png",
    github: "https://github.com/JohnAndradeDev/NEXUS_GAMIFICATION",
    demo: "https://nexus-gamification.netlify.app/",
  },
];
