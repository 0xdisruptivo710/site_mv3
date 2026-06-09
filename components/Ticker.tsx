import { Truck, BadgeCheck, ShieldCheck, Wrench, Sparkles } from "lucide-react";

const items = [
  { icon: Truck, label: "Frota própria · 10 veículos" },
  { icon: BadgeCheck, label: "Calibração rastreada RBC" },
  { icon: ShieldCheck, label: "Conformidade ABNT NBR 16328 / 17665" },
  { icon: Sparkles, label: "Limpeza e higiene profissional" },
  { icon: Wrench, label: "Manutenção preventiva e corretiva" },
];

export function Ticker() {
  return (
    <div className="ticker-wrap overflow-hidden border-y border-white/10 bg-navy py-4">
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <ul
            key={group}
            className="flex shrink-0 items-center gap-10 pr-10"
            aria-hidden={group === 1}
          >
            {items.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-white/70"
              >
                <Icon className="h-5 w-5 text-royal-300" />
                {label}
                <span className="ml-10 h-1.5 w-1.5 rounded-full bg-white/20" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
