import ReactLogo from "../../assets/imgs/React-icon.svg?react";
import NodeLogo from "../../assets/imgs/svgNode.svg?react";
import MysqlLogo from "../../assets/imgs/mysql-svgrepo.svg?react";
import Express from "../../assets/imgs/stack/express.svg?react";
import Redux from "../../assets/imgs/reduxSVG.svg?react";
import Nestjs from "../../assets/imgs/stack/nestjs.svg?react";
import Prisma from "../../assets/imgs/stack/prisma.svg?react";
import Postgres from "../../assets/imgs/stack/postgresql.svg?react";
import Expo from "../../assets/imgs/stack/expo.svg?react";
import Docker from "../../assets/imgs/stack/docker.svg?react";
import Styled from "../../assets/imgs/stack/styledcomponents.svg?react";
import Claude from "../../assets/imgs/stack/claude.svg?react";
import Teams from "bootstrap-icons/icons/microsoft-teams.svg?react";

import SectionTitle from "../SectionTitle";
import { TechGridStyle } from "./styled";
import Icon from "../Icon";

// Ordem = leitura do grid (5 por linha): frontend → backend → dados → extras
const technologies = [
  { name: "React", icon: <ReactLogo className="tech-icon" /> },
  { name: "TypeScript", icon: <Icon name="typescript" /> },
  { name: "JavaScript", icon: <Icon name="javascript" /> },
  { name: "Node.js", icon: <NodeLogo className="tech-icon" /> },
  { name: "NestJS", icon: <Nestjs className="tech-icon" /> },
  { name: "Express.js", icon: <Express className="tech-icon" /> },
  { name: "React Native", icon: <Expo className="tech-icon" /> },
  { name: "PostgreSQL", icon: <Postgres className="tech-icon" /> },
  { name: "Prisma", icon: <Prisma className="tech-icon" /> },
  { name: "MySQL", icon: <MysqlLogo className="tech-icon" /> },
  { name: "Styled Components", icon: <Styled className="tech-icon" /> },
  { name: "Redux", icon: <Redux className="tech-icon" /> },
  { name: "Docker", icon: <Docker className="tech-icon" /> },
  { name: "Bots para Teams", icon: <Teams className="tech-icon" /> },
  { name: "IA generativa", icon: <Claude className="tech-icon" /> },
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
