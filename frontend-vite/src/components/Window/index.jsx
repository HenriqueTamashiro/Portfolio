import { WindowLayout } from "./styled";
import { Posts } from "../../Placeholder/data2.jsx";
import { useEffect } from "react";
import { useTheme } from "styled-components";
import ornament from "../../assets/imgs/kintsugi/ornament.webp";
import useImageProgress from "../../hooks/useImageProgress";

/*
 * Sobre (layout do Figma): retrato no círculo de ouro, Fuji e ondas na base,
 * ornamento, nome e apresentação centralizados; as áreas de atuação vêm abaixo.
 */
export default function Window({ img, progress }) {
  // fujiSm (480px): o Fuji aqui tem ~200px na tela; a versão maior seria desperdício
  const { fujiSm: fuji, wavePair } = useTheme().images; // versão do modo claro/escuro
  // Retrato segura o loading; seguro contra cache (ver o hook)
  const track = useImageProgress(progress, ["post-about-image"]);
  useEffect(() => {
    progress.register("post-about-render");

    requestAnimationFrame(() => {
      progress.done("post-about-render");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <WindowLayout>
      <article className="post-about">
        <figure className="portrait">
          <div className="ring">
            <div className="disc">
              <img
                src={img}
                alt="Henrique Tamashiro"
                {...track("post-about-image")}
              />
            </div>
          </div>
          <img className="fuji" src={fuji} alt="" draggable="false" />
          <img className="waves" src={wavePair} alt="" draggable="false" />
        </figure>

        <img className="ornament" src={ornament} width="600" height="55" alt="" aria-hidden="true" />
        <h1 className="name">Henrique Tamashiro</h1>

        <p className="presentation">
          Meu nome é Henrique Tamashiro, sou Forward Deployed Engineer com
          experiência em frontend, backend e mobile, trabalhando principalmente
          com TypeScript, React e NestJS. Construo soluções de ponta a ponta,
          de bots para Microsoft Teams a plataformas com inteligência
          artificial.
        </p>

        <ul className="areas">
          {Posts.map((post) => (
            <li className="area" key={post.id}>
              <h2>{post.tittle}</h2>
              <p>{post.text.trim()}</p>
            </li>
          ))}
        </ul>
      </article>
    </WindowLayout>
  );
}
