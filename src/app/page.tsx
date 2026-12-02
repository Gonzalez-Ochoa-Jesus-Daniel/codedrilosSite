import Image from "next/image";
import type { CSSProperties } from "react";
import logo from "@/assets/logo.png";
import bolsaTrabajo from "@/assets/bolsa-trabajo.jpg";
import { DotField } from "@/components/dot-field";

// Animation delay as an inline CSS variable.
const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

// Terminal output, typed line by line on load.
const terminalLines = [
  { prompt: "$", text: "codedrilos --que-hacemos", tone: "cmd" },
  { prompt: ">", text: "aplicaciones web a medida", tone: "out" },
  { prompt: ">", text: "sistemas internos para empresas", tone: "out" },
  { prompt: ">", text: "del prototipo a producción", tone: "out" },
] as const;

const servicios = [
  {
    n: "01",
    titulo: "Aplicaciones web a medida",
    texto:
      "Plataformas hechas para tu operación, no plantillas forzadas. Funcionan igual en computadora y en celular.",
    stack: ["React", "Next.js", "TypeScript"],
  },
  {
    n: "02",
    titulo: "Sistemas internos",
    texto:
      "Inventarios, seguimiento de procesos, paneles de control. Lo que hoy vive en hojas de cálculo, ordenado en un solo lugar.",
    stack: [".NET", "C#", "SQL"],
  },
  {
    n: "03",
    titulo: "Diseño de interfaces",
    texto:
      "Prototipos antes de programar, para que apruebes cómo se verá tu sistema antes de que cueste caro cambiarlo.",
    stack: ["Figma", "Prototipado"],
  },
  {
    n: "04",
    titulo: "Integración con lo que ya tienes",
    texto:
      "Conectamos con tus sistemas y bases de datos actuales. No tienes que tirar lo que ya funciona.",
    stack: ["APIs REST", "Bases de datos"],
  },
];

const proceso = [
  {
    paso: "01",
    titulo: "Entendemos el problema",
    texto: "Hablamos con quien usa el sistema a diario, no solo con dirección.",
  },
  {
    paso: "02",
    titulo: "Prototipamos",
    texto: "Apruebas las pantallas antes de que escribamos una línea de código.",
  },
  {
    paso: "03",
    titulo: "Construimos por partes",
    texto: "Entregas cada pocas semanas, para corregir el rumbo a tiempo.",
  },
  {
    paso: "04",
    titulo: "Lo dejamos funcionando",
    texto: "Publicado, documentado y con tu equipo capacitado.",
  },
];

// Duplicated in the track so the marquee loops seamlessly.
const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  ".NET",
  "C#",
  "SQL Server",
  "Node.js",
  "Figma",
  "Git",
];

const navLinks: [string, string][] = [
  ["Servicios", "#servicios"],
  ["Trabajo", "#trabajo"],
  ["Proceso", "#proceso"],
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo-circle block ${className}`}>
      <Image
        src={logo}
        alt="CodeDrilos"
        className="h-full w-full"
        // Skips next/image: the optimizer stalls on mobile DPR variants.
        unoptimized
      />
    </span>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* ---------- Barra ---------- */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-6 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <Logo className="size-10 ring-1 ring-line" />
            <span className="font-display text-lg font-bold tracking-tight">
              CodeDrilos
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-[13px] text-ink-soft transition-colors hover:text-violet"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            className="rounded-md border border-cyan/40 bg-cyan/10 px-5 py-2.5 font-mono text-[13px] font-medium text-cyan transition-colors hover:bg-cyan hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Hablemos
          </a>
        </div>
      </header>

      {/* ---------- Portada ---------- */}
      <section
        id="inicio"
        className="grain relative overflow-hidden border-b border-line px-6 py-24 sm:px-8 sm:py-28"
      >
        <div aria-hidden className="aurora" />
        <DotField className="absolute inset-0 h-full w-full" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p
              className="fade-up mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-[11px] tracking-wider text-ink-soft uppercase"
              style={at(0)}
            >
              <span className="size-1.5 rounded-full bg-violet" />
              Equipo de desarrollo · Puebla
            </p>

            <h1
              className="fade-up font-display text-[clamp(2.3rem,5.2vw,3.9rem)] leading-[1.06] font-extrabold tracking-tight text-balance"
              style={at(0.08)}
            >
              Construimos el software que tu negocio{" "}
              <span className="shiny">ya necesitaba</span>
              <span className="text-cyan">.</span>
            </h1>

            <p
              className="fade-up mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-soft"
              style={at(0.16)}
            >
              Somos CodeDrilos. Hacemos aplicaciones web y sistemas internos
              para empresas cansadas de resolver todo con hojas de cálculo.
            </p>

            <div className="fade-up mt-9 flex flex-wrap gap-3" style={at(0.24)}>
              <a
                href="#contacto"
                className="lit-border rounded-md bg-cyan px-7 py-3.5 font-semibold text-bg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                Cuéntanos tu proyecto
              </a>
              <a
                href="#trabajo"
                className="rounded-md border border-line bg-surface px-7 py-3.5 font-semibold transition-colors hover:border-cyan hover:text-cyan"
              >
                Ver lo que hemos hecho
              </a>
            </div>
          </div>

          {/* Terminal + logo */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden
              className="halo pointer-events-none absolute -top-16 left-1/2 size-64 -translate-x-1/2"
            />

            <div className="relative mb-8 flex justify-center">
              <Logo className="fade-up size-28 ring-2 ring-cyan/35 sm:size-32" />
            </div>

            <div
              className="fade-up overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgba(54,228,242,0.45)]"
              style={at(0.3)}
            >
              <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="font-mono text-[11px] text-ink-faint">
                  codedrilos ~ terminal
                </span>
              </div>

              <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
                {terminalLines.map((line, index) => (
                  <div key={line.text} className="flex gap-2.5">
                    <span
                      className={
                        line.tone === "cmd" ? "text-violet" : "text-cyan"
                      }
                      aria-hidden
                    >
                      {line.prompt}
                    </span>
                    <span
                      className={`typed ${
                        index === terminalLines.length - 1 ? "caret" : ""
                      } ${line.tone === "cmd" ? "text-ink" : "text-ink-soft"}`}
                      style={at(0.5 + index * 0.85)}
                    >
                      {line.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ---------- Stack ---------- */}
      <section
        aria-label="Tecnologías que usamos"
        className="border-b border-line py-10"
      >
        <div className="marquee-mask overflow-hidden">
          <ul className="marquee-track gap-10 pr-10">
            {[...stack, ...stack].map((tech, index) => (
              <li
                key={`${tech}-${index}`}
                aria-hidden={index >= stack.length}
                className="flex shrink-0 items-center gap-3 font-mono text-sm text-ink-faint"
              >
                <span className="size-1.5 rounded-full bg-violet/70" />
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Servicios ---------- */}
      <section id="servicios" className="border-b border-line px-6 py-24 sm:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-mono text-[12px] tracking-wider text-cyan">
            {"// servicios"}
          </p>
          <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight font-bold text-balance">
            Lo que podemos construir para ti
          </h2>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {servicios.map((item) => (
              <li
                key={item.n}
                className="glare group rounded-xl border border-line bg-surface p-7 transition-colors hover:border-cyan/50"
              >
                <span className="font-mono text-sm text-ink-faint transition-colors group-hover:text-violet">
                  {item.n}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">
                  {item.titulo}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{item.texto}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Trabajo ---------- */}
      <section id="trabajo" className="border-b border-line px-6 py-24 sm:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-mono text-[12px] tracking-wider text-cyan">
            {"// trabajo"}
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight font-bold">
            Un proyecto en producción
          </h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-45px_rgba(54,228,242,0.4)]">
              <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="truncate font-mono text-[11px] text-ink-faint">
                  uttecam-test.ant-code.org
                </span>
              </div>
              <Image
                src={bolsaTrabajo}
                alt="Pantalla principal de la Bolsa de Trabajo UTTECAM"
                placeholder="blur"
                className="block h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 font-mono text-[11px] text-cyan">
                <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
                En línea
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold">
                Bolsa de Trabajo UTTECAM
              </h3>
              <p className="mt-4 leading-relaxed text-ink-soft">
                Plataforma que conecta a estudiantes y egresados con empresas de
                la región. Tres tipos de usuario, validación de vacantes y
                seguimiento de cada postulación hasta la contratación.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {["React", "TypeScript", "Tailwind CSS", ".NET", "SQL"].map(
                  (tech) => (
                    <li
                      key={tech}
                      className="rounded border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                    >
                      {tech}
                    </li>
                  ),
                )}
              </ul>

              <a
                href="https://uttecam-test.ant-code.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 font-mono text-sm font-medium text-cyan transition-transform hover:translate-x-1"
              >
                Verlo funcionando
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Proceso ---------- */}
      <section id="proceso" className="border-b border-line px-6 py-24 sm:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-mono text-[12px] tracking-wider text-cyan">
            {"// cómo trabajamos"}
          </p>
          <h2 className="mt-4 max-w-[22ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight font-bold text-balance">
            Sin sorpresas al final del proyecto
          </h2>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proceso.map((item) => (
              <li
                key={item.paso}
                className="rounded-xl border border-line bg-surface p-6"
              >
                <span className="font-mono text-2xl font-bold text-violet">
                  {item.paso}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section id="contacto" className="grain relative overflow-hidden px-6 py-24 sm:px-8">
        <div aria-hidden className="aurora opacity-40" />

        <div className="relative mx-auto w-full max-w-3xl text-center">
          <Logo className="mx-auto size-16 ring-2 ring-cyan/30" />

          <h2 className="mx-auto mt-8 max-w-[18ch] font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-tight font-bold text-balance">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] leading-relaxed text-ink-soft">
            Cuéntanos qué necesitas resolver. Te respondemos con una propuesta
            clara: qué haríamos, en cuánto tiempo y cuánto costaría.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/522491163536"
              target="_blank"
              rel="noopener noreferrer"
              className="lit-border inline-flex items-center gap-2.5 rounded-md bg-cyan px-7 py-3.5 font-semibold text-bg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              Escríbenos por WhatsApp
              <span aria-hidden>→</span>
            </a>

            <a
              href="mailto:codedrilossite@gmail.com"
              className="inline-flex items-center gap-2.5 rounded-md border border-line bg-surface px-7 py-3.5 font-semibold transition-colors hover:border-cyan hover:text-cyan"
            >
              Mándanos un correo
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[13px] text-ink-soft">
            <li>
              <a
                href="mailto:codedrilossite@gmail.com"
                className="transition-colors hover:text-cyan"
              >
                codedrilossite@gmail.com
              </a>
            </li>
            <li aria-hidden className="text-ink-faint">
              ·
            </li>
            <li>
              <a
                href="https://wa.me/522491163536"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-cyan"
              >
                +52 249 116 3536
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-10 sm:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-[12px] text-ink-faint">
          <span>© 2026 CodeDrilos</span>
          <a
            href="mailto:codedrilossite@gmail.com"
            className="transition-colors hover:text-cyan"
          >
            codedrilossite@gmail.com
          </a>
          <span>Puebla, México</span>
        </div>
      </footer>
    </main>
  );
}
