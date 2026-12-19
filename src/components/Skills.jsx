import { skills } from "../data/skills";
import "../styles/skills.css";

export default function Skills() {
  return (
    <section id="skills">
      <div className="containerHab">
        <div className="contentHab">
          <h2 className="sectionTitle">Habilidades e Ferramentas</h2>

          <div className="containerSkills">
            {skills.map(({ category, icon: Icon, technologies }) => (
              <div key={category} className="skillCard">
                <div className="skillTitle">
                  <Icon />
                  <h3>{category}</h3>
                </div>

                <div className="skillTags">
                  {technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
