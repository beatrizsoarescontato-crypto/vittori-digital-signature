import { Link } from "@tanstack/react-router";
import { EMAIL, INSTAGRAM, INSTAGRAM_URL, VITTORI_WHATS_LABEL, whatsappLink } from "@/lib/contato";
import { EmailIcon, InstagramIcon, WhatsAppIcon } from "./ContactIcons";

export function Footer() {
  return (
    <footer className="footer-fade relative z-10 pt-7 pb-24 md:pt-6 md:pb-20">
      <div className="mx-auto grid max-w-[1440px] items-start gap-6 px-6 md:grid-cols-12 md:gap-8 md:px-12">
        <div className="md:col-span-3">
          <p className="font-serif text-2xl font-light leading-none text-marfim">
            VITTORI<span className="text-dourado">.</span>
          </p>
          <p className="caption mt-1">Creative House</p>
          <p className="mt-2 font-serif text-lg italic text-marfim/80">
            Criamos presença. <span className="text-dourado">✦</span>
          </p>
        </div>

        <div className="space-y-1.5 text-sm font-normal text-marfim/70 md:col-span-6">
          <p className="label-mono mb-2 text-dourado">Contato</p>
          <p>Brasília, DF. Atendemos todo o Brasil e o exterior.</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-marfim/70 hover:text-dourado">
            <WhatsAppIcon aria-hidden="true" className="size-[15px] shrink-0" />
            <span>{VITTORI_WHATS_LABEL}</span>
          </a>
          {EMAIL && (
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-marfim/70 hover:text-dourado">
              <EmailIcon aria-hidden="true" className="size-[15px] shrink-0" />
              <span>{EMAIL}</span>
            </a>
          )}
          {INSTAGRAM && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-marfim/70 hover:text-dourado"
            >
              <InstagramIcon aria-hidden="true" className="size-[15px] shrink-0" />
              <span>{INSTAGRAM}</span>
            </a>
          )}
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-marfim/85 md:col-span-3">
          <p className="label-mono w-full text-dourado">Legal</p>
          <Link to="/privacidade" className="hover:text-dourado">Privacidade</Link>
          <Link to="/cookies" className="hover:text-dourado">Cookies</Link>
          <Link to="/termos" className="hover:text-dourado">Termos</Link>
          <p className="caption w-full">CNPJ 67.786.265/0001-38</p>
        </nav>
      </div>
    </footer>
  );
}
