import { GraduationCap, Server, CodeXml, Rocket, ArrowRight } from "lucide-react";
import { assetUrl } from "../utils/assetUrl";
import "../styles/about.css";

const highlights = [
  { icon: GraduationCap, label: "Engenharia da Computação" },
  { icon: Server, label: "Desenvolvimento Backend" },
  { icon: CodeXml, label: "Desenvolvimento Web" },
  { icon: Rocket, label: "Projetos Pessoais" },
];

export default function About() {
  return (
    <section id="sobre">
      <div className="containerWhoIam">
        <div className="contentWhoIam">
          <h1 className="sectionTitle nameWhoIam">
            <span>OLÁ, SOU O JOHNATAN ANDRADE 👍</span>
          </h1>

          <div className="info">
            <img
              className="circleImg"
              src={assetUrl("images/foto_eu.webp")}
              alt="Foto de Johnatan"
            />

            <div className="infoContent">
              <p className="infoP">
                Estou cursando o 6° semestre de Engenharia de Computação na
                Facens, em Sorocaba. Atualmente, estou em busca de estágio em
                desenvolvimento web full-stack ou áreas relacionadas à
                tecnologia e engenharia.
              </p>

              <p className="infoP">
                Sou uma pessoa organizada e calma, além de estar sempre buscando
                aprender novas tecnologias e aprimorar minhas habilidades para
                desenvolver soluções cada vez melhores.
              </p>

              <div className="aboutHighlights">
                {highlights.map(({ icon: Icon, label }) => (
                  <div key={label} className="aboutCard">
                    <Icon />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <a href="#projetos" className="aboutButton">
                Ver meus projetos
                <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
