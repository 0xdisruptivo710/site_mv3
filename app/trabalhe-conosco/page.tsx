import type { Metadata } from "next";
import { Mail, Phone, HeartHandshake, TrendingUp, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trabalhe Conosco",
  description:
    "Faça parte do Grupo MV3. Envie seu currículo e cresça com uma empresa que valoriza qualidade, integridade e desenvolvimento das pessoas.",
};

const motivos = [
  {
    icon: TrendingUp,
    title: "Crescimento real",
    text: "Uma empresa em expansão por diversos segmentos, com espaço para você evoluir.",
  },
  {
    icon: HeartHandshake,
    title: "Cultura de respeito",
    text: "Seriedade, comprometimento e ética inabalável no dia a dia.",
  },
  {
    icon: Users,
    title: "Time que se apoia",
    text: "Parcerias sólidas e duradouras também dentro de casa.",
  },
];

export default function TrabalheConoscoPage() {
  return (
    <>
      <PageHero
        eyebrow="Carreiras"
        title="Construa sua carreira com a gente."
        description="Buscamos pessoas que compartilham nosso compromisso com qualidade e excelência. Venha crescer com o Grupo MV3."
        crumbs={[{ label: "Início", href: "/" }, { label: "Trabalhe Conosco" }]}
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {motivos.map((m, i) => (
              <Reveal
                key={m.title}
                delay={i * 90}
                className="hover-lift rounded-3xl border border-slate-200 bg-slate-50 p-8"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                  <m.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-navy">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="overflow-hidden rounded-[2rem] border border-slate-200 bg-navy px-8 py-16 text-center text-white md:px-16">
            <h2 className="text-fluid-h2 mx-auto max-w-2xl font-bold tracking-tight">
              Envie seu currículo
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Mande seu currículo para o nosso e-mail de recrutamento ou fale com
              o RH. Vamos adorar conhecer você.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${site.careers.email}?subject=Currículo - Trabalhe Conosco`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 font-semibold text-navy transition-colors hover:bg-slate-100"
              >
                <Mail className="h-5 w-5 text-royal" />
                {site.careers.email}
              </a>
              <a
                href={`tel:+55${site.careers.phoneDisplay.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-5 w-5 text-royal-300" />
                {site.careers.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
