import './index.css'

const el = document.getElementById('root')
if (!el) throw new Error('Root element not found')

el.innerHTML = `
  <div class="min-h-dvh bg-neutral-950 text-neutral-100">
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div class="absolute left-1/2 top-[-24rem] h-[52rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.35),rgba(239,68,68,0)_60%)]"></div>
      <div class="absolute bottom-[-22rem] right-[-18rem] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.28),rgba(59,130,246,0)_60%)]"></div>
      <div class="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.8))]"></div>
    </div>

    <header class="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#inicio" class="flex items-center gap-2">
          <div class="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
            <svg class="h-5 w-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 16H9m10 0h1a2 2 0 0 0 2-2v-3.2a2 2 0 0 0-.6-1.4l-3.1-3.1A2 2 0 0 0 16.9 5H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>
              <circle cx="7" cy="16" r="2"/>
              <circle cx="17" cy="16" r="2"/>
            </svg>
          </div>
          <div class="leading-tight">
            <div class="text-sm font-semibold tracking-tight">Chris Auto Body Shop</div>
            <div class="text-xs text-neutral-400">Auto Body • Paint • Repair</div>
          </div>
        </a>

        <nav class="hidden items-center gap-6 text-sm text-neutral-300 md:flex">
          <a class="hover:text-white" href="#servicios">Servicios</a>
          <a class="hover:text-white" href="#proceso">Proceso</a>
          <a class="hover:text-white" href="#galeria">Galería</a>
          <a class="hover:text-white" href="#contacto">Contacto</a>
        </nav>

        <div class="flex items-center gap-2">
          <a id="cta-call-top" href="tel:+15705550123" class="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-neutral-950 hover:bg-neutral-100">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 11.6 19.86 19.86 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L6.1 7.4a16 16 0 0 0 7.5 7.5l1.07-1.07a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57A2 2 0 0 1 22 16.92z"/>
            </svg>
            Llamar
          </a>
          <a id="cta-maps-top" target="_blank" rel="noreferrer" class="hidden items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15 md:inline-flex">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Cómo llegar
          </a>
        </div>
      </div>
    </header>

    <main>
      <section id="inicio" class="relative">
        <div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <div class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200 ring-1 ring-white/10">
              <span class="inline-grid h-4 w-4 place-items-center rounded-full bg-emerald-400/15 ring-1 ring-emerald-400/25">
                <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              Taller de confianza en Hazle Township, PA
            </div>

            <h1 class="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Desabolladura y pintura con acabado profesional
            </h1>
            <p class="mt-4 max-w-xl text-pretty text-neutral-300">
              Reparación de carrocería, pintura automotriz y restauración estética. Trabajamos con precisión para que tu auto vuelva a verse como nuevo.
            </p>

            <div class="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 hover:bg-red-400">
                <span class="inline-block h-2.5 w-2.5 rounded-full bg-white/80"></span>
                Solicitar cotización
              </a>
              <a id="cta-maps-hero" target="_blank" rel="noreferrer" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Ver en Google Maps
              </a>
            </div>

            <div class="mt-8 grid grid-cols-2 gap-3 text-sm text-neutral-300 sm:grid-cols-3">
              <div class="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <div class="flex items-center gap-2 text-white">
                  <span class="h-2 w-2 rounded-full bg-blue-300"></span>
                  Turnos
                </div>
                <div class="mt-1 text-xs text-neutral-400">Atención con cita</div>
              </div>
              <div class="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <div class="flex items-center gap-2 text-white">
                  <span class="h-2 w-2 rounded-full bg-emerald-300"></span>
                  Calidad
                </div>
                <div class="mt-1 text-xs text-neutral-400">Materiales premium</div>
              </div>
              <div class="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <div class="flex items-center gap-2 text-white">
                  <span class="h-2 w-2 rounded-full bg-amber-300"></span>
                  Reparación
                </div>
                <div class="mt-1 text-xs text-neutral-400">Carrocería y pintura</div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-red-500/20 via-white/5 to-blue-500/20 blur-2xl"></div>
            <div class="relative overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10">
              <div
                class="aspect-[4/3] w-full bg-neutral-950 bg-cover bg-center bg-no-repeat"
                style="background-image: url('/chris-auto-body-hero.png')"
                role="img"
                aria-label="Chris Auto Body Shop — Desabolladura y pintura"
              ></div>

              <div class="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2">
                <div class="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div class="flex items-center gap-2 text-sm font-semibold text-white">
                    <svg class="h-4 w-4 text-neutral-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    Dirección
                  </div>
                  <div class="mt-1 text-sm text-neutral-300">
                    1096 N Church St<br />Hazle Township, PA 18202
                  </div>
                </div>
                <div class="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div class="flex items-center gap-2 text-sm font-semibold text-white">
                    <svg class="h-4 w-4 text-neutral-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 11.6 19.86 19.86 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L6.1 7.4a16 16 0 0 0 7.5 7.5l1.07-1.07a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    Teléfono
                  </div>
                  <a href="tel:+15705550123" class="mt-1 inline-flex text-sm font-semibold text-white hover:underline">(570) 555-0123</a>
                  <div class="mt-1 text-xs text-neutral-400">Cambia el número si es distinto.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" class="border-t border-white/10">
        <div class="mx-auto max-w-6xl px-4 py-14 md:py-18">
          <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 class="text-2xl font-semibold tracking-tight text-white md:text-3xl">Servicios</h2>
              <p class="mt-2 max-w-2xl text-neutral-300">Desde golpes pequeños hasta reparaciones completas: dejamos la carrocería alineada y el color parejo, con un brillo duradero.</p>
            </div>
            <a href="#contacto" class="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15">Agenda una visita</a>
          </div>

          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${serviceCard('Desabolladura', ['Golpes y abolladuras', 'Reparación de paneles', 'Alineación de carrocería'], 'amber')}
            ${serviceCard('Pintura automotriz', ['Igualación de color', 'Repintado por panel', 'Acabados y barniz'], 'red')}
            ${serviceCard('Detailing / acabado', ['Pulido', 'Corrección de brillo', 'Protección de superficie'], 'blue')}
            ${serviceCard('Reparación post-choque', ['Evaluación de daños', 'Reemplazo de piezas', 'Rearmado estético'], 'emerald')}
            ${serviceCard('Preparación y acabado', ['Lijado y preparación', 'Enmascarado', 'Control de calidad final'], 'neutral')}
            ${serviceCard('Inspección', ['Revisión visual', 'Recomendación de reparación', 'Cotización orientativa'], 'purple')}
          </div>
        </div>
      </section>

      <section id="proceso" class="border-t border-white/10">
        <div class="mx-auto max-w-6xl px-4 py-14 md:py-18">
          <h2 class="text-2xl font-semibold tracking-tight text-white md:text-3xl">Nuestro proceso</h2>
          <p class="mt-2 max-w-2xl text-neutral-300">Un flujo claro para resultados consistentes y tiempos realistas.</p>

          <div class="mt-8 grid gap-4 lg:grid-cols-4">
            ${stepCard('1', 'Evaluación', 'Revisamos el daño y definimos el alcance.')}
            ${stepCard('2', 'Preparación', 'Desarmamos, lijamos y preparamos la superficie.')}
            ${stepCard('3', 'Pintura', 'Aplicación por capas con igualación de color.')}
            ${stepCard('4', 'Entrega', 'Pulido, control final y entrega con explicación.')}
          </div>
        </div>
      </section>

      <section id="galeria" class="border-t border-white/10">
        <div class="mx-auto max-w-6xl px-4 py-14 md:py-18">
          <h2 class="text-2xl font-semibold tracking-tight text-white md:text-3xl">Galería</h2>
          <p class="mt-2 max-w-2xl text-neutral-300">Fotos reales del taller: fachada, recepción, vehículos en proceso y trabajos de pintura.</p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${galleryPhoto(
              '/gallery/fachada-taller.png',
              'Fachada de Chris Auto Body Shop con puertas rojas y logo en los vidrios',
              'Nuestra fachada',
              'Entrada del taller: puertas rojas, ventanales con el logo y señalización visible.',
            )}
            ${galleryPhoto(
              '/gallery/recepcion.png',
              'Área de recepción de Chris Auto Body Shop con mostrador y logo en la pared',
              'Recepción',
              'Te atendemos en mostrador con el ambiente profesional del taller.',
            )}
            ${galleryPhoto(
              '/gallery/vehiculo-evaluacion.png',
              'Sedán azul Subaru en el taller para evaluación de carrocería',
              'Vehículo en evaluación',
              'Ejemplo de unidad ingresada para revisión de carrocería y alineación.',
            )}
            ${galleryPhoto(
              '/gallery/taller-exterior.png',
              'Vehículos estacionados en el lote del taller, SUV Acura y sedán BMW',
              'Trabajo en el taller',
              'Flota en el área de trabajo: entorno típico de carrocería y servicio.',
            )}
            ${galleryPhoto(
              '/gallery/rines-pintados.png',
              'Cuatro rines automotrices con acabado negro brillante en el taller',
              'Rines refinados',
              'Acabado en negro brillante: ejemplo de pintura y detalle en llantas.',
            )}
          </div>
        </div>
      </section>

      <section id="contacto" class="border-t border-white/10">
        <div class="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-start md:py-18">
          <div>
            <h2 class="text-2xl font-semibold tracking-tight text-white md:text-3xl">Contáctanos</h2>
            <p class="mt-2 text-neutral-300">Llama o envía un mensaje con fotos del daño para una cotización más rápida.</p>

            <div class="mt-6 grid gap-3">
              ${infoRow('Dirección', '1096 N Church St, Hazle Township, PA 18202', 'map')}
              ${infoRow('Teléfono', '(570) 555-0123', 'tel')}
              ${infoRow('Horario', 'Lun–Vie: 9:00–17:00 (estimado)')}
            </div>

            <div class="mt-6 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <div class="text-sm font-semibold text-white">Consejos para la cotización</div>
              <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-300">
                <li>Incluye fotos a plena luz y desde varios ángulos.</li>
                <li>Indica el año, marca y modelo del vehículo.</li>
                <li>Si el daño afecta la puerta o el cofre, menciona si abre/cierra bien.</li>
              </ul>
            </div>
          </div>

          <div class="rounded-[2rem] bg-white/5 p-6 ring-1 ring-white/10">
            <div class="text-lg font-semibold text-white">Enviar mensaje</div>
            <p class="mt-1 text-sm text-neutral-300">Este formulario genera un mensaje (SMS) en tu teléfono. No guarda datos.</p>

            <div class="mt-5 grid gap-3">
              ${field('Nombre','name','Tu nombre')}
              ${field('Teléfono','phone','(###) ###-####')}
              ${field('Mensaje','message','Describe el daño y si tienes fotos.',true)}
            </div>

            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              <a id="cta-sms" class="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold bg-white text-neutral-950 hover:bg-neutral-100">
                <span class="h-2 w-2 rounded-full bg-neutral-950/70"></span>
                Enviar SMS
              </a>
              <a id="cta-maps-contact" target="_blank" rel="noreferrer" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Abrir mapa
              </a>
            </div>

            <div class="mt-5 rounded-2xl bg-neutral-950/50 p-4 ring-1 ring-white/10">
              <div class="text-xs font-semibold uppercase tracking-wide text-neutral-400">Nota</div>
              <div class="mt-1 text-sm text-neutral-300">Puedes cambiar el teléfono y la dirección en este archivo para que coincidan con los reales del negocio.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="mapa" class="border-t border-white/10">
        <div class="mx-auto max-w-6xl px-4 py-14 md:py-18">
          <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 class="text-2xl font-semibold tracking-tight text-white md:text-3xl">Ubicación (Google Maps)</h2>
              <p class="mt-2 max-w-2xl text-neutral-300">
                Mapa en tiempo real (embebido). Si no carga, usa el botón para abrirlo directamente.
              </p>
            </div>
            <a id="cta-maps-bottom" target="_blank" rel="noreferrer" class="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15">Abrir en Google Maps</a>
          </div>

          <div class="mt-6 overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10">
            <div class="aspect-[16/9] w-full">
              <iframe
                id="gmaps-embed"
                title="Chris Auto Body Shop - Google Maps"
                class="h-full w-full"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            </div>
            <div class="border-t border-white/10 p-4 text-sm text-neutral-300">
              <div class="font-semibold text-white">Dirección:</div>
              <div>1096 N Church St, Hazle Township, PA 18202</div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-white/10">
      <div class="mx-auto max-w-6xl px-4 py-10">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div class="text-sm font-semibold text-white">Chris Auto Body Shop</div>
            <div class="text-sm text-neutral-400">1096 N Church St • Hazle Township, PA 18202</div>
          </div>
          <div class="flex flex-wrap items-center gap-3 text-sm">
            <a class="text-neutral-300 hover:text-white" href="#servicios">Servicios</a>
            <a class="text-neutral-300 hover:text-white" href="#galeria">Galería</a>
            <a class="text-neutral-300 hover:text-white" href="#contacto">Contacto</a>
          </div>
        </div>
        <div class="mt-6 text-xs text-neutral-500">© <span id="year"></span> Chris Auto Body Shop. Todos los derechos reservados.</div>
      </div>
    </footer>
  </div>
`

function serviceCard(title: string, items: string[], tone: string) {
  const toneDot =
    tone === 'amber'
      ? 'bg-amber-300'
      : tone === 'red'
        ? 'bg-red-300'
        : tone === 'blue'
          ? 'bg-blue-300'
          : tone === 'emerald'
            ? 'bg-emerald-300'
            : tone === 'purple'
              ? 'bg-purple-300'
              : 'bg-neutral-200'

  return `
    <div class="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
      <div class="flex items-center gap-3">
        <div class="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10">
          <span class="h-2.5 w-2.5 rounded-full ${toneDot}"></span>
        </div>
        <div class="text-base font-semibold text-white">${escapeHtml(title)}</div>
      </div>
      <ul class="mt-4 space-y-2 text-sm text-neutral-300">
        ${items
          .map(
            (it) =>
              `<li class="flex gap-2"><span class="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-red-400/80"></span><span>${escapeHtml(it)}</span></li>`,
          )
          .join('')}
      </ul>
    </div>
  `
}

function stepCard(n: string, title: string, desc: string) {
  return `
    <div class="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
      <div class="flex items-center gap-3">
        <div class="grid h-9 w-9 place-items-center rounded-2xl bg-red-500/20 text-sm font-bold text-red-200 ring-1 ring-red-500/30">${escapeHtml(n)}</div>
        <div class="text-white">
          <div class="text-sm font-semibold">${escapeHtml(title)}</div>
          <div class="mt-1 text-sm text-neutral-300">${escapeHtml(desc)}</div>
        </div>
      </div>
    </div>
  `
}

function galleryPhoto(src: string, alt: string, title: string, caption: string) {
  return `
    <div class="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
      <div class="relative aspect-[4/3] overflow-hidden">
        <img
          src="${escapeHtml(src)}"
          alt="${escapeHtml(alt)}"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
          width="800"
          height="600"
        />
      </div>
      <div class="p-4">
        <div class="text-sm font-semibold text-white">${escapeHtml(title)}</div>
        <div class="mt-1 text-sm text-neutral-400">${escapeHtml(caption)}</div>
      </div>
    </div>
  `
}

function infoRow(label: string, value: string, kind?: 'map' | 'tel') {
  const icon =
    kind === 'map'
      ? `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
      : kind === 'tel'
        ? `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 11.6 19.86 19.86 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L6.1 7.4a16 16 0 0 0 7.5 7.5l1.07-1.07a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57A2 2 0 0 1 22 16.92z"/></svg>`
        : `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="M12 3v18"/></svg>`

  const inner = `
    <div class="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div class="mt-0.5 text-neutral-200">${icon}</div>
      <div>
        <div class="text-xs font-semibold uppercase tracking-wide text-neutral-400">${escapeHtml(label)}</div>
        <div class="mt-1 text-sm font-semibold text-white">${escapeHtml(value)}</div>
      </div>
    </div>
  `

  if (kind === 'map') return `<a id="info-map" target="_blank" rel="noreferrer">${inner}</a>`
  if (kind === 'tel') return `<a href="tel:+15705550123">${inner}</a>`
  return inner
}

function field(label: string, id: string, placeholder: string, textarea = false) {
  const control = textarea
    ? `<textarea id="${id}" rows="4" class="w-full resize-none rounded-2xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 placeholder:text-neutral-500 focus:ring-2 focus:ring-red-400/60" placeholder="${escapeHtml(placeholder)}"></textarea>`
    : `<input id="${id}" class="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white outline-none ring-1 ring-white/10 placeholder:text-neutral-500 focus:ring-2 focus:ring-red-400/60" placeholder="${escapeHtml(placeholder)}" />`

  return `
    <label class="grid gap-1">
      <span class="text-xs font-semibold uppercase tracking-wide text-neutral-400">${escapeHtml(label)}</span>
      ${control}
    </label>
  `
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (c) => {
    switch (c) {
      case '&':
        return '&amp;'
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '"':
        return '&quot;'
      default:
        return c
    }
  })
}

const mapsQuery = 'CHRIS AUTO BODY SHOP LTD 1096 N Church St Hazle Township PA 18202'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`

;(document.getElementById('year') as HTMLElement).textContent = String(new Date().getFullYear())

const mapsButtons = ['cta-maps-top', 'cta-maps-hero', 'cta-maps-contact', 'info-map']
for (const id of mapsButtons) {
  const a = document.getElementById(id) as HTMLAnchorElement | null
  if (a) a.href = mapUrl
}

const bottomMaps = document.getElementById('cta-maps-bottom') as HTMLAnchorElement | null
if (bottomMaps) bottomMaps.href = mapUrl

// Google Maps embed (sin API key). Nota: es un embed, no un "tracking" en vivo.
// Para un mapa totalmente interactivo con control completo se necesita Google Maps JS API.
const embed = document.getElementById('gmaps-embed') as HTMLIFrameElement | null
if (embed) {
  const placeQuery = 'CHRIS AUTO BODY SHOP LTD, 1096 N Church St, Hazle Township, PA 18202'
  embed.src = `https://www.google.com/maps?q=${encodeURIComponent(placeQuery)}&output=embed`
}

const smsCta = document.getElementById('cta-sms') as HTMLAnchorElement | null
const nameEl = document.getElementById('name') as HTMLInputElement | null
const phoneEl = document.getElementById('phone') as HTMLInputElement | null
const msgEl = document.getElementById('message') as HTMLTextAreaElement | null

function updateSmsHref() {
  if (!smsCta) return
  const name = nameEl?.value?.trim() || ''
  const phone = phoneEl?.value?.trim() || ''
  const msg = msgEl?.value?.trim() || ''
  const body = `Hola, soy ${name || '...'}\nMi teléfono: ${phone || '...'}\n${msg || 'Me gustaría una cotización.'}`
  smsCta.href = `sms:+15705550123?&body=${encodeURIComponent(body)}`
}

nameEl?.addEventListener('input', updateSmsHref)
phoneEl?.addEventListener('input', updateSmsHref)
msgEl?.addEventListener('input', updateSmsHref)
updateSmsHref()
