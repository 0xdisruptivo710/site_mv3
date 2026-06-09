import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  Car,
  Wrench,
  ThermometerSun,
  Zap,
  Crosshair,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Droplets,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { Ticker } from "@/components/Ticker";
import { WhatsappButton } from "@/components/WhatsappButton";
import { site } from "@/lib/site";

// Imagens placeholder (industriais/logística). Substituir por fotos reais da MV3.
const img = {
  fleet:
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1100&q=80",
  floor:
    "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=1100&q=80",
  partnership:
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1100&q=80",
};

export default function Home() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="bg-grid relative overflow-hidden pb-20 pt-32 lg:pt-40">
        <div
          className="pointer-events-none absolute right-[-6rem] top-24 h-[28rem] w-[28rem] rounded-full bg-royal/10 blur-3xl"
          aria-hidden
        />
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-navy/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy">
                <span className="h-2 w-2 animate-pulse rounded-full bg-royal" />
                +16 anos de excelência em saúde e indústria
              </span>
              <h1 className="text-fluid-h1 font-bold text-navy">
                Sua operação não pode{" "}
                <span className="bg-gradient-to-r from-royal to-royal-400 bg-clip-text text-transparent">
                  parar por falta de solução.
                </span>
              </h1>
              <p className="mt-7 max-w-2xl border-l-4 border-royal pl-4 text-lg font-medium leading-relaxed text-slate-600 md:text-xl">
                Comércio de limpeza e higiene profissional, distribuição com
                frota própria e manutenção técnica certificada. Um único
                parceiro para abastecer, entregar e manter sua estrutura
                funcionando.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <WhatsappButton
                  label="Solicitar cotação"
                  message="Olá! Gostaria de solicitar uma cotação com a MV3."
                  pulse
                />
                <a
                  href={site.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 px-7 py-4 font-semibold text-navy transition-all hover:border-royal/30 hover:bg-royal/5"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Visitar a Loja
                </a>
              </div>
            </Reveal>
          </div>

          {/* Imagem + cards flutuantes */}
          <Reveal delay={120} className="hidden lg:col-span-5 lg:block">
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl">
                <Image
                  src={img.fleet}
                  alt="Frota própria da MV3 para distribuição"
                  fill
                  priority
                  sizes="(min-width:1024px) 40vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                <div className="glass-panel absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl p-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                    <Truck className="h-6 w-6 text-royal" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Frota própria, entrega no prazo
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      10 veículos · cobertura RJ e região
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-panel absolute -right-6 -top-8 w-44 rounded-2xl p-5 shadow-xl">
                <p className="text-5xl font-extrabold text-navy">
                  <Counter to={site.yearsInBusiness} suffix="+" />
                </p>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  anos de mercado e credibilidade
                </p>
                <span className="mt-3 block h-1 w-8 rounded-full bg-royal" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Ticker />

      {/* ====================== 3 FRENTES ====================== */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-wider text-royal">
              O que fazemos
            </span>
            <h2 className="text-fluid-h2 mt-3 font-bold tracking-tight text-navy">
              Três frentes, um só parceiro de confiança.
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Do produto à entrega e à manutenção: integramos tudo o que sua
              estrutura precisa para operar com segurança.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            <FrenteCard
              delay={0}
              icon={<Sparkles className="h-6 w-6 text-royal" />}
              title="Comércio"
              text="Produtos de limpeza e higiene profissional homologados, com pronta entrega e portfólio completo para áreas críticas."
              href={site.storeUrl}
              external
              cta="Ver na Loja"
            />
            <FrenteCard
              delay={100}
              icon={<Truck className="h-6 w-6 text-royal" />}
              title="Distribuição"
              text="Distribuidor oficial com frota própria de 10 veículos. Logística dedicada, sem depender de terceiros."
              href="/frota"
              cta="Conhecer a frota"
            />
            <FrenteCard
              delay={200}
              icon={<Wrench className="h-6 w-6 text-royal" />}
              title="Manutenção Técnica"
              text="Calibração rastreada (RBC), manutenção e ensaios em equipamentos odonto-médico-hospitalares conforme normas ABNT."
              href="/servicos"
              cta="Ver serviços técnicos"
            />
          </div>
        </div>
      </section>

      {/* ============== DISTRIBUIDOR OFICIAL (Girassol / piso) ============== */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl shadow-premium">
              <Image
                src={img.floor}
                alt="Tratamento e cristalização de piso profissional"
                fill
                sizes="(min-width:1024px) 50vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-royal/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-royal">
              <ShieldCheck className="h-4 w-4" /> Distribuidor oficial {site.partnerBrand}
            </span>
            <h2 className="text-fluid-h2 mt-5 font-bold tracking-tight text-navy">
              O melhor para o tratamento do seu piso.
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              Como distribuidor oficial {site.partnerBrand}, levamos linhas
              completas para limpeza, conservação e cristalização de pisos — com
              o respaldo técnico de quem entende de superfície profissional.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Produtos para limpeza pesada e manutenção diária",
                "Soluções para cristalização e alto brilho",
                "Orientação técnica de aplicação",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-wa" />
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <WhatsappButton
                label="Fazer um pedido"
                message="Olá! Tenho interesse na linha de tratamento de piso (Girassol)."
              />
              <a
                href={site.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-navy transition-colors hover:text-royal"
              >
                Ver produtos <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== ENGENHARIA / MANUTENÇÃO TÉCNICA (dark) ============== */}
      <section className="relative overflow-hidden bg-navy py-24 text-white">
        <div className="bg-grid-dark absolute inset-0 opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 rounded-full bg-royal/20 blur-[110px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                <span className="h-2 w-2 rounded-full bg-wa shadow-[0_0_10px] shadow-wa" />
                Diferencial técnico
              </span>
              <h2 className="text-fluid-h2 mt-5 font-bold tracking-tight">
                Manutenção que mantém sua{" "}
                <span className="text-royal-300">conformidade em dia.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg text-slate-300">
                No ambiente odonto-médico-hospitalar, manutenção não é
                conveniência: é norma técnica. Garantimos calibração rastreável
                e laudos válidos para vistorias.
              </p>

              <div className="mt-8 space-y-4">
                <Norm
                  code="ABNT NBR 16328"
                  desc="Validação e controle de rotina na esterilização de produtos para saúde."
                  accent="royal"
                />
                <Norm
                  code="ABNT NBR 17665"
                  desc="Esterilização por calor úmido: requisitos de validação e controle."
                  accent="wa"
                />
              </div>

              <div className="mt-10">
                <Link
                  href="/servicos"
                  className="inline-flex items-center gap-2 border-b-2 border-royal pb-1 font-bold text-white transition-colors hover:text-royal-300"
                >
                  Ver todos os serviços técnicos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-4">
                <TechItem
                  icon={<ThermometerSun className="h-6 w-6 text-royal-300" />}
                  title="Qualificação térmica"
                  text="Autoclaves, estufas, lavadoras ultrassônicas e câmaras de conservação."
                />
                <TechItem
                  icon={<Zap className="h-6 w-6 text-wa" />}
                  title="Segurança elétrica"
                  text="Ensaios para prevenir falhas em equipamentos críticos."
                />
                <TechItem
                  icon={<Crosshair className="h-6 w-6 text-royal-300" />}
                  title="Calibração rastreada (RBC)"
                  text="Metrologia de precisão para leituras exatas e auditáveis."
                />
                <TechItem
                  icon={<Droplets className="h-6 w-6 text-royal-300" />}
                  title="Manutenção preventiva e corretiva"
                  text="Planos que reduzem paradas e prolongam a vida útil dos equipamentos."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============== FROTA / NÚMEROS ============== */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-wider text-royal">
              Capacidade operacional
            </span>
            <h2 className="text-fluid-h2 mt-3 font-bold tracking-tight text-navy">
              Estrutura própria para entregar com previsibilidade.
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Stat value={site.yearsInBusiness} suffix="+" label="anos de atuação" />
            <Stat
              value={site.fleet.total}
              label="veículos na frota"
              icon={<Truck className="h-5 w-5" />}
            />
            <Stat
              value={site.fleet.trucks}
              label="caminhões para grandes volumes"
              icon={<Truck className="h-5 w-5" />}
            />
            <Stat
              value={site.fleet.cars}
              label="veículos leves para entregas ágeis"
              icon={<Car className="h-5 w-5" />}
            />
          </div>
        </div>
      </section>

      {/* ============== SOBRE + PROVA SOCIAL ============== */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-premium">
                <Image
                  src={img.partnership}
                  alt="Equipe MV3 em reunião de parceria"
                  fill
                  sizes="(min-width:1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-7">
              <span className="text-sm font-bold uppercase tracking-wider text-royal">
                Sobre a MV3
              </span>
              <h2 className="text-fluid-h2 mt-3 font-bold tracking-tight text-navy">
                Mais de uma década estruturando a saúde.
              </h2>
              <p className="mt-5 text-lg text-slate-600">
                A MV3 nasceu da busca por um atendimento impecável no setor
                médico-hospitalar e expandiu para diversos segmentos, sempre com
                o mesmo padrão de qualidade, seriedade e ética que nos consagrou.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-8 border-t border-slate-200 pt-8">
                <div>
                  <p className="text-4xl font-extrabold text-royal">
                    <Counter to={100} suffix="%" />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    Rastreabilidade nos laudos emitidos
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-royal">
                    <Counter to={site.yearsInBusiness} suffix="+" />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    Anos de atuação no RJ e Brasil
                  </p>
                </div>
              </div>
              <Link
                href="/sobre"
                className="mt-8 inline-flex items-center gap-2 font-bold text-navy transition-colors hover:text-royal"
              >
                Conhecer nossa história <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal className="mt-20">
            <p className="mb-8 text-center text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
              Clientes e parceiros que confiam na MV3
            </p>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {["CLÍNICA", "HOSPITAL", "LABORATÓRIO", "ODONTO"].map((n) => (
                <div
                  key={n}
                  className="flex h-16 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg font-extrabold tracking-tight text-slate-300 transition-colors hover:text-navy"
                >
                  {n}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">
              Logos ilustrativos — substituir pelas marcas reais de clientes e
              parceiros.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ----------------------------- Subcomponentes ----------------------------- */

function FrenteCard({
  icon,
  title,
  text,
  href,
  cta,
  external = false,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  href: string;
  cta: string;
  external?: boolean;
  delay?: number;
}) {
  const inner = (
    <>
      <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-100 bg-white shadow-sm transition-colors group-hover:border-royal/30">
        {icon}
      </span>
      <h3 className="mt-6 text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-3 flex-1 font-medium text-slate-600">{text}</p>
      <span className="mt-6 flex items-center border-t border-slate-200/70 pt-5 text-sm font-bold text-royal">
        {cta}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </>
  );

  const className =
    "group hover-lift flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-slate-50 p-9";

  return (
    <Reveal delay={delay} className="h-full">
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={className}>
          {inner}
        </Link>
      )}
    </Reveal>
  );
}

function Norm({
  code,
  desc,
  accent,
}: {
  code: string;
  desc: string;
  accent: "royal" | "wa";
}) {
  const border = accent === "royal" ? "border-royal" : "border-wa";
  const badge =
    accent === "royal" ? "bg-royal/20 text-royal-300" : "bg-wa/20 text-wa";
  return (
    <div className={`border-l-2 ${border} py-1 pl-6`}>
      <div className="mb-1.5 flex items-center gap-3">
        <span className={`rounded px-2 py-0.5 text-xs font-bold ${badge}`}>
          NORMA
        </span>
        <h4 className="text-lg font-bold tracking-wide">{code}</h4>
      </div>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  );
}

function TechItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
      <span className="mt-0.5">{icon}</span>
      <div>
        <h4 className="text-lg font-bold text-white">{title}</h4>
        <p className="text-sm text-slate-400">{text}</p>
      </div>
    </div>
  );
}

function Stat({
  value,
  label,
  suffix,
  icon,
}: {
  value: number;
  label: string;
  suffix?: string;
  icon?: React.ReactNode;
}) {
  return (
    <Reveal className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
      {icon && (
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal">
          {icon}
        </span>
      )}
      <p className="text-5xl font-extrabold text-navy">
        <Counter to={value} suffix={suffix} />
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-500">{label}</p>
    </Reveal>
  );
}
