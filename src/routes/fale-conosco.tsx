import type { ReactElement } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/fale-conosco")({
  component: FaleConosco,
  head: () => ({
    meta: [
      { title: "Fale conosco | KADÊNCIA FIT" },
      {
        name: "description",
        content: "Atendimento KADÊNCIA FIT: WhatsApp, e-mail, trocas e devoluções.",
      },
    ],
  }),
});
function FaleConosco(): ReactElement {
  return (
    <div className="container-store contact-page">
      <div className="section-heading">
        <h1>Fale conosco</h1>
        <p>Pedidos, trocas, devoluções ou qualquer dúvida: estamos aqui para ajudar.</p>
      </div>
      <div className="contact-channels">
        <Button variant="brand" size="brand" asChild>
          <a href="https://wa.me/5516993897558" target="_blank" rel="noreferrer">
            Chamar no WhatsApp
          </a>
        </Button>
        <p>
          WhatsApp (16) 99389-7558 · segunda a sexta, das 9h às 18h
          <br />
          E-mail: <a href="mailto:kadenciafit@gmail.com">kadenciafit@gmail.com</a>
          <br />
          Instagram:{" "}
          <a
            href="https://www.instagram.com/kadenciafitoficial"
            target="_blank"
            rel="noreferrer"
          >
            @kadenciafitoficial
          </a>
        </p>
      </div>
      <div className="section-heading">
        <h2>Trocas e devoluções</h2>
      </div>
      <p>
        Você tem 7 dias corridos após o recebimento para trocar ou devolver, conforme o art. 49
        do CDC.
      </p>
      <p>Para solicitar:</p>
      <ol className="contact-steps">
        <li>
          Chame no WhatsApp (16) 99389-7558 ou escreva para kadenciafit@gmail.com, informando o
          número do pedido e o motivo.
        </li>
        <li>Nós passamos as instruções de postagem da devolução.</li>
        <li>
          Após o recebimento e a conferência do produto, o reembolso sai em até 7 dias úteis,
          pelo mesmo meio de pagamento.
        </li>
      </ol>
      <p>Defeito de fabricação tem garantia de 30 dias.</p>
      <div className="section-heading">
        <h2>Rastrear pedido</h2>
      </div>
      <p>
        Assim que seu pedido for despachado, nós enviaremos o código de rastreio por e-mail e
        WhatsApp.
      </p>
    </div>
  );
}
