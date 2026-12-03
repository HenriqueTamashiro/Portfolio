import { useEffect, useState } from "react";
import LoaderWrapper from "../../components/LoaderWrapper";
import ContactForm from "../../components/Forms/Contact";
import Footer from "../../components/Footer";
import KintsugiBackdrop from "../../components/KintsugiBackdrop";
import SectionTitle from "../../components/SectionTitle";
import { useTheme } from "styled-components";
import { Container } from "./styled";
import Icon from "../../components/Icon";

const channels = [
  {
    label: "Telefone",
    value: "(11) 98485-4733",
    href: "tel:+5511984854733",
    icon: "telephone",
  },
  {
    label: "E-mail",
    value: "tamashirodev@outlook.com",
    href: "mailto:tamashirodev@outlook.com",
    icon: "envelope-at",
  },
  {
    label: "LinkedIn",
    value: "in/henrique-tamashiro",
    href: "https://www.linkedin.com/in/henrique-tamashiro/",
    icon: "linkedin",
    external: true,
  },
  {
    label: "GitHub",
    value: "HenriqueTamashiro",
    href: "https://github.com/HenriqueTamashiro",
    icon: "github",
    external: true,
  },
];

export default function Contact({ progress }) {
  const { fuji, wavePair } = useTheme().images; // versão do modo claro/escuro
  const [visibility, setVisibility] = useState(false);

  useEffect(() => {
    progress.start();
    return () => progress.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    progress.register("icons-div", "form-div");

    requestAnimationFrame(() => {
      progress.done("icons-div");
      progress.done("form-div");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setVisibility(progress.status === "Success");
    document.body.style.overflow =
      progress.status === "Success" ? "auto" : "hidden";

    return () => {
      // garante limpeza ao sair da página
      document.body.style.overflow = "auto";
    };
  }, [progress.status]);

  return (
    <LoaderWrapper progress={progress}>
      <Container className={visibility ? "show" : "hide"}>
        <KintsugiBackdrop fade />

        <div className="page-body">
          <SectionTitle numeral="肆" kicker="Contato" title="Vamos conversar">
            Tem um projeto, uma vaga ou uma ideia? Escolha o canal que preferir
            ou deixe uma mensagem.
          </SectionTitle>

          <div className="grid">
            <aside className="info">
              <ul className="channels">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      className="channel"
                      href={c.href}
                      {...(c.external && { target: "_blank", rel: "noreferrer" })}
                    >
                      <span className="medallion" aria-hidden="true">
                        <Icon name={c.icon} />
                      </span>
                      <span className="channel-text">
                        <span className="channel-label">{c.label}</span>
                        <span className="channel-value">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Mesma cena do retrato do Sobre: Fuji entre as ondas */}
              <div className="scene" aria-hidden="true">
                <img className="fuji" src={fuji} alt="" draggable="false" />
                <img className="waves" src={wavePair} alt="" draggable="false" />
              </div>
            </aside>

            <div className="form-card">
              <h2>Envie uma mensagem</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </LoaderWrapper>
  );
}
