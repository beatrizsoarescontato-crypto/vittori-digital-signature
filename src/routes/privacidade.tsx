import { createFileRoute } from "@tanstack/react-router";
import { Atualizacao, H2, LinkPolitica, Lista, Mail, Rodape } from "@/components/site/Legal";
import { PaginaSimples } from "@/components/site/PaginaSimples";

const T = "Política de Privacidade · Vittori Creative House";
const D = "Política de Privacidade da Vittori Creative House.";

export const Route = createFileRoute("/privacidade")({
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
    <PaginaSimples eyebrow="Privacidade" titulo="Política de Privacidade">
      <Atualizacao />
      <p>Esta política explica como a VITTORI AGÊNCIA DE PUBLICIDADE LTDA ("Vittori"), CNPJ 67.786.265/0001-38, com sede em Brasília/DF, trata os dados pessoais de quem visita este site ou entra em contato conosco, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>
      <H2>1. Quem é o controlador</H2>
      <p>A Vittori é a controladora dos dados tratados neste site. Para qualquer assunto sobre privacidade e dados pessoais, fale com a gente pelo e-mail <Mail />.</p>
      <H2>2. Quais dados tratamos</H2>
      <Lista itens={["Dados que você nos envia ao entrar em contato por WhatsApp, e-mail ou Instagram: nome, telefone, e-mail, nome da empresa e o conteúdo da mensagem.", "Dados técnicos de navegação registrados automaticamente pelo nosso provedor de hospedagem e segurança, como endereço IP, tipo de navegador, data e hora de acesso e páginas visitadas."]} />
      <p>Este site não tem formulário de cadastro e não solicita dados pessoais sensíveis.</p>
      <H2>3. Para que usamos os dados</H2>
      <Lista itens={["Responder ao seu contato, entender sua necessidade e enviar propostas (procedimentos preliminares a um contrato e legítimo interesse).", "Prestar os serviços contratados (execução de contrato).", "Cumprir obrigações legais, fiscais e regulatórias (cumprimento de obrigação legal).", "Manter o site seguro e funcionando e prevenir fraudes (legítimo interesse)."]} />
      <p>Não vendemos dados pessoais.</p>
      <H2>4. Com quem compartilhamos</H2>
      <p>Somente com fornecedores necessários para essas finalidades, como hospedagem do site, serviço de e-mail, plataformas de comunicação (WhatsApp e Instagram), meios de pagamento e assinatura eletrônica de contratos, além de autoridades quando a lei exigir. Alguns desses fornecedores podem armazenar dados fora do Brasil; nesses casos, a transferência segue as regras da LGPD.</p>
      <H2>5. Por quanto tempo guardamos</H2>
      <p>Pelo tempo necessário para atender à finalidade do contato ou do contrato e pelos prazos exigidos em lei. Depois disso, os dados são excluídos ou anonimizados. Senhas e acessos fornecidos por clientes para a execução dos serviços não são mantidos após o fim do contrato.</p>
      <H2>6. Seus direitos</H2>
      <p>Você pode, a qualquer momento:</p>
      <Lista itens={["confirmar se tratamos seus dados e acessá-los;", "corrigir dados incompletos, inexatos ou desatualizados;", "pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD;", "pedir a portabilidade dos seus dados;", "saber com quem compartilhamos seus dados;", "revogar o consentimento, quando o tratamento depender dele;", "se opor a um tratamento que descumpra a LGPD."]} />
      <p>Envie seu pedido para <Mail />. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>
      <H2>7. Segurança</H2>
      <p>Adotamos medidas técnicas e administrativas razoáveis para proteger os dados, como conexão criptografada (HTTPS) e acesso restrito às informações.</p>
      <H2>8. Cookies</H2>
      <p>Saiba como usamos cookies e tecnologias semelhantes na nossa <LinkPolitica to="/cookies">Política de Cookies</LinkPolitica>.</p>
      <H2>9. Crianças e adolescentes</H2>
      <p>Nossos serviços são voltados a empresas e profissionais. Não coletamos intencionalmente dados de menores de 18 anos.</p>
      <H2>10. Alterações desta política</H2>
      <p>Podemos atualizar esta política. A data da última atualização fica sempre no topo desta página.</p>
      <p>Contato: <Mail /> · WhatsApp (61) 9 8137-1674</p>
      <Rodape />
    </PaginaSimples>
  ),
});
