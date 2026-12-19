import { useState } from "react";
import { ExternalLink } from "lucide-react";
import GithubIcon from "./GithubIcon";
import { assetUrl } from "../utils/assetUrl";

export default function ProjectCard({ project }) {
  const { title, description, summary, details, image, github, demo } = project;
  // Se a imagem não existir ainda, esconde em vez de mostrar o ícone quebrado
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="projectCard">
      {!imageFailed && (
        <img
          className="projectImg"
          src={assetUrl(image)}
          alt={`Imagem do projeto ${title}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="projectContent">
        <h3>{title}</h3>

        {details ? (
          <div className="projectDetails">
            <p>{summary}</p>
            {details.map(({ label, text }) => (
              <p key={label}>
                <strong>{label}:</strong> {text}
              </p>
            ))}
          </div>
        ) : (
          <p>{description}</p>
        )}

        {demo && (
          <p className="demoNote">
            Demo: aguarde cerca de 1 minuto para o servidor inicializar no
            primeiro acesso.
          </p>
        )}

        <div className="projectLinks">
          <a href={github} className="project-link" target="_blank" rel="noopener noreferrer">
            <GithubIcon />
            Código
          </a>

          {demo && (
            <a href={demo} className="project-link" target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
