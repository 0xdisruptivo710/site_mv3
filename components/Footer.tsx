import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer
      id="contato-rapido"
      className="relative border-t-[6px] border-royal bg-navy text-white"
    >
      <div className="bg-grid-dark">
        <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-8">
          {/* CTA + Contatos */}
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Pronto para elevar o padrão da sua operação?
                </h2>
                <p className="mt-5 max-w-md text-lg text-slate-300">
                  Abastecimento de insumos, distribuição com frota própria ou
                  manutenção técnica certificada — fale com nossa equipe.
                </p>
              </div>

              <a
                href={whatsappLink(
                  "Olá! Gostaria de falar com um consultor da MV3.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 flex w-full items-center justify-between rounded-2xl bg-wa p-5 font-bold text-white shadow-xl shadow-wa/20 transition-transform hover:scale-[1.02] md:w-max"
              >
                <span className="flex items-center gap-4">
                  <MessageCircle className="h-9 w-9" />
                  <span className="text-left">
                    <span className="block text-sm font-normal opacity-90">
                      Atendimento ágil
                    </span>
                    <span className="block text-lg">Falar com consultor</span>
                  </span>
                </span>
                <ArrowRight className="ml-8 h-5 w-5 transition-transform group-hover:translate-x-1.5" />
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md md:p-10 lg:col-span-7">
              <div className="grid gap-9 sm:grid-cols-2">
                <ContactBlock icon={<Phone className="h-5 w-5" />} title="Telefones">
                  {site.phones.map((p) => (
                    <p key={p} className="font-medium">
                      {p}
                    </p>
                  ))}
                </ContactBlock>

                <ContactBlock icon={<Mail className="h-5 w-5" />} title="E-mail comercial">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium transition-colors hover:text-royal-300"
                  >
                    {site.email}
                  </a>
                </ContactBlock>

                <ContactBlock
                  icon={<MapPin className="h-5 w-5" />}
                  title="Endereço"
                  className="sm:col-span-2 border-t border-white/10 pt-7"
                >
                  <p className="font-medium leading-snug">
                    {site.address.line1}
                    <br />
                    {site.address.line2} — {site.address.cep}
                  </p>
                </ContactBlock>

                <ContactBlock
                  icon={<Clock className="h-5 w-5" />}
                  title="Horário de atendimento"
                  className="sm:col-span-2 border-t border-white/10 pt-7"
                >
                  {site.hours.map((h) => (
                    <p key={h.days} className="font-medium">
                      {h.days}:{" "}
                      <span className="text-slate-300">{h.time}</span>
                    </p>
                  ))}
                </ContactBlock>
              </div>
            </div>
          </div>

          {/* Navegação + loja */}
          <div className="mt-16 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Logo variant="plain" height={40} />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
                Há mais de 16 anos entregando limpeza profissional, distribuição
                com frota própria e manutenção técnica certificada para o setor
                da saúde e diversos segmentos.
              </p>
            </div>

            <nav className="flex flex-col gap-2.5">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                Navegação
              </p>
              {nav
                .filter((n) => n.href !== "/")
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
            </nav>

            <div className="flex flex-col gap-3">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                Loja online
              </p>
              <a
                href={site.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-max items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <ShoppingBag className="h-4 w-4" />
                Acessar a Loja
              </a>
              <p className="mt-2 text-xs text-slate-500">
                Trabalhe conosco:{" "}
                <a
                  href={`mailto:${site.careers.email}`}
                  className="text-slate-300 hover:text-white"
                >
                  {site.careers.email}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-slate-500 md:flex-row">
            <p>
              © {site.copyrightYear} {site.legalName}. Todos os direitos
              reservados.
            </p>
            <p className="text-xs">
              É proibida a reprodução total ou parcial.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactBlock({
  icon,
  title,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-royal-300">
        {icon}
      </div>
      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      <div className="space-y-0.5 text-[15px]">{children}</div>
    </div>
  );
}
