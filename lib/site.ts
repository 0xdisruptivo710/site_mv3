// Dados reais do Grupo MV3 (extraídos do site atual grupomv3.com.br).
// Centralizados aqui para facilitar manutenção e troca de placeholders.

export const site = {
  name: "Grupo MV3",
  legalName: "MV3 Comércio, Distribuição e Manutenção",
  tagline: "Comércio, Distribuição e Manutenção",
  yearsInBusiness: 16,
  foundedDisplay: "+16 anos",
  copyrightYear: 2026,

  // Contato
  whatsappNumber: "5521984854577", // E.164 sem símbolos, p/ wa.me
  whatsappDisplay: "(21) 98485-4577",
  phones: [
    "(21) 98485-4577",
    "(21) 3796-9632",
    "(21) 3796-9634",
    "(21) 3796-9635",
    "(21) 3796-9639",
  ],
  email: "comercio@grupomv3.com.br",
  address: {
    line1: "Rua Raimundo de Farias, S/N – LT 6 QD 36",
    line2: "Ampliação, Itaboraí – RJ",
    cep: "CEP 24808-320",
  },
  hours: [
    { days: "Segunda a Quinta", time: "07h00 às 17h00" },
    { days: "Sexta-feira", time: "07h00 às 16h00" },
  ],

  // Trabalhe Conosco
  careers: {
    email: "curriculogrupomv3@gmail.com",
    phoneDisplay: "(21) 98109-0159",
  },

  // Links externos
  storeUrl: "https://grupomv3.com.br/loja/",

  // Operação
  fleet: { total: 10, trucks: 4, cars: 6 },
  norms: ["ABNT NBR 16328", "ABNT NBR 17665"],
  partnerBrand: "Girassol",
} as const;

/** Monta um link de WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços Técnicos", href: "/servicos" },
  { label: "Nossa Frota", href: "/frota" },
  { label: "Trabalhe Conosco", href: "/trabalhe-conosco" },
  { label: "Contato", href: "/contato" },
] as const;
