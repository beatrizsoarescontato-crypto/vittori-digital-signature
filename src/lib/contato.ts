/** Canais públicos da Vittori. Nenhum dado sensível. */
export const VITTORI_WHATS = "5561981371674";
export const VITTORI_WHATS_LABEL = "(61) 9 8137-1674";
export const HENRIQUE_WHATS = "5517997220909";
export const HENRIQUE_WHATS_LABEL = "(17) 99722-0909";

/** Canais oficiais exibidos no rodapé e na chamada final. */
export const EMAIL = "contato@vittoricreativehouse.com.br";
export const INSTAGRAM = "@vittoricreativehouse";
export const INSTAGRAM_URL = "https://www.instagram.com/vittoricreativehouse/";

export const MSG_VITTORI = "Olá! Vim pelo site da Vittori e quero conversar sobre a minha marca.";

export type ProdutoIA = "Atendente de IA" | "Sistemas e Painéis" | "Estúdio de Posts";

const wa = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const whatsappLink = (texto: string = MSG_VITTORI) => wa(VITTORI_WHATS, texto);

export const henriqueLink = (produto?: ProdutoIA, texto?: string) =>
  wa(
    HENRIQUE_WHATS,
    texto ??
      (produto
        ? `Olá, Henrique! Vim pelo site da Vittori e quero entender a ${produto}.`
        : "Oi, Henrique! Tudo bem? Vim pelo site da Vittori Creative House e gostaria de conhecer as soluções da Vittori Inteligência."),
  );

/** Flags de prova: só ligar quando houver material real. */
export const SHOW_PROOF = false;
export const SHOW_BACKSTAGE_VIDEO = false;
export const SHOW_INTEL_VIDEOS = false;
