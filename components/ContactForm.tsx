"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const assuntos = [
  "Cotação de produtos (Loja)",
  "Tratamento de piso (Girassol)",
  "Serviços técnicos / calibração",
  "Pedido com entrega (frota)",
  "Outro assunto",
];

export function ContactForm() {
  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    assunto: assuntos[0],
    mensagem: "",
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Olá! Meu nome é ${form.nome || "(não informado)"}` +
      (form.empresa ? ` (${form.empresa})` : "") +
      `.\nAssunto: ${form.assunto}.\n` +
      (form.mensagem ? `Mensagem: ${form.mensagem}` : "");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome" required>
          <input
            type="text"
            required
            value={form.nome}
            onChange={(e) => update("nome", e.target.value)}
            className={inputClass}
            placeholder="Seu nome"
          />
        </Field>
        <Field label="Empresa">
          <input
            type="text"
            value={form.empresa}
            onChange={(e) => update("empresa", e.target.value)}
            className={inputClass}
            placeholder="Nome da empresa"
          />
        </Field>
      </div>

      <Field label="Assunto">
        <select
          value={form.assunto}
          onChange={(e) => update("assunto", e.target.value)}
          className={inputClass}
        >
          {assuntos.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </Field>

      <Field label="Mensagem">
        <textarea
          rows={5}
          value={form.mensagem}
          onChange={(e) => update("mensagem", e.target.value)}
          className={`${inputClass} resize-none`}
          placeholder="Como podemos ajudar?"
        />
      </Field>

      <button
        type="submit"
        className="wa-pulse inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-wa px-7 py-4 font-semibold text-white shadow-xl shadow-wa/25 transition-all hover:-translate-y-0.5 hover:bg-wa-dark sm:w-auto"
      >
        <Send className="h-5 w-5" />
        Enviar pelo WhatsApp
      </button>
      <p className="text-xs text-slate-400">
        Ao enviar, abriremos o WhatsApp com sua mensagem já preenchida.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-royal focus:ring-2 focus:ring-royal/20";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-royal"> *</span>}
      </span>
      {children}
    </label>
  );
}
