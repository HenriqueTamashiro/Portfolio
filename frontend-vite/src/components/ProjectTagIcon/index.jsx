import ExpressIcon from "../../assets/imgs/stack/express.svg?react";
import NodeIcon from "../../assets/imgs/iconSizeNode.svg?react";
import MysqlIcon from "../../assets/imgs/mysql-svgrepo.svg?react";
import ReduxIcon from "../../assets/imgs/reduxSVG.svg?react";
import AxiosIcon from "../../assets/imgs/axiosSVG.svg?react";
import ReactIcon from "../../assets/imgs/React-icon.svg?react";
// stack/: ícones monocromáticos (simple-icons, CC0) com fill="currentColor"
import NestjsIcon from "../../assets/imgs/stack/nestjs.svg?react";
import PrismaIcon from "../../assets/imgs/stack/prisma.svg?react";
import PostgresIcon from "../../assets/imgs/stack/postgresql.svg?react";
import ExpoIcon from "../../assets/imgs/stack/expo.svg?react";
import DockerIcon from "../../assets/imgs/stack/docker.svg?react";
import StyledIcon from "../../assets/imgs/stack/styledcomponents.svg?react";
import ClaudeIcon from "../../assets/imgs/stack/claude.svg?react";
import RedisIcon from "../../assets/imgs/stack/redis.svg?react";
import SocketIcon from "../../assets/imgs/stack/socketdotio.svg?react";
// bootstrap-icons (já instalado): marcas que não existem no simple-icons
import TypescriptIcon from "../../assets/imgs/stack/typescript.svg?react";
import TeamsIcon from "bootstrap-icons/icons/microsoft-teams.svg?react";
import OpenaiIcon from "bootstrap-icons/icons/openai.svg?react";

/*
 * tag (como escrita em data.jsx) → ícone + nome legível.
 * O nome vira aria-label (lido pelo leitor de tela).
 */
const iconMap = {
  express: { Icon: ExpressIcon, label: "Express" },
  node: { Icon: NodeIcon, label: "Node.js" },
  mysql: { Icon: MysqlIcon, label: "MySQL" },
  redux: { Icon: ReduxIcon, label: "Redux" },
  axios: { Icon: AxiosIcon, label: "Axios" },
  react: { Icon: ReactIcon, label: "React" },
  typescript: { Icon: TypescriptIcon, label: "TypeScript" },
  nestjs: { Icon: NestjsIcon, label: "NestJS" },
  prisma: { Icon: PrismaIcon, label: "Prisma" },
  postgresql: { Icon: PostgresIcon, label: "PostgreSQL" },
  expo: { Icon: ExpoIcon, label: "React Native (Expo)" },
  docker: { Icon: DockerIcon, label: "Docker" },
  "styled-components": { Icon: StyledIcon, label: "styled-components" },
  claude: { Icon: ClaudeIcon, label: "Claude (IA)" },
  openai: { Icon: OpenaiIcon, label: "OpenAI" },
  redis: { Icon: RedisIcon, label: "Redis" },
  socketio: { Icon: SocketIcon, label: "Socket.IO" },
  teams: { Icon: TeamsIcon, label: "Microsoft Teams" },
};

export default function ProjectTagIcon({ tag, className = "tagIcon" }) {
  const entry = iconMap[tag];

  if (!entry) return null;

  const { Icon, label } = entry;
  return (
    <Icon
      className={className}
      aria-label={label}
      role="img"
    />
  );
}
