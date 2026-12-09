import { createFileRoute } from "@tanstack/react-router";
import { Atualizacao, H2, LinkPolitica, Mail, Rodape } from "@/components/site/Legal";
import { PaginaSimples } from "@/components/site/PaginaSimples";

const T = "Termos de Uso · Vittori Creative House";
const D = "Termos de Uso da Vittori Creative House.";

export const Route = createFileRoute("/termos")({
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
    <PaginaSimples eyebrow="Termos" titulo="Termos de Uso">
      <Atualizacao />
      <p>Estes termos valem para o uso do site vittoricreativehouse.com.br, mantido pela VITTORI AGÊNCIA DE PUBLICIDADE LTDA, CNPJ 67.786.265/0001-38. Ao navegar no site, você concorda com eles.</p>
      <H2>1. Sobre o site</H2>
      <p>O site apresenta a Vittori e os serviços que oferecemos. As informações têm caráter informativo e não constituem proposta comercial. Escopo, prazos, valores e condições de cada projeto são definidos em proposta e contrato próprios.</p>
      <H2>2. Resultados</H2>
      <p>Trabalhamos com estratégia e método, mas resultados de marketing, como alcance, engajamento, vendas ou desempenho de campanhas, dependem também de fatores externos, como os algoritmos das plataformas, o mercado e as decisões de cada cliente. Por isso, nenhuma informação do site representa garantia de resultado.</p>
      <H2>3. Propriedade intelectual</H2>
      <p>A marca, o logotipo, os textos, os elementos visuais, as animações e o código deste site pertencem à Vittori ou são usados com autorização. Não é permitido copiar, reproduzir ou usar esse conteúdo sem autorização por escrito.</p>
      <H2>4. Uso adequado</H2>
      <p>Ao usar o site, você se compromete a não tentar invadir, sobrecarregar ou prejudicar o seu funcionamento, nem usá-lo para fins ilegais.</p>
      <H2>5. Links externos</H2>
      <p>O site contém links para serviços de terceiros, como WhatsApp e Instagram. Esses serviços têm termos e políticas próprios, pelos quais a Vittori não se responsabiliza.</p>
      <H2>6. Disponibilidade</H2>
      <p>Buscamos manter o site sempre no ar, mas ele pode passar por instabilidades, manutenções ou mudanças sem aviso prévio.</p>
      <H2>7. Privacidade</H2>
      <p>O tratamento de dados pessoais segue a nossa <LinkPolitica to="/privacidade">Política de Privacidade</LinkPolitica>.</p>
      <H2>8. Alterações destes termos</H2>
      <p>Estes termos podem ser atualizados a qualquer momento. A versão válida é sempre a publicada nesta página.</p>
      <H2>9. Lei aplicável e foro</H2>
      <p>Estes termos seguem as leis brasileiras. Fica eleito o foro de Brasília/DF, ressalvados os direitos do consumidor previstos em lei.</p>
      <p>Contato: <Mail /></p>
      <Rodape />
    </PaginaSimples>
  ),
});
