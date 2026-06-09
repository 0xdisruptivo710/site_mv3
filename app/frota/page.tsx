import type { Metadata } from "next";
import Image from "next/image";
import { Truck, Car, MapPin, Clock, PackageCheck, Route } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nossa Frota",
  description:
    "Frota própria com 10 veículos (4 caminhões e 6 veículos leves) para distribuição ágil e segura. Logística dedicada, sem depender de terceiros.",
};

const beneficios = [
  {
    icon: Route,
    title: "Logística dedicada",
    text: "Sem depender de transportadoras: controlamos cada etapa da entrega.",
  },
  {
    icon: Clock,
    title: "Entrega no prazo",
    text: "Estrutura própria para cumprir prazos com previsibilidade.",
  },
  {
    icon: PackageCheck,
    title: "Da carga pesada à entrega ágil",
    text: "Caminhões para grandes volumes e veículos leves para o último quilômetro.",
  },
];

export default function FrotaPage() {
  return (
    <>
      <PageHero
        eyebrow="Capacidade operacional"
        title="Frota própria para entregar com previsibilidade."
        description="Contamos com uma frota moderna e bem equipada para atender clientes de diferentes setores, garantindo que cada pedido chegue ao destino com segurança e dentro do prazo."
        crumbs={[{ label: "Início", href: "/" }, { label: "Nossa Frota" }]}
      />

      {/* Imagem + números */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80"
                alt="Caminhão da frota própria da MV3"
                fill
                sizes="(min-width:1024px) 50vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-fluid-h2 font-bold tracking-tight text-navy">
              10 veículos a serviço da sua operação.
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              São 4 caminhões para transportar grandes volumes e 6 veículos
              ágeis para entregas rápidas. Essa estrutura nos permite atender com
              eficiência clientes de diferentes setores.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-5">
              <FleetStat
                value={site.fleet.total}
                label="veículos"
                icon={<Truck className="h-5 w-5" />}
              />
              <FleetStat
                value={site.fleet.trucks}
                label="caminhões"
                icon={<Truck className="h-5 w-5" />}
              />
              <FleetStat
                value={site.fleet.cars}
                label="veículos leves"
                icon={<Car className="h-5 w-5" />}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefícios */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {beneficios.map((b, i) => (
              <Reveal
                key={b.title}
                delay={i * 90}
                className="hover-lift rounded-3xl border border-slate-200 bg-white p-8"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                  <b.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-navy">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cobertura */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="flex flex-col items-start gap-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-10 md:flex-row md:items-center md:justify-between md:p-14">
            <div className="flex items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                <MapPin className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Cobertura no Rio de Janeiro e região
                </h2>
                <p className="mt-2 max-w-xl text-slate-600">
                  Base em {site.address.line2}. Atendemos com agilidade clientes
                  de diversos segmentos em toda a região.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Precisa de um pedido com entrega garantida?"
        message="Olá! Gostaria de fazer um pedido com a frota da MV3."
      />
    </>
  );
}

function FleetStat({
  value,
  label,
  icon,
}: {
  value: number;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-royal/10 text-royal">
        {icon}
      </span>
      <p className="text-3xl font-extrabold text-navy">
        <Counter to={value} />
      </p>
      <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
    </div>
  );
}
