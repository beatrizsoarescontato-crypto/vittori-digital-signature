import { createFileRoute } from "@tanstack/react-router";
import { Atualizacao, H2, LinkPolitica, Lista, Mail, Rodape } from "@/components/site/Legal";
import { PaginaSimples } from "@/components/site/PaginaSimples";

const T = "Política de Cookies · Vittori Creative House";
const D = "Política de Cookies da Vittori Creative House.";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PaginaSimples eyebrow="Cookies" titulo="Política de Cookies">
      <Atualizacao />
      <H2>1. O que são cookies</H2>
      <p>Cookies e tecnologias semelhantes, como o armazenamento do navegador, são pequenos registros guardados no seu dispositivo quando você visita um site. Eles ajudam o site a funcionar e a lembrar escolhas.</p>
      <H2>2. O que usamos hoje</H2>
      <Lista itens={["Essenciais: durante a sua visita, o site guarda que você já passou pela tela de entrada, para não repeti-la a cada página. Esse registro é apagado quando você fecha a aba ou o navegador.", "Segurança e desempenho: nosso provedor de hospedagem pode usar cookies estritamente necessários para proteger o site contra acessos abusivos e manter o carregamento estável."]} />
      <p>No momento, não usamos cookies de publicidade nem de análise de audiência.</p>
      <H2>3. Ferramentas futuras</H2>
      <p>Se passarmos a usar ferramentas de medição ou de anúncios, como Google Analytics ou Meta Pixel, vamos atualizar esta política e pedir o seu consentimento quando a lei exigir.</p>
      <H2>4. Como controlar os cookies</H2>
      <p>Você pode bloquear ou apagar cookies nas configurações do seu navegador. Se bloquear os essenciais, algumas partes do site podem não funcionar como esperado.</p>
      <H2>5. Dúvidas</H2>
      <p>Fale com a gente pelo e-mail <Mail />. Veja também a nossa <LinkPolitica to="/privacidade">Política de Privacidade</LinkPolitica>.</p>
      <Rodape />
    </PaginaSimples>
  ),
});
