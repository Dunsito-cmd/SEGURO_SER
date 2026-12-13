import { brand, plans, classes } from "@/lib/brand";
import { PhoneMock } from "@/components/landing/PhoneMock";

const features = [
  {
    title: "Ingreso con código QR",
    text: "Tu membresía vive en tu celular. Muestra el QR en la entrada y listo: sin tarjetas ni filas.",
    icon: "▦",
  },
  {
    title: "Paga tu mensualidad en la app",
    text: "Paga cuotas y renueva en segundos. Te avisamos antes de que tu plan venza.",
    icon: "◈",
  },
  {
    title: "Reserva tus clases",
    text: "Spinning, yoga, HIIT, boxeo y más. Mira los cupos en tiempo real y aparta tu lugar.",
    icon: "◷",
  },
  {
    title: "Rutinas a tu medida",
    text: "Elige tu objetivo y sigue rutinas paso a paso. Registra pesos, series y tu progreso.",
    icon: "↗",
  },
];

const steps = [
  { n: "01", title: "Elige tu plan", text: "Regístrate en minutos y paga en línea." },
  { n: "02", title: "Recibe tu QR", text: "Tu acceso queda activo al instante en la app." },
  { n: "03", title: "Entrena", text: "Reserva clases, sigue tu rutina y mide tu avance." },
];

const faqs = [
  {
    q: "¿Hay matrícula o cláusula de permanencia?",
    a: "No. Pagas mes a mes y cancelas cuando quieras desde la app.",
  },
  {
    q: "¿Cómo ingreso al gimnasio?",
    a: "Con el código QR de la app. El torniquete o recepción lo escanea y valida que tu plan esté activo.",
  },
  {
    q: "¿Qué pasa cuando se vence mi mensualidad?",
    a: "Te avisamos días antes. Si vence, tu QR se pausa hasta que renueves, sin perder tu historial ni tus rutinas.",
  },
  {
    q: "¿Puedo congelar mi plan?",
    a: "Sí, con el plan Anual puedes congelarlo hasta 30 días por viaje o lesión.",
  },
];

function money(n: number) {
  return `${brand.currencySymbol}${n}`;
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-line/60 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="grid h-8 place-items-center rounded-lg bg-accent px-2 text-xs font-black text-black">
              {brand.short}
            </span>
            {brand.name}
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted md:flex">
            <a href="#app" className="hover:text-foreground">La app</a>
            <a href="#clases" className="hover:text-foreground">Clases</a>
            <a href="#planes" className="hover:text-foreground">Planes</a>
            <a href="#faq" className="hover:text-foreground">Preguntas</a>
          </div>
          <a
            href="#planes"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
          >
            Inscríbete
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Abierto 5:00 – 23:00 · {brand.city}
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
              Tu gimnasio,
              <br />
              <span className="text-accent">en tu bolsillo.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">{brand.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#planes"
                className="rounded-full bg-accent px-6 py-3 font-semibold text-black transition hover:brightness-110"
              >
                Ver planes desde {money(plans[0].price)}/mes
              </a>
              <a
                href="#app"
                className="rounded-full border border-line px-6 py-3 font-semibold transition hover:bg-card"
              >
                Cómo funciona
              </a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[
                ["0", "matrícula"],
                ["+30", "clases/semana"],
                ["18h", "abierto al día"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-3xl font-black">{v}</dt>
                  <dd className="text-sm text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex justify-center md:justify-end">
            <PhoneMock />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="app" className="border-t border-line/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">La app</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight md:text-5xl">
            Todo lo de tu membresía, en un solo lugar.
          </h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-line bg-card p-6 transition hover:border-accent/50"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-xl text-accent">
                  {f.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="border-l-2 border-accent pl-5">
                <div className="font-mono text-sm text-accent">{s.n}</div>
                <div className="mt-1 text-xl font-bold">{s.title}</div>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASES */}
      <section id="clases" className="border-t border-line/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Clases grupales</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Encuentra tu clase.</h2>
            </div>
            <p className="max-w-sm text-muted">Reserva desde la app con hasta 48 horas de anticipación. Incluidas en el plan Plus y Anual.</p>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line">
            {classes.map((c, i) => (
              <div
                key={c.name}
                className={`grid grid-cols-2 items-center gap-2 px-6 py-5 sm:grid-cols-5 ${i % 2 ? "bg-card/50" : "bg-card"}`}
              >
                <div className="text-lg font-bold">{c.name}</div>
                <div className="text-right text-muted sm:text-left">{c.day}</div>
                <div className="font-mono">{c.time}</div>
                <div className="text-right text-muted sm:text-left">con {c.coach}</div>
                <div className="col-span-2 sm:col-span-1 sm:text-right">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {c.spots} cupos
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="border-t border-line/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Planes</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Sin matrícula. Sin permanencia.</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">Paga en línea con tarjeta y empieza hoy mismo.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  p.highlight ? "border-accent bg-accent text-black" : "border-line bg-card"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-8 rounded-full bg-black px-3 py-1 text-xs font-semibold text-accent">
                    Más elegido
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-black">{money(p.price)}</span>
                  <span className={p.highlight ? "text-black/60" : "text-muted"}>/{p.period}</span>
                </div>
                <ul className="mt-8 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className={p.highlight ? "text-black" : "text-accent"}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={`/registro?plan=${p.id}`}
                  className={`mt-8 rounded-full px-6 py-3 text-center font-semibold transition ${
                    p.highlight ? "bg-black text-accent hover:bg-black/85" : "bg-accent text-black hover:brightness-110"
                  }`}
                >
                  Elegir {p.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-line/60 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center text-4xl font-black tracking-tight">Preguntas frecuentes</h2>
          <div className="mt-12 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-card p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}
                  <span className="text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-accent px-8 py-16 text-center text-black md:py-20">
          <h2 className="text-4xl font-black tracking-tight md:text-6xl">Tu primer entrenamiento empieza hoy.</h2>
          <p className="mx-auto mt-4 max-w-md text-black/70">Inscríbete en 2 minutos y recibe tu QR de acceso al instante.</p>
          <a
            href="#planes"
            className="mt-8 inline-block rounded-full bg-black px-8 py-4 font-semibold text-accent transition hover:bg-black/85"
          >
            Inscribirme ahora
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-line/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted">
          <span>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</span>
          <a href={`mailto:${brand.email}`} className="hover:text-foreground">{brand.email}</a>
        </div>
      </footer>
    </main>
  );
}
