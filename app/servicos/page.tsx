import type { Metadata } from "next";
import {
  Crosshair,
  Wrench,
  ThermometerSun,
  Zap,
  ClipboardCheck,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { WhatsappButton } from "@/components/WhatsappButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serviços Técnicos",
  description:
    "Calibração rastreada (RBC), manutenção preventiva e corretiva, segurança elétrica e ensaios de qualificação térmica em equipamentos odonto-médico-hospitalares conforme ABNT NBR 16328 e 17665.",
};

const servicos = [
  {
    icon: Crosshair,
    title: "Calibração rastreada (RBC)",
    text: "Calibração de equipamentos odonto-médico-hospitalares com rastreabilidade à Rede Brasileira de Calibração, garantindo leituras exatas e auditáveis.",
  },
  {
    icon: Wrench,
    title: "Manutenção preventiva e corretiva",
    text: "Planos de manutenção que reduzem paradas inesperadas, prolongam a vida útil dos equipamentos e mantêm sua operação em conformidade.",
  },
  {
    icon: Zap,
    title: "Teste de segurança elétrica",
    text: "Ensaios de segurança elétrica para prevenir falhas e proteger pacientes, equipes e equipamentos críticos.",
  },
  {
    icon: ThermometerSun,
    title: "Ensaios de qualificação térmica",
    text: "Qualificação térmica em estufas, lavadoras ultrassônicas, câmaras de conservação e autoclaves, conforme ABNT NBR 16328 e 17665.",
  },
];

const equipamentos = [
  { name: "Autoclaves", detail: "Classe A, B e N" },
  { name: "Estufas", detail: "Secagem e esterilização" },
  { name: "Lavadoras ultrassônicas", detail: "Centro de Material e Esterilização" },
  { name: "Câmaras de conservação", detail: "Controle de temperatura" },
];

export default function ServicosPage() {
  return (
    <>
      <PageHero
        eyebrow="Diferencial técnico"
        title="Manutenção e calibração que mantêm sua conformidade em dia."
        description="Soluções completas para a qualificação e manutenção de equipamentos odonto-médico-hospitalares, com a precisão e segurança que o setor de saúde exige."
        crumbs={[{ label: "Início", href: "/" }, { label: "Serviços Técnicos" }]}
      />

      {/* Serviços */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {servicos.map((s, i) => (
              <Reveal
                key={s.title}
                delay={(i % 2) * 100}
                className="hover-lift flex gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-8"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                  <s.icon className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Normas + Equipamentos (dark) */}
      <section className="relative overflow-hidden bg-navy py-24 text-white">
        <div className="bg-grid-dark absolute inset-0 opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute right-1/4 top-0 h-96 w-96 rounded-full bg-royal/20 blur-[110px]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <h2 className="text-fluid-h2 font-bold tracking-tight">
              Conformidade que <span className="text-royal-300">salva vidas.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-slate-300">
              Todos os procedimentos seguem normas técnicas rigorosas e geram
              laudos certificados, válidos para vistorias da ANVISA e órgãos
              reguladores.
            </p>
            <div className="mt-8 space-y-4">
              <NormCard
                code="ABNT NBR 16328"
                desc="Validação e controle de rotina na esterilização de produtos para saúde."
              />
              <NormCard
                code="ABNT NBR 17665"
                desc="Esterilização por calor úmido: requisitos de desenvolvimento, validação e controle de rotina."
              />
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <WhatsappButton
                label="Agendar avaliação"
                variant="light"
                message="Olá! Gostaria de agendar uma avaliação técnica / preventiva com a MV3."
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:p-10">
              <h3 className="mb-7 border-b border-white/10 pb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Escopo principal de manutenção
              </h3>
              <ul className="space-y-6">
                {equipamentos.map((e) => (
                  <li
                    key={e.name}
                    className="flex items-center justify-between gap-4 border-b border-white/5 pb-5 last:border-0 last:pb-0"
                  >
                    <span className="text-xl font-bold">{e.name}</span>
                    <span className="text-sm text-slate-400">{e.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-navy/60 p-5">
                <FileCheck2 className="h-6 w-6 shrink-0 text-royal-300" />
                <p className="text-sm leading-relaxed text-slate-300">
                  Laudos e selos de conformidade assinados por responsáveis
                  técnicos competentes.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-wider text-royal">
              Como funciona
            </span>
            <h2 className="text-fluid-h2 mt-3 font-bold tracking-tight text-navy">
              Um processo claro, do contato ao laudo.
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            <Step
              n="01"
              icon={<ClipboardCheck className="h-6 w-6 text-royal" />}
              title="Diagnóstico"
              text="Levantamos seus equipamentos e necessidades de calibração e manutenção."
            />
            <Step
              n="02"
              icon={<Wrench className="h-6 w-6 text-royal" />}
              title="Execução"
              text="Realizamos os serviços com instrumentos rastreáveis e técnicos qualificados."
            />
            <Step
              n="03"
              icon={<ShieldCheck className="h-6 w-6 text-royal" />}
              title="Laudo e conformidade"
              text="Entregamos laudos certificados e plano de manutenção contínua."
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Precisa calibrar ou manter seus equipamentos?"
        text="Fale com nossa equipe técnica e receba uma proposta sob medida."
        message={`Olá! Gostaria de solicitar serviços técnicos da MV3 (calibração ${site.norms.join(
          " / ",
        )}, manutenção).`}
      />
    </>
  );
}

function NormCard({ code, desc }: { code: string; desc: string }) {
  return (
    <div className="border-l-2 border-royal py-1 pl-6">
      <div className="mb-1.5 flex items-center gap-3">
        <span className="rounded bg-royal/20 px-2 py-0.5 text-xs font-bold text-royal-300">
          NORMA
        </span>
        <h4 className="text-lg font-bold tracking-wide">{code}</h4>
      </div>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  );
}

function Step({
  n,
  icon,
  title,
  text,
}: {
  n: string;
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="hover-lift rounded-3xl border border-slate-200 bg-slate-50 p-8">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-white shadow-sm">
          {icon}
        </span>
        <span className="text-4xl font-extrabold text-slate-200">{n}</span>
      </div>
      <h3 className="mt-6 text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-slate-600">{text}</p>
    </Reveal>
  );
}
