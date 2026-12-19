import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import "../styles/projects.css";

export default function Projects() {
  return (
    <section id="projetos">
      <div className="containerProj">
        <div className="contentProj">
          <h2 className="sectionTitle">Projetos Pessoais</h2>

          <div className="containerCards">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
