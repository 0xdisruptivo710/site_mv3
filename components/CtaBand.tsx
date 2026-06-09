import { Reveal } from "@/components/Reveal";
import { WhatsappButton } from "@/components/WhatsappButton";

type Props = {
  title?: string;
  text?: string;
  message?: string;
};

export function CtaBand({
  title = "Vamos conversar sobre a sua necessidade?",
  text = "Nossa equipe responde rápido pelo WhatsApp e monta a melhor solução para a sua operação.",
  message = "Olá! Vim pelo site e gostaria de falar com a equipe da MV3.",
}: Props) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <Reveal className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 px-8 py-14 text-center md:px-16">
          <h2 className="text-fluid-h2 mx-auto max-w-2xl font-bold tracking-tight text-navy">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">{text}</p>
          <div className="mt-9 flex justify-center">
            <WhatsappButton label="Falar no WhatsApp" message={message} pulse />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
