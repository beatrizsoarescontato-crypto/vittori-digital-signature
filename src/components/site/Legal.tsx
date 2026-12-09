import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { EMAIL } from "@/lib/contato";

export const Mail = () => (
  <a href={`mailto:${EMAIL}`} className="text-dourado underline decoration-dourado/35 underline-offset-4 hover:text-marfim">{EMAIL}</a>
);
export const LinkPolitica = ({ to, children }: { to: "/cookies" | "/privacidade"; children: ReactNode }) => (
  <Link to={to} className="text-dourado underline decoration-dourado/35 underline-offset-4 hover:text-marfim">{children}</Link>
);
export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="!mt-12 font-serif text-2xl font-medium text-marfim md:text-3xl">{children}</h2>
);
export const Lista = ({ itens }: { itens: ReactNode[] }) => (
  <ul className="list-disc space-y-2 pl-6 marker:text-dourado">{itens.map((i, k) => <li key={k}>{i}</li>)}</ul>
);
export const Atualizacao = () => <p className="t-meta">Última atualização: 9 de dezembro de 2026</p>;
export const Rodape = () => <p>VITTORI AGÊNCIA DE PUBLICIDADE LTDA · CNPJ 67.786.265/0001-38 · Brasília, DF.</p>;
