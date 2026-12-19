import { Mail, Cat, BriefcaseBusiness, Dock } from "lucide-react";
import { assetUrl } from "../utils/assetUrl";

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#skills", label: "Habilidades" },
  { href: "#projetos", label: "Projetos" },
];

export const contacts = [
  {
    title: "Email",
    href: "mailto:johnatandias3545@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    href: "https://github.com/JohnAndradeDev",
    icon: Cat,
    external: true,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/johnatan-andrade-b04339268/",
    icon: BriefcaseBusiness,
    external: true,
  },
  {
    title: "Currículo",
    href: assetUrl("Curriculo_Johnatan_2026.pdf"),
    icon: Dock,
    external: true,
  },
];
