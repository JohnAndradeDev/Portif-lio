import { CodeXml, Server, Database, Wrench } from "lucide-react";

export const skills = [
  {
    category: "Front-end",
    icon: CodeXml,
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind", "React"],
  },
  {
    category: "Back-end",
    icon: Server,
    technologies: ["TypeScript", "Node.js", "Express", "Fastify", "Python", "JWT"],
  },
  {
    category: "Banco de Dados",
    icon: Database,
    technologies: ["PostgreSQL", "SQL Server", "Prisma ORM"],
  },
  {
    category: "Ferramentas",
    icon: Wrench,
    technologies: ["Git", "GitHub", "Docker", "VsCode", "Postman"],
  },
];
