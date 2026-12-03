import { WindowLayout } from "./styled";

/*
 * Cada <label htmlFor="x"> aponta para o <input id="x">: clicar no rótulo
 * foca o campo e o leitor de tela anuncia o nome certo.
 * `name` é a chave com que o valor seria enviado no POST.
 */
export default function ContactForm() {
  return (
    <WindowLayout>
      <form method="POST" action="">
        <div className="row">
          <label htmlFor="contact-name">
            <span className="text-label">Nome</span>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="given-name"
              placeholder="Seu nome"
            />
          </label>
          <label htmlFor="contact-surname">
            <span className="text-label">Sobrenome</span>
            <input
              id="contact-surname"
              name="surname"
              type="text"
              autoComplete="family-name"
              placeholder="Seu sobrenome"
            />
          </label>
        </div>

        <div className="row">
          <label htmlFor="contact-email">
            <span className="text-label">E-mail</span>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
            />
          </label>
          <label htmlFor="contact-phone">
            <span className="text-label">Telefone</span>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(11) 90000-0000"
            />
          </label>
        </div>

        <label htmlFor="contact-message">
          <span className="text-label">Mensagem</span>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Conte um pouco sobre o seu projeto ou ideia..."
          />
        </label>

        <button type="submit">Enviar mensagem</button>
      </form>
    </WindowLayout>
  );
}
