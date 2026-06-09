import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, Briefcase } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com o Grupo MV3. WhatsApp, telefones, e-mail e endereço em Itaboraí - RJ. Estamos prontos para atender sua dúvida, pedido ou orçamento.",
};

const mapsQuery = encodeURIComponent(
  "Rua Raimundo de Farias, Itaboraí - RJ, 24808-320",
);

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Fale conosco"
        title="Estamos prontos para atender você."
        description="Tem uma dúvida, sugestão ou precisa de um orçamento? Sua opinião é fundamental para o nosso aperfeiçoamento."
        crumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
      />

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 lg:grid-cols-12 lg:px-8">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
              <h2 className="text-2xl font-bold text-navy">Envie sua mensagem</h2>
              <p className="mt-2 mb-7 text-slate-500">
                Preencha os campos e fale direto com nossa equipe pelo WhatsApp.
              </p>
              <ContactForm />
            </div>
          </Reveal>

          {/* Infos */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="space-y-4">
              <a
                href={whatsappLink("Olá! Vim pelo site da MV3.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-wa p-6 text-white shadow-xl shadow-wa/20 transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-9 w-9" />
                <div>
                  <p className="text-sm opacity-90">Atendimento rápido</p>
                  <p className="text-lg font-bold">{site.whatsappDisplay}</p>
                </div>
              </a>

              <InfoCard icon={<Phone className="h-5 w-5" />} title="Telefones">
                {site.phones.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </InfoCard>

              <InfoCard icon={<Mail className="h-5 w-5" />} title="E-mail">
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-royal"
                >
                  {site.email}
                </a>
              </InfoCard>

              <InfoCard icon={<MapPin className="h-5 w-5" />} title="Endereço">
                <p>
                  {site.address.line1}
                  <br />
                  {site.address.line2} — {site.address.cep}
                </p>
              </InfoCard>

              <InfoCard icon={<Clock className="h-5 w-5" />} title="Horário">
                {site.hours.map((h) => (
                  <p key={h.days}>
                    {h.days}: {h.time}
                  </p>
                ))}
              </InfoCard>

              <InfoCard
                icon={<Briefcase className="h-5 w-5" />}
                title="Trabalhe conosco"
              >
                <a
                  href={`mailto:${site.careers.email}`}
                  className="hover:text-royal"
                >
                  {site.careers.email}
                </a>
                <p>{site.careers.phoneDisplay}</p>
              </InfoCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mapa */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="overflow-hidden rounded-3xl border border-slate-200 shadow-premium">
            <iframe
              title="Localização do Grupo MV3 em Itaboraí - RJ"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal/10 text-royal">
          {icon}
        </span>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          {title}
        </h3>
      </div>
      <div className="space-y-0.5 font-medium text-slate-700">{children}</div>
    </div>
  );
}
