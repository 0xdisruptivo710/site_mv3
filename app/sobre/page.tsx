import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Gem, Heart, Leaf, ShieldCheck, Award } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre a MV3",
  description:
    "Há mais de 16 anos, a MV3 entrega limpeza profissional, distribuição e manutenção técnica certificada para o setor da saúde e diversos segmentos.",
};

const valores = [
  { icon: Heart, label: "Satisfação do cliente" },
  { icon: Leaf, label: "Responsabilidade social" },
  { icon: ShieldCheck, label: "Integridade" },
  { icon: Award, label: "Qualidade" },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a MV3"
        title="Excelência que nasceu na saúde e cresceu com você."
        description="Mais de 16 anos construindo parcerias sólidas com seriedade, comprometimento e ética inabalável."
        crumbs={[{ label: "Início", href: "/" }, { label: "Sobre" }]}
      />

      {/* História */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Estrutura industrial e operacional da MV3"
                fill
                sizes="(min-width:1024px) 50vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-fluid-h2 font-bold tracking-tight text-navy">
              Nossa história
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                A MV3 nasceu da paixão por um atendimento impecável e da busca
                incessante por soluções inovadoras na área da saúde. Foi criada
                para oferecer limpeza e higiene de alta qualidade, especialmente
                para o setor médico-hospitalar.
              </p>
              <p>
                Com mais de 16 anos de atuação, expandimos para diversos
                segmentos — distribuição com frota própria e manutenção técnica
                certificada — mantendo sempre o mesmo padrão de qualidade e
                excelência que nos consagrou.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <HistStat value={site.yearsInBusiness} suffix="+" label="anos" />
              <HistStat value={site.fleet.total} label="veículos" />
              <HistStat value={3} label="frentes de negócio" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Missão / Visão */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 md:grid-cols-2 lg:px-8">
          <PillarCard
            icon={<Target className="h-7 w-7 text-royal" />}
            title="Missão"
            text="Oferecer soluções completas e personalizadas, com seriedade, comprometimento e ética inabalável."
          />
          <PillarCard
            icon={<Eye className="h-7 w-7 text-royal" />}
            title="Visão"
            text="Alcançar o reconhecimento em todos os segmentos em que atuamos, construindo parcerias sólidas e duradouras com clientes, colaboradores e fornecedores."
          />
        </div>
      </section>

      {/* Valores */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-royal">
              No que acreditamos
            </span>
            <h2 className="text-fluid-h2 mt-3 font-bold tracking-tight text-navy">
              Nossos valores
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v, i) => (
              <Reveal
                key={v.label}
                delay={i * 80}
                className="hover-lift flex flex-col items-center rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                  <v.icon className="h-7 w-7" />
                </span>
                <p className="mt-5 text-lg font-bold text-navy">{v.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Quer a MV3 como parceira da sua operação?"
        message="Olá! Conheci a MV3 pelo site e gostaria de conversar sobre uma parceria."
      />
    </>
  );
}

function HistStat({
  value,
  label,
  suffix,
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  return (
    <div>
      <p className="text-3xl font-extrabold text-royal">
        <Counter to={value} suffix={suffix} />
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-500">{label}</p>
    </div>
  );
}

function PillarCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="hover-lift rounded-3xl border border-slate-200 bg-white p-10">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-royal/10">
        {icon}
      </span>
      <h3 className="mt-6 text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-3 text-lg leading-relaxed text-slate-600">{text}</p>
    </Reveal>
  );
}
