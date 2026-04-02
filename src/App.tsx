import React from 'react'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Car,
  Clock,
  MapPin,
  Paintbrush,
  Phone,
  Shield,
  Sparkles,
  Wrench,
} from 'lucide-react'

const business = {
  name: 'Chris Auto Body Shop',
  tagline: 'Desabolladura y pintura con acabado profesional',
  addressLine1: '1096 N Church St',
  addressLine2: 'Hazle Township, PA 18202',
  phoneDisplay: '(570) 555-0123',
  phoneE164: '+15705550123',
  googleMapsQuery: 'CHRIS AUTO BODY SHOP LTD 1096 N Church St Hazle Township PA 18202',
}

function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(' ')
}

function App() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    business.googleMapsQuery,
  )}`
  const telUrl = `tel:${business.phoneE164}`

  return (
    <div className="min-h-dvh bg-neutral-950 text-neutral-100">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-24rem] h-[52rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.35),rgba(239,68,68,0)_60%)]" />
        <div className="absolute bottom-[-22rem] right-[-18rem] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.28),rgba(59,130,246,0)_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.8))]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#inicio" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
              <Car className="h-5 w-5 text-red-400" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">{business.name}</div>
              <div className="text-xs text-neutral-400">Auto Body • Paint • Repair</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-neutral-300 md:flex">
            <a className="hover:text-white" href="#servicios">
              Servicios
            </a>
            <a className="hover:text-white" href="#proceso">
              Proceso
            </a>
            <a className="hover:text-white" href="#galeria">
              Galería
            </a>
            <a className="hover:text-white" href="#contacto">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-neutral-950 hover:bg-neutral-100"
            >
              <Phone className="h-4 w-4" />
              Llamar
            </a>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15 md:inline-flex"
            >
              <MapPin className="h-4 w-4" />
              Cómo llegar
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200 ring-1 ring-white/10">
                <BadgeCheck className="h-4 w-4 text-emerald-400" />
                Taller de confianza en Hazle Township, PA
              </div>

              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl">
                {business.tagline}
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-neutral-300">
                Reparación de carrocería, pintura automotriz y restauración estética. Trabajamos con
                precisión para que tu auto vuelva a verse como nuevo.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 hover:bg-red-400"
                >
                  <Sparkles className="h-4 w-4" />
                  Solicitar cotización
                </a>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15"
                >
                  <MapPin className="h-4 w-4" />
                  Ver en Google Maps
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-neutral-300 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-2 text-white">
                    <Clock className="h-4 w-4 text-blue-300" />
                    Turnos
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">Atención con cita</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-2 text-white">
                    <Shield className="h-4 w-4 text-emerald-300" />
                    Calidad
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">Materiales premium</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-2 text-white">
                    <Wrench className="h-4 w-4 text-amber-300" />
                    Reparación
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">Carrocería y pintura</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-red-500/20 via-white/5 to-blue-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10">
                <div className="aspect-[4/3] w-full">
                  <svg viewBox="0 0 800 600" className="h-full w-full">
                    <defs>
                      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ef4444" stopOpacity="0.55" />
                        <stop offset="0.55" stopColor="#0a0a0a" stopOpacity="0.9" />
                        <stop offset="1" stopColor="#3b82f6" stopOpacity="0.55" />
                      </linearGradient>
                      <radialGradient id="r" cx="50%" cy="45%" r="65%">
                        <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
                        <stop offset="1" stopColor="#000000" stopOpacity="0" />
                      </radialGradient>
                      <filter id="n" x="-20%" y="-20%" width="140%" height="140%">
                        <feTurbulence baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" type="fractalNoise" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.25 0" />
                      </filter>
                    </defs>
                    <rect width="800" height="600" fill="url(#g)" />
                    <rect width="800" height="600" fill="url(#r)" />
                    <rect width="800" height="600" filter="url(#n)" opacity="0.35" />
                    <g opacity="0.85">
                      <path
                        d="M160 370c16-52 48-92 106-110 42-14 138-20 222-12 92 9 142 32 170 68 18 22 28 56 32 98"
                        fill="none"
                        stroke="#ffffff"
                        strokeOpacity="0.5"
                        strokeWidth="4"
                      />
                      <path
                        d="M195 380c24-44 72-72 130-82 80-13 182-8 248 10 46 12 92 34 116 68"
                        fill="none"
                        stroke="#ef4444"
                        strokeOpacity="0.7"
                        strokeWidth="6"
                      />
                      <circle cx="250" cy="420" r="42" fill="#0a0a0a" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="4" />
                      <circle cx="250" cy="420" r="20" fill="#111827" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="4" />
                      <circle cx="575" cy="420" r="42" fill="#0a0a0a" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="4" />
                      <circle cx="575" cy="420" r="20" fill="#111827" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="4" />
                      <path d="M315 320h175" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="10" strokeLinecap="round" />
                    </g>
                    <text x="60" y="95" fill="#ffffff" fillOpacity="0.9" fontFamily="ui-sans-serif, system-ui" fontSize="34" fontWeight="700">
                      CHRIS AUTO BODY SHOP
                    </text>
                    <text x="60" y="135" fill="#ffffff" fillOpacity="0.7" fontFamily="ui-sans-serif, system-ui" fontSize="18" fontWeight="500">
                      Desabolladura • Pintura • Detailing
                    </text>
                  </svg>
                </div>

                <div className="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <MapPin className="h-4 w-4 text-neutral-200" />
                      Dirección
                    </div>
                    <div className="mt-1 text-sm text-neutral-300">
                      {business.addressLine1}
                      <br />
                      {business.addressLine2}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Phone className="h-4 w-4 text-neutral-200" />
                      Teléfono
                    </div>
                    <a
                      href={telUrl}
                      className="mt-1 inline-flex text-sm font-semibold text-white hover:underline"
                    >
                      {business.phoneDisplay}
                    </a>
                    <div className="mt-1 text-xs text-neutral-400">
                      Cambia el número en el código si es distinto.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="servicios" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-18">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Servicios
                </h2>
                <p className="mt-2 max-w-2xl text-neutral-300">
                  Desde golpes pequeños hasta reparaciones completas: dejamos la carrocería alineada
                  y el color parejo, con un brillo duradero.
                </p>
              </div>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15"
              >
                Agenda una visita
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                icon={<Wrench className="h-5 w-5 text-amber-300" />}
                title="Desabolladura"
                items={["Golpes y abolladuras", "Reparación de paneles", "Alineación de carrocería"]}
              />
              <ServiceCard
                icon={<Paintbrush className="h-5 w-5 text-red-300" />}
                title="Pintura automotriz"
                items={["Igualación de color", "Repintado por panel", "Acabados y barniz"]}
              />
              <ServiceCard
                icon={<Sparkles className="h-5 w-5 text-blue-300" />}
                title="Detailing / acabado"
                items={["Pulido", "Corrección de brillo", "Protección de superficie"]}
              />
              <ServiceCard
                icon={<Shield className="h-5 w-5 text-emerald-300" />}
                title="Reparación post-choque"
                items={["Evaluación de daños", "Reemplazo de piezas", "Rearmado estético"]}
              />
              <ServiceCard
                icon={<Car className="h-5 w-5 text-neutral-200" />}
                title="Preparación y acabado"
                items={["Lijado y preparación", "Enmascarado", "Control de calidad final"]}
              />
              <ServiceCard
                icon={<BadgeCheck className="h-5 w-5 text-purple-300" />}
                title="Inspección"
                items={["Revisión visual", "Recomendación de reparación", "Cotización orientativa"]}
              />
            </div>
          </div>
        </section>

        <section id="proceso" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-18">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Nuestro proceso
            </h2>
            <p className="mt-2 max-w-2xl text-neutral-300">
              Un flujo claro para resultados consistentes y tiempos realistas.
            </p>

            <div className="mt-8 grid gap-4 lg:grid-cols-4">
              <Step n="1" title="Evaluación" desc="Revisamos el daño y definimos el alcance." />
              <Step n="2" title="Preparación" desc="Desarmamos, lijamos y preparamos la superficie." />
              <Step n="3" title="Pintura" desc="Aplicación por capas con igualación de color." />
              <Step n="4" title="Entrega" desc="Pulido, control final y entrega con explicación." />
            </div>
          </div>
        </section>

        <section id="galeria" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-18">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Galería
                </h2>
                <p className="mt-2 max-w-2xl text-neutral-300">
                  Una muestra de estilo “antes y después”. Puedes reemplazar estas imágenes con
                  fotos reales del taller.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <GalleryCard key={i} index={i + 1} />
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-start md:py-18">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Contáctanos
              </h2>
              <p className="mt-2 text-neutral-300">
                Llama o envía un mensaje con fotos del daño para una cotización más rápida.
              </p>

              <div className="mt-6 grid gap-3">
                <InfoRow
                  icon={<MapPin className="h-4 w-4" />}
                  label="Dirección"
                  value={`${business.addressLine1}, ${business.addressLine2}`}
                  href={mapUrl}
                />
                <InfoRow
                  icon={<Phone className="h-4 w-4" />}
                  label="Teléfono"
                  value={business.phoneDisplay}
                  href={telUrl}
                />
                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label="Horario"
                  value="Lun–Vie: 9:00–17:00 (estimado)"
                />
              </div>

              <div className="mt-6 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <div className="text-sm font-semibold text-white">Consejos para la cotización</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
                  <li>Incluye fotos a plena luz y desde varios ángulos.</li>
                  <li>Indica el año, marca y modelo del vehículo.</li>
                  <li>Si el daño afecta la puerta o el cofre, menciona si abre/cierra bien.</li>
                </ul>
              </div>
            </div>

            <ContactCard mapUrl={mapUrl} />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold text-white">{business.name}</div>
              <div className="text-sm text-neutral-400">
                {business.addressLine1} • {business.addressLine2}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <a className="text-neutral-300 hover:text-white" href="#servicios">
                Servicios
              </a>
              <a className="text-neutral-300 hover:text-white" href="#galeria">
                Galería
              </a>
              <a className="text-neutral-300 hover:text-white" href="#contacto">
                Contacto
              </a>
            </div>
          </div>

          <div className="mt-6 text-xs text-neutral-500">
            © {new Date().getFullYear()} {business.name}. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode
  title: string
  items: string[]
}) {
  return (
    <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10">
          {icon}
        </div>
        <div className="text-base font-semibold text-white">{title}</div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-neutral-300">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <span className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-red-400/80" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-red-500/20 text-sm font-bold text-red-200 ring-1 ring-red-500/30">
          {n}
        </div>
        <div className="text-white">
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm text-neutral-300">{desc}</div>
        </div>
      </div>
    </div>
  )
}

function GalleryCard({ index }: { index: number }) {
  const labels = [
    'Pulido y brillo',
    'Reparación de defensa',
    'Panel lateral',
    'Puerta y guardafango',
    'Corrección de color',
    'Acabado final',
  ]
  const label = labels[(index - 1) % labels.length]

  return (
    <div className="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.35),rgba(0,0,0,0)_55%),radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.28),rgba(0,0,0,0)_60%)]" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.65))]" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="rounded-2xl bg-black/40 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15">
            Foto {index}
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="mt-1 text-sm text-neutral-400">
          Reemplaza con imagen real para mostrar tu trabajo.
        </div>
      </div>
    </div>
  )
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="mt-0.5 text-neutral-200">{icon}</div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{label}</div>
        <div className="mt-1 text-sm font-semibold text-white">{value}</div>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    )
  }
  return content
}

function ContactCard({ mapUrl }: { mapUrl: string }) {
  const [form, setForm] = React.useState({ name: '', phone: '', message: '' })
  const smsBody = `Hola, soy ${form.name || '...'} (%0A) Mi teléfono: ${form.phone || '...'} (%0A) ${form.message || 'Me gustaría una cotización.'}`
  const smsUrl = `sms:${business.phoneE164}?&body=${smsBody}`

  return (
    <div className="rounded-[2rem] bg-white/5 p-6 ring-1 ring-white/10">
      <div className="text-lg font-semibold text-white">Enviar mensaje</div>
      <p className="mt-1 text-sm text-neutral-300">
        Este formulario genera un mensaje (SMS) en tu teléfono. No guarda datos.
      </p>

      <div className="mt-5 grid gap-3">
        <Field
          label="Nombre"
          value={form.name}
          onChange={(v) => setForm((s) => ({ ...s, name: v }))}
          placeholder="Tu nombre"
        />
        <Field
          label="Teléfono"
          value={form.phone}
          onChange={(v) => setForm((s) => ({ ...s, phone: v }))}
          placeholder="(###) ###-####"
        />
        <Field
          label="Mensaje"
          value={form.message}
          onChange={(v) => setForm((s) => ({ ...s, message: v }))}
          placeholder="Describe el daño y si tienes fotos."
          textarea
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a
          href={smsUrl}
          className={classNames(
            'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold',
            'bg-white text-neutral-950 hover:bg-neutral-100',
          )}
        >
          <Phone className="h-4 w-4" />
          Enviar SMS
        </a>
        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15"
        >
          <MapPin className="h-4 w-4" />
          Abrir mapa
        </a>
      </div>

      <div className="mt-5 rounded-2xl bg-neutral-950/50 p-4 ring-1 ring-white/10">
        <div className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Nota</div>
        <div className="mt-1 text-sm text-neutral-300">
          Actualiza el teléfono en el archivo <span className="font-mono">src/App.tsx</span> para
          que coincida con el real del negocio.
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  textarea?: boolean
}) {
  return (
    <label className="grid gap-1">
      <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full resize-none rounded-2xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 placeholder:text-neutral-500 focus:ring-2 focus:ring-red-400/60"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 placeholder:text-neutral-500 focus:ring-2 focus:ring-red-400/60"
        />
      )}
    </label>
  )
}

export default App
