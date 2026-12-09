import { describe, expect, it } from "vitest";
import { CONTRATACAO_IA, demonstracaoLink, MODALIDADES_IA, REGRAS_IA, type ProdutoSlug } from "./inteligencia";

describe("regras comerciais da Inteligência de 01/11", () => {
  for (const slug of Object.keys(CONTRATACAO_IA) as ProdutoSlug[]) {
    it(`${slug}: implantação e implantação com recorrência`, () => {
      expect(MODALIDADES_IA).toEqual(["implantacao", "implantacao-recorrencia"]);
      expect(CONTRATACAO_IA[slug]).toHaveProperty("implantacao");
    });
    it(`${slug}: demonstração vai ao WhatsApp de Henrique com a mensagem aprovada`, () => {
      const link = new URL(demonstracaoLink(slug));
      const assunto = slug === "atendente" ? "a Atendente de IA no WhatsApp" : slug === "sistemas" ? "os Sistemas e Painéis de gestão" : "o Estúdio de Posts Modelados";
      expect(link.hostname).toBe("wa.me");
      expect(link.pathname).toBe("/5517997220909");
      expect(link.searchParams.get("text")).toBe(`Oi, Henrique! Tudo bem? Vim pelo site da Vittori Creative House e gostaria de falar sobre ${assunto} e agendar uma demonstração.`);
    });
  }
  it("Estúdio é contratado como sistema, não por peça", () => expect(REGRAS_IA.postsCobranca).toBe("sistema"));
  it("atualização dos indicadores depende da plataforma integrada", () => expect(REGRAS_IA.indicadoresAtualizacao).toBe("plataforma-integrada"));
  it("personalização depende de escopo e viabilidade", () => expect(REGRAS_IA.personalizacao).toBe("escopo-e-viabilidade"));
  it("suporte e melhorias são contratados, não ilimitados", () => {
    expect(REGRAS_IA.suporte).toBe("contratado");
    expect(REGRAS_IA.melhorias).toBe("contratadas");
  });
});