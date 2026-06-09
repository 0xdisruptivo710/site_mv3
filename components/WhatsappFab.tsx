import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink("Olá! Vim pelo site e gostaria de mais informações.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-2xl shadow-wa/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2.25} />
    </a>
  );
}
