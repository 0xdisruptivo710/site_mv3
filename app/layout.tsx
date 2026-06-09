import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsappFab } from "@/components/WhatsappFab";
import { site } from "@/lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://grupomv3.com.br"),
  title: {
    default:
      "Grupo MV3 | Comércio, Distribuição e Manutenção para o setor da saúde",
    template: "%s | Grupo MV3",
  },
  description:
    "Há mais de 16 anos fornecendo limpeza e higiene profissional, distribuição com frota própria e manutenção técnica certificada (calibração RBC, ABNT NBR 16328/17665) para clínicas, hospitais e empresas.",
  keywords: [
    "limpeza profissional",
    "higiene hospitalar",
    "calibração RBC",
    "manutenção de autoclave",
    "engenharia clínica",
    "tratamento de piso",
    "Itaboraí",
    "Grupo MV3",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://grupomv3.com.br",
    siteName: "Grupo MV3",
    title: "Grupo MV3 | Comércio, Distribuição e Manutenção",
    description:
      "Limpeza e higiene profissional, distribuição com frota própria e manutenção técnica certificada para o setor da saúde.",
  },
  alternates: { canonical: "https://grupomv3.com.br" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white font-sans text-slate-800 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsappFab />
      </body>
    </html>
  );
}
