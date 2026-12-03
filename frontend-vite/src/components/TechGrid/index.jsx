import ReactLogo from "../../assets/imgs/React-icon.svg?react";
import NodeLogo from "../../assets/imgs/svgNode.svg?react";
import MysqlLogo from "../../assets/imgs/mysql-svgrepo.svg?react";
import Sequelize from "../../assets/imgs/sequelize-svgrepo.svg?react";
import Tailwind from "../../assets/imgs/tailwind-svgrepo.svg?react";
import Express from "../../assets/imgs/express-svgrepo.svg?react";
import Redux from "../../assets/imgs/reduxSVG.svg?react";

import SectionTitle from "../SectionTitle";
import { TechGridStyle } from "./styled";

const technologies = [
  { name: "React", icon: <ReactLogo className="tech-icon" /> },
  { name: "Node.js", icon: <NodeLogo className="tech-icon" /> },
  { name: "Express.js", icon: <Express className="tech-icon" /> },
  { name: "TypeScript", icon: <i className="bi bi-typescript" /> },
  { name: "JavaScript", icon: <i className="bi bi-javascript" /> },
  { name: "MySQL", icon: <MysqlLogo className="tech-icon" /> },
  { name: "Sequelize", icon: <Sequelize className="tech-icon" /> },
  { name: "Tailwind", icon: <Tailwind className="tech-icon" /> },
  { name: "Redux", icon: <Redux className="tech-icon" /> },
  { name: "Bootstrap", icon: <i className="bi bi-bootstrap-fill" /> },
];

export default function TechGrid() {
  return (
    <TechGridStyle>
      <SectionTitle numeral="壱" kicker="Stack" title="Tecnologias">
        Ferramentas do meu dia a dia, do frontend à infraestrutura.
      </SectionTitle>

      <ul className="tech-grid">
        {technologies.map((tech) => (
          <li key={tech.name} className="tech-card">
            <span className="medallion" aria-hidden="true">
              {tech.icon}
            </span>
            <span className="tech-name">{tech.name}</span>
          </li>
        ))}
      </ul>
    </TechGridStyle>
  );
}
