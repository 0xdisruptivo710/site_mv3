import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

type Variant = "solid" | "soft" | "light";

type Props = {
  label?: string;
  message?: string;
  variant?: Variant;
  pulse?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  solid:
    "bg-wa hover:bg-wa-dark text-white shadow-xl shadow-wa/25 hover:-translate-y-0.5",
  soft: "bg-wa/10 text-wa-dark hover:bg-wa/20",
  light: "bg-white text-navy hover:bg-slate-100",
};

export function WhatsappButton({
  label = "Falar no WhatsApp",
  message,
  variant = "solid",
  pulse = false,
  className = "",
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 font-semibold transition-all ${variants[variant]} ${
        pulse ? "wa-pulse" : ""
      } ${className}`}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.25} />
      {label}
    </a>
  );
}
