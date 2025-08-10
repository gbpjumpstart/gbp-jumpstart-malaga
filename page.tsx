
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Clock3, Phone, Mail, CreditCard, MapPin, Languages } from "lucide-react";
import "./globals.css";

export default function Page() {
  const [lang, setLang] = useState<"en" | "es">("es");
  const t = translations[lang];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-neutral-950/70 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-white text-xl flex items-center gap-2">
            <img src="/logo.png" alt="GBP Jumpstart Málaga" className="h-7 w-7 rounded-md hidden sm:block" />
            <span><span className="text-lime-400">GBP</span> Jumpstart <span className="opacity-70">Málaga</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:text-lime-300 transition">{t.nav.how}</a>
            <a href="#what" className="hover:text-lime-300 transition">{t.nav.what}</a>
            <a href="#pricing" className="hover:text-lime-300 transition">{t.nav.pricing}</a>
            <a href="#faq" className="hover:text-lime-300 transition">FAQ</a>
            <a href="#contact" className="hover:text-lime-300 transition">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm hover:bg-white/5 transition"
            >
              <Languages className="w-4 h-4" /> {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <a
              href="#pricing"
              className="hidden md:inline-flex items-center gap-2 rounded-xl bg-lime-400 text-black px-4 py-2 text-sm font-semibold hover:bg-lime-300 transition"
            >
              <CreditCard className="w-4 h-4" /> {t.header.cta}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-lime-400/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1]">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/80 max-w-2xl">{t.hero.subtitle}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm">
                <Clock3 className="w-4 h-4 text-lime-400" /> 72h
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm">
                <ShieldCheck className="w-4 h-4 text-lime-400" /> {t.hero.guaranteeShort}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm">
                <MapPin className="w-4 h-4 text-lime-400" /> Málaga & Costa del Sol
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#pricing" className="inline-flex items-center gap-2 rounded-2xl bg-lime-400 text-black px-5 py-3 text-base font-semibold hover:bg-lime-300 transition">
                <CreditCard className="w-5 h-5" /> {t.hero.ctaPrimary}
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 text-base hover:bg-white/5 transition">
                <Phone className="w-5 h-5" /> {t.hero.ctaSecondary}
              </a>
            </div>
            <p className="mt-4 text-xs text-white/60">{t.hero.smallPrint}</p>
            <p className="mt-2 text-sm text-white/70">
              Tel: <a className="underline-offset-2 hover:underline" href="tel:+34677739597">+34 677 73 95 97</a> · Email: <a className="underline-offset-2 hover:underline" href="mailto:gbp.jumpstart.malaga@gmail.com">gbp.jumpstart.malaga@gmail.com</a>
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 shadow-2xl">
              <h3 className="text-xl font-semibold mb-4">{t.hero.cardTitle}</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.what.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime-400 mt-0.5" />
                    <span className="text-sm text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-white/50 mt-3">{t.hero.note}</p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.how.title}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {t.how.steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-lime-400 font-mono text-sm">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="mt-2 font-semibold">{s.title}</h3>
                <p className="mt-1 text-white/80 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section id="what" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.what.title}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.what.items.map((item, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                <p className="text-sm text-white/90">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.for.title}</h2>
          <p className="mt-3 text-white/80">{t.for.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.for.items.map((chip, i) => (
              <span key={i} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/90">{chip}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Guarantee */}
      <section id="pricing" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold">{t.pricing.title}</h3>
            <p className="mt-2 text-white/80">{t.pricing.subtitle}</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-bold">€399</span>
              <span className="text-white/70 mb-2">{t.pricing.per}</span>
            </div>
            <ul className="mt-6 space-y-2">
              <li className="flex items-center gap-2 text-white/90 text-sm"><CheckCircle2 className="w-4 h-4 text-lime-400" />{t.pricing.point1}</li>
              <li className="flex items-center gap-2 text-white/90 text-sm"><CheckCircle2 className="w-4 h-4 text-lime-400" />{t.pricing.point2}</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://your-payment-link" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-lime-400 text-black px-5 py-3 font-semibold hover:bg-lime-300 transition">
                <CreditCard className="w-5 h-5" /> {t.pricing.payNow}
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 hover:bg-white/5 transition">
                {t.pricing.altCta}
              </a>
            </div>
            <p className="mt-3 text-xs text-white/60">{t.pricing.note}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-lime-400" /> {t.guarantee.title}</h3>
            <p className="mt-3 text-white/90">{t.guarantee.copy}</p>
            <ul className="mt-6 text-sm space-y-2">
              {t.guarantee.list.map((li, i) => (
                <li key={i} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-lime-400 mt-1" /><span className="text-white/80">{li}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">FAQ</h2>
          <dl className="mt-8 grid md:grid-cols-2 gap-6">
            {t.faq.map((qa, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <dt className="font-medium">{qa.q}</dt>
                <dd className="mt-2 text-white/80 text-sm leading-relaxed">{qa.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.contact.title}</h2>
            <p className="mt-2 text-white/80">{t.contact.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/34677739597" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 hover:bg-white/5 transition"
              >
                <Phone className="w-5 h-5" /> WhatsApp
              </a>
              <a
                href="mailto:gbp.jumpstart.malaga@gmail.com"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 hover:bg-white/5 transition"
              >
                <Mail className="w-5 h-5" /> Email
              </a>
              <a
                href="tel:+34677739597"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 hover:bg-white/5 transition"
              >
                <Phone className="w-5 h-5" /> {t.contact.call}
              </a>
            </div>
            <p className="mt-3 text-xs text-white/60">{t.contact.footnote}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-medium">{t.contact.formTitle}</h3>
            <form className="mt-4 grid gap-3" onSubmit={(e) => e.preventDefault()}>
              <input className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3" placeholder={t.contact.form.name} required />
              <input className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3" placeholder="Email" type="email" required />
              <input className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3" placeholder={t.contact.form.phone} />
              <textarea className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 min-h-[120px]" placeholder={t.contact.form.msg} required />
              <button className="rounded-2xl bg-lime-400 text-black px-5 py-3 font-semibold hover:bg-lime-300 transition" type="submit">{t.contact.form.cta}</button>
              <p className="text-xs text-white/50">{t.contact.form.note}</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/70">
          <p>© {new Date().getFullYear()} GBP Jumpstart Málaga</p>
          <div className="flex items-center gap-4">
            <a href="#pricing" className="hover:text-white">{t.footer.buy}</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="hover:text-white">{t.nav.contact}</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-8">
          <p className="text-xs text-white/60">Tel: <a className="underline-offset-2 hover:underline" href="tel:+34677739597">+34 677 73 95 97</a> · Email: <a className="underline-offset-2 hover:underline" href="mailto:gbp.jumpstart.malaga@gmail.com">gbp.jumpstart.malaga@gmail.com</a></p>
        </div>
      </footer>
    </div>
  );
}

const translations = {
  en: {
    nav: { how: 'How it works', what: \"What's included\", pricing: 'Pricing', contact: 'Contact' },
    header: { cta: 'Buy now' },
    hero: {
      title: 'Google Profile Jumpstart — 72h, Done-for-you',
      subtitle: 'Fix the #1 place customers find you. Complete Google Business Profile makeover in 72 hours. Flat €399. If we don’t deliver the checklist below in 72h, you pay €0.',
      guaranteeShort: '€0 if not delivered',
      ctaPrimary: 'Pay €399',
      ctaSecondary: 'Talk on WhatsApp',
      smallPrint: 'Areas served: Málaga city + Costa del Sol • English & Spanish • Invoices with VAT available',
      cardTitle: \"What's included\",
      note: 'Delivery report includes before/after screenshots + Loom walkthrough.'
    },
    how: {
      title: 'How it works',
      steps: [
        { title: 'Book & Pay', desc: 'Secure checkout. You’ll get an onboarding email right away.' },
        { title: 'Share Access', desc: 'Add us as Manager to your Google Business Profile (no passwords).' },
        { title: 'We deliver in 72h', desc: 'You receive a before/after report, UTM setup, and a Loom walkthrough.' }
      ],
    },
    what: {
      title: \"What's included (Done-for-you)\",
      items: [
        'Correct primary + supporting categories',
        'Rewritten, keyword-aligned description with CTA',
        'Services & attributes added/updated',
        '10 Q&As customers actually ask (with answers)',
        '10 review replies (polite + reputation friendly)',
        '3 GBP posts (Offer / What’s New / Event)',
        '10 new photos (logo, exterior, interior, team, product)',
        'Basic keyword pass (how locals search)',
        'UTM tracking on website link + CTA audit',
        'Before/After screenshots report'
      ]
    },
    for: {
      title: \"Who's it for\",
      subtitle: 'Local and service businesses who want more calls, messages, and bookings from Google Maps.',
      items: ['Restaurants', 'Clinics', 'Real estate', 'Tours & rentals', 'Gyms', 'Auto services', 'Local shops']
    },
    pricing: {
      title: 'Simple pricing',
      subtitle: 'One-time payment, per location',
      per: 'per location (one-time)',
      point1: 'Multi-location: +€100 each extra location',
      point2: 'Optional upkeep €149/mo: weekly posts, review replies, tune-ups',
      payNow: 'Pay now — €399',
      altCta: 'Prefer to chat first?',
      note: '72h delivery window starts once Manager access is confirmed.'
    },
    guarantee: {
      title: 'Our 72h Guarantee',
      copy: 'If we don’t deliver everything in the checklist within 72 hours, you pay €0. Full refund if already paid.',
      list: [
        'Clear scope and deliverables',
        'Refund if not delivered on time',
        'Transparent before/after report'
      ]
    },
    faq: [
      { q: 'Does this replace SEO?', a: \"No. It’s a high-impact local profile makeover that complements your website SEO.\" },
      { q: 'Do you need my password?', a: 'No. We only need Manager access to your GBP.' },
      { q: 'Languages?', a: 'English & Spanish.' },
      { q: 'Areas served?', a: 'Málaga city + Costa del Sol.' },
      { q: 'Invoices?', a: 'Yes, with VAT details if needed.' },
      { q: 'Refunds?', a: 'If we can’t complete within 72h, full refund.' },
    ],
    contact: {
      title: 'Questions or ready to start?',
      subtitle: 'Message us on WhatsApp or email. We usually reply within the hour (business days).',
      formTitle: 'Or send a quick message',
      form: { name: 'Name', phone: 'Phone (optional)', msg: 'What business is this for?', cta: 'Send message', note: 'This demo form does not submit. Hook it to your form endpoint or Zapier.' },
      footnote: 'Tip: add us as Manager in GBP after paying to start the 72h window.',
      call: 'Call'
    },
    footer: { buy: 'Buy now' }
  },
  es: {
    nav: { how: 'Cómo funciona', what: 'Qué incluye', pricing: 'Precio', contact: 'Contacto' },
    header: { cta: 'Comprar' },
    hero: {
      title: 'Google Profile Jumpstart — 72h, Hecho por nosotros',
      subtitle: 'Arregla el lugar #1 donde te encuentran. Mejora completa de tu ficha de Google en 72 horas. Precio fijo €399. Si no entregamos todo el checklist en 72h, no pagas.',
      guaranteeShort: '€0 si no entregamos',
      ctaPrimary: 'Pagar €399',
      ctaSecondary: 'Hablar por WhatsApp',
      smallPrint: 'Zona: Málaga + Costa del Sol • Inglés y Español • Factura con IVA disponible',
      cardTitle: 'Qué incluye',
      note: 'El informe incluye capturas antes/después + vídeo Loom.'
    },
    how: {
      title: 'Cómo funciona',
      steps: [
        { title: 'Reserva y paga', desc: 'Pago seguro. Recibirás un email de onboarding al instante.' },
        { title: 'Comparte acceso', desc: 'Añádenos como Gestor en tu ficha de Google (sin contraseñas).' },
        { title: 'Entregamos en 72h', desc: 'Recibes informe antes/después, UTM configurado y vídeo Loom.' }
      ],
    },
    what: {
      title: 'Qué incluye (Hecho por nosotros)',
      items: [
        'Categoría principal + secundarias correctas',
        'Descripción reescrita y alineada con palabras clave + CTA',
        'Servicios y atributos añadidos/actualizados',
        '10 preguntas frecuentes con respuestas útiles',
        '10 respuestas a reseñas (educadas y positivas)',
        '3 publicaciones (Oferta / Novedad / Evento)',
        '10 fotos nuevas (logo, exterior, interior, equipo, producto)',
        'Revisión básica de cómo buscan los locales',
        'UTM en el enlace web + auditoría de CTA',
        'Informe con capturas antes/después'
      ]
    },
    for: {
      title: 'Para quién es',
      subtitle: 'Negocios locales y de servicios que quieren más llamadas, mensajes y reservas desde Google Maps.',
      items: ['Restaurantes', 'Clínicas', 'Inmobiliarias', 'Tours y alquileres', 'Gimnasios', 'Autoservicios', 'Tiendas locales']
    },
    pricing: {
      title: 'Precio simple',
      subtitle: 'Pago único, por ubicación',
      per: 'por ubicación (pago único)',
      point1: 'Multisede: +€100 por cada ubicación extra',
      point2: 'Mantenimiento opcional €149/mes: posts semanales, respuestas a reseñas y ajustes',
      payNow: 'Pagar ahora — €399',
      altCta: '¿Prefieres hablar antes?',
      note: 'Las 72h empiezan cuando confirmamos acceso de Gestor.'
    },
    guarantee: {
      title: 'Garantía 72h',
      copy: 'Si no entregamos todo el checklist en 72 horas, no pagas. Reembolso total si ya pagaste.',
      list: [
        'Ámbito y entregables claros',
        'Reembolso si no llegamos a tiempo',
        'Informe transparente antes/después'
      ]
    },
    faq: [
      { q: '¿Esto reemplaza el SEO?', a: 'No. Es una mejora de alto impacto de tu ficha que complementa el SEO web.' },
      { q: '¿Necesitan mi contraseña?', a: 'No. Solo acceso de Gestor a tu ficha.' },
      { q: '¿Idiomas?', a: 'Inglés y Español.' },
      { q: '¿Zonas?', a: 'Málaga ciudad + Costa del Sol.' },
      { q: '¿Facturas?', a: 'Sí, con datos de IVA si hace falta.' },
      { q: '¿Reembolsos?', a: 'Si no completamos en 72h, reembolso completo.' },
    ],
    contact: {
      title: '¿Dudas o listo para empezar?',
      subtitle: 'Escríbenos por WhatsApp o correo. Solemos responder en 1 hora (laborables).',
      formTitle: 'O envía un mensaje rápido',
      form: { name: 'Nombre', phone: 'Teléfono (opcional)', msg: '¿Para qué negocio es?', cta: 'Enviar', note: 'Este formulario demo no envía. Conéctalo a tu sistema o Zapier.' },
      footnote: 'Consejo: tras pagar, añádenos como Gestor para iniciar la ventana de 72h.',
      call: 'Llamar'
    },
    footer: { buy: 'Comprar' }
  }
} as const;
