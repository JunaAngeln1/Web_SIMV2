import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, FileText, Search, ShieldCheck, Scale, ListChecks } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'
import { duties, rights, termsPlans, type TermItem, type TermPlan } from '@/data/terms'

const planDocuments = [
  { label: 'Contrato completo Plan Élite', id: 'elite', href: '/assets/pages/planes/documentos/contrato-elite.pdf' },
  { label: 'Contrato completo Plan Plus', id: 'plus', href: '/assets/pages/planes/documentos/contrato-plus.pdf' },
  { label: 'Contrato completo Plan Premium', id: 'premium', href: '/assets/pages/planes/documentos/contrato-premium.pdf' },

]

type NavGroup = { id: string; title: string; items: { id: string; title: string }[] }

function getNavGroupId(planId: TermPlan['id'], itemId: string) {
  if (planId === 'general') {
    if (['general-info', 'derechos-deberes', 'affiliation', 'activation', 'waiting-periods'].includes(itemId)) return 'overview'
    if (['emergency', 'home-consults', 'ips-consults', 'virtual-consults', 'controls', 'prevention', 'campaigns', 'national-emergency', 'injections', 'diagnostics', 'travel-certificate'].includes(itemId)) return 'care'
    if (['app', 'funeral'].includes(itemId)) return 'benefits'
    if (['payments-mora', 'reactivation', 'migration', 'cancelation', 'refunds', 'reinstatement'].includes(itemId)) return 'membership'
    return 'responsibility'
  }
  if (planId === 'elite') return 'elite-benefits'
  if (planId === 'plus') return ['plus-vaccines', 'plus-deworming'].includes(itemId) ? 'plus-prevention' : 'plus-care'
  return ['premium-vaccines', 'premium-deworming', 'premium-medicines', 'premium-pos'].includes(itemId) ? 'premium-prevention' : 'premium-care'
}

function makeNavGroups(planId: TermPlan['id'], items: { id: string; title: string }[]): NavGroup[] {
  const titles: Record<string, string> = planId === 'general'
    ? { overview: 'Afiliación y titular', care: 'Atención veterinaria', benefits: 'Beneficios comunes', membership: 'Pagos y cambios del plan', responsibility: 'Responsabilidades y contacto' }
    : planId === 'elite'
      ? { 'elite-benefits': 'Beneficios y descuentos' }
      : planId === 'plus'
        ? { 'plus-care': 'Atención y descuentos', 'plus-prevention': 'Prevención y productos' }
        : { 'premium-care': 'Atención y diagnóstico', 'premium-prevention': 'Prevención, POS y medicamentos' }

  const groups = new Map<string, NavGroup>()
  for (const item of items) {
    const id = getNavGroupId(planId, item.id)
    const group = groups.get(id) ?? { id, title: titles[id] ?? 'Otras condiciones', items: [] }
    group.items.push(item)
    groups.set(id, group)
  }
  return [...groups.values()]
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
}

function ItemAccordion({
  item,
  expanded,
  onToggle,
}: {
  item: TermItem
  expanded: boolean
  onToggle: () => void
}) {
  return (
    <details
      id={item.id}
      open={expanded}
      onToggle={(event) => {
        const element = event.currentTarget
        if (element.open !== expanded) onToggle()
      }}
      className="terms-accordion group scroll-mt-32 overflow-hidden rounded-xl border border-borde-suave bg-white shadow-[0_2px_10px_rgba(22,71,117,0.035)] transition-shadow duration-200 open:shadow-suave"
    >
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 marker:hidden hover:bg-azul-muy-claro/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-azul-petroleo sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-azul-muy-claro text-azul-petroleo" aria-hidden="true">
          <FileText size={17} strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-titulos text-sm font-bold text-azul-petroleo sm:text-base">{item.title}</span>
          <span className="mt-1 block text-sm leading-relaxed text-gris-azulado">{item.summary}</span>
        </span>
        <ChevronDown size={18} className="shrink-0 text-azul-petroleo transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
      </summary>
      {item.details?.length ? (
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out [details[open]_&]:grid-rows-[1fr]">
          <div className="min-h-0 overflow-hidden">
            {item.table && (
              <div className="overflow-x-auto border-t border-borde-suave">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <caption className="px-5 pb-2 pt-4 text-left font-semibold text-azul-petroleo sm:px-6">{item.table.caption}</caption>
                  <thead className="bg-fondo-secundario text-xs uppercase tracking-wide text-azul-petroleo">
                    <tr>{item.table.headers.map((header) => <th key={header} scope="col" className="border-y border-borde-suave px-4 py-2.5 font-bold">{header}</th>)}</tr>
                  </thead>
                  <tbody className="text-gris-azulado">
                    {item.table.rows.map((row, rowIndex) => (
                      <tr key={`${item.id}-row-${rowIndex}`} className="border-b border-borde-suave last:border-0">
                        {row.map((cell, cellIndex) => <td key={`${item.id}-${rowIndex}-${cellIndex}`} className="px-4 py-3 align-top leading-relaxed">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <ul className="space-y-3 border-t border-borde-suave px-5 py-4 pl-11 text-sm leading-[1.75] text-gris-azulado sm:px-6 sm:pl-14 sm:text-[15px]">
              {item.details.map((detail, index) => <li key={`${item.id}-${index}`}>{detail}</li>)}
            </ul>
          </div>
        </div>
      ) : null}
    </details>
  )
}

function RightsDuties() {
  return (
    <section id="derechos-deberes" aria-labelledby="rights-duties-title" className="scroll-mt-32">
      <div className="mb-5 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-verde-oscuro">Tu afiliación</p>
        <h2 id="rights-duties-title" className="mb-2 font-titulos text-xl font-bold text-azul-petroleo sm:text-2xl">
          Derechos y deberes del titular
        </h2>
        <p className="mb-0 text-sm leading-relaxed text-gris-azulado sm:text-[15px]">
          Esta información permanece visible para facilitar la consulta de lo que puedes exigir y de tus responsabilidades contractuales.
        </p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <article className="rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
          <h3 className="mb-4 flex items-center gap-2 font-titulos text-base font-bold text-azul-petroleo sm:text-lg">
            <span className="grid size-9 place-items-center rounded-xl bg-azul-muy-claro"><ShieldCheck size={19} aria-hidden="true" /></span>
            Derechos del titular
          </h3>
          <ul className="space-y-3">
            {rights.map((right) => (
              <li key={right.id} className="border-t border-borde-suave pt-3 first:border-0 first:pt-0">
                <h4 className="mb-1 text-sm font-bold text-azul-petroleo">{right.title}</h4>
                <p className="mb-0 text-sm leading-[1.7] text-gris-azulado">{right.summary}</p>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
          <h3 className="mb-4 flex items-center gap-2 font-titulos text-base font-bold text-azul-petroleo sm:text-lg">
            <span className="grid size-9 place-items-center rounded-xl bg-verde-pastel text-verde-oscuro"><ListChecks size={19} aria-hidden="true" /></span>
            Deberes del titular
          </h3>
          <ul className="space-y-3">
            {duties.map((duty) => (
              <li key={duty.id} className="border-t border-borde-suave pt-3 first:border-0 first:pt-0">
                <h4 className="mb-1 text-sm font-bold text-azul-petroleo">{duty.title}</h4>
                <p className="mb-0 text-sm leading-[1.7] text-gris-azulado">{duty.summary}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

function DocumentLibrary() {
  return (
    <section id="documentos" aria-labelledby="documents-title" className="scroll-mt-32 rounded-2xl border border-azul-claro bg-azul-muy-claro/60 p-4 sm:p-5">
      <div className="mb-4 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-azul-petroleo shadow-sm"><FileText size={20} aria-hidden="true" /></span>
        <div>
          <h2 id="documents-title" className="mb-1 font-titulos text-lg font-bold text-azul-petroleo">Contratos y documentos</h2>
          <p className="mb-0 text-sm leading-relaxed text-gris-azulado">Consulta o descarga los contratos originales. Para el Anexo POS vigente, escríbenos por <a href="https://wa.me/573022386320" target="_blank" rel="noopener noreferrer" className="font-semibold text-azul-petroleo underline">WhatsApp</a>.</p>
        </div>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {planDocuments.map((document) => (
          <li key={document.id} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-borde-suave bg-white px-3 py-2.5">
            <span className="flex items-center gap-2 text-sm font-semibold text-azul-petroleo"><FileText size={16} aria-hidden="true" />{document.label}</span>
            {document.href ? (
              <a href={document.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 shrink-0 items-center rounded-lg bg-azul-petroleo px-3 text-xs font-bold text-white transition hover:bg-azul-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo focus-visible:ring-offset-2">
                Abrir PDF
              </a>
            ) : (
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">Pendiente de carga</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Terminos() {
  const { hash } = useLocation()
  const [activePlanId, setActivePlanId] = useState<TermPlan['id']>(() => {
    const requestedPlan = window.location.hash.match(/^#plan-(elite|plus|premium)$/)?.[1]
    return requestedPlan === 'elite' || requestedPlan === 'plus' || requestedPlan === 'premium' ? requestedPlan : 'general'
  })
  const [query, setQuery] = useState('')
  const [openItems, setOpenItems] = useState<Set<string>>(() => new Set())
  const [activeSection, setActiveSection] = useState('general-info')
  const [openNavGroups, setOpenNavGroups] = useState<Set<string>>(() => new Set(['overview']))
  const contentRef = useRef<HTMLDivElement>(null)
  const activePlan = termsPlans.find((plan) => plan.id === activePlanId) ?? termsPlans[0]
  const flatItems = useMemo(
    () => [
      ...termsPlans.flatMap((plan) => plan.items.map((item) => ({ ...item, planId: plan.id, planLabel: plan.label }))),
      ...rights.map((item) => ({ ...item, planId: 'general' as const, planLabel: 'Condiciones generales', id: 'derechos-deberes' })),
      ...duties.map((item) => ({ ...item, planId: 'general' as const, planLabel: 'Condiciones generales', id: 'derechos-deberes' })),
    ],
    [],
  )
  const results = useMemo(() => {
    const needle = normalize(query.trim())
    if (needle.length < 2) return []
    return flatItems.filter(({ title, summary, details, tags }) =>
      normalize([title, summary, ...(details ?? []), ...(tags ?? [])].join(' ')).includes(needle),
    )
  }, [flatItems, query])

  const generalNavItems = [
    { id: 'general-info', title: 'Información de SIM' },
    { id: 'derechos-deberes', title: 'Derechos y deberes' },
    ...termsPlans[0].items.filter((item) => item.id !== 'general-info').map(({ id, title }) => ({ id, title })),
  ]
  const navItems = activePlanId === 'general' ? generalNavItems : activePlan.items.map(({ id, title }) => ({ id, title }))
  const navGroups = makeNavGroups(activePlanId, navItems)

  useEffect(() => {
    const root = contentRef.current
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[id]'))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-120px 0px -68% 0px', threshold: 0 })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [activePlanId, query])

  useEffect(() => {
    if (!hash) return
    const targetId = decodeURIComponent(hash.slice(1))
    window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ block: 'start' }))
  }, [hash])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleItem = (id: string) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const setAllItems = (open: boolean) => {
    setOpenItems(open ? new Set(activePlan.items.map(({ id }) => id)) : new Set())
  }

  const selectPlan = (planId: TermPlan['id']) => {
    const plan = termsPlans.find((candidate) => candidate.id === planId)
    const firstId = planId === 'general' ? 'general-info' : plan?.items[0]?.id ?? ''
    setActivePlanId(planId)
    setOpenItems(new Set())
    setActiveSection(firstId)
    setOpenNavGroups(new Set([getNavGroupId(planId, firstId)]))
  }

  const selectSearchResult = (result: (typeof flatItems)[number]) => {
    selectPlan(result.planId)
    if (result.id !== 'derechos-deberes') setOpenItems(new Set([result.id]))
    else setActiveSection('derechos-deberes')
    window.setTimeout(() => scrollToSection(result.id), 80)
  }

  return (
    <main data-page="terminos" className="pb-16 pt-[80px] sm:pb-20 sm:pt-[96px]">
      <Header />
      <PageHero narrow title="Términos y condiciones" subtitle="Conoce los beneficios, condiciones, derechos y responsabilidades que hacen parte de tu afiliación a SIM." />
      <Container className="pt-7 sm:pt-9">
        <div className="mx-auto max-w-7xl">
          <header className="mb-6 rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="mb-0 inline-flex items-center gap-2 text-xs font-semibold text-gris-azulado sm:text-sm">
                <span className="size-2 rounded-full bg-verde-oscuro" aria-hidden="true" />
                Actualización contractual: no indicada en los documentos recibidos
              </p>
              <span className="rounded-full bg-azul-muy-claro px-3 py-1.5 text-xs font-bold text-azul-petroleo">Fuente: contratos de afiliación SIM</span>
            </div>
            <div className="space-y-4">
              <div>
                <label htmlFor="terms-search" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-azul-petroleo">Buscar en los términos</label>
                <div className="relative">
                  <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gris-azulado" aria-hidden="true" />
                  <input
                    id="terms-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ej. urgencias, vacunas, carencias, mora…"
                    className="min-h-11 w-full rounded-xl border border-borde-suave bg-fondo-secundario pl-[100px] pr-4 text-base text-azul-petroleo outline-none transition focus:border-azul-petroleo focus:ring-2 focus:ring-azul-petroleo/20 sm:min-h-13 sm:text-lg"
                  />
                </div>
              </div>
              <div role="tablist" aria-label="Seleccionar plan" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {termsPlans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    id={`tab-${plan.id}`}
                    aria-selected={activePlanId === plan.id}
                    aria-controls="terms-content"
                    onClick={() => selectPlan(plan.id)}
                    className={`min-h-10 shrink-0 rounded-lg px-3 text-xs font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo focus-visible:ring-offset-2 sm:min-h-11 sm:px-4 sm:text-sm ${activePlanId === plan.id ? 'bg-azul-petroleo text-white shadow-sm' : 'border border-borde-suave bg-white text-azul-petroleo hover:bg-azul-muy-claro'}`}
                  >
                    {plan.label}
                  </button>
                ))}
              </div>
            </div>
          </header>

          {query.trim().length >= 2 && (
            <section aria-live="polite" aria-label="Resultados de búsqueda" className="mb-6 rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="mb-0 font-titulos text-lg font-bold text-azul-petroleo">Resultados de búsqueda</h2>
                <p className="mb-0 text-sm text-gris-azulado">{results.length} {results.length === 1 ? 'coincidencia' : 'coincidencias'} en todos los planes</p>
              </div>
              {results.length ? (
                <ul className="grid gap-2 md:grid-cols-2">
                  {results.map((result) => (
                    <li key={`${result.planId}-${result.id}-${result.title}`}>
                      <button type="button" onClick={() => selectSearchResult(result)} className="w-full rounded-xl border border-borde-suave p-3 text-left transition hover:border-azul-petroleo/40 hover:bg-azul-muy-claro/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">
                        <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-verde-oscuro">{result.planLabel}</span>
                        <span className="block text-sm font-bold text-azul-petroleo">{result.title}</span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-gris-azulado">{result.summary}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : <p className="mb-0 text-sm text-gris-azulado">No encontramos coincidencias. Prueba con otra palabra.</p>}
            </section>
          )}

          <div className="grid gap-5 lg:grid-cols-[minmax(215px,1fr)_minmax(0,3fr)] lg:gap-7">
            <aside aria-label="Navegación de términos" className="self-start lg:sticky lg:top-28">
              <div className="rounded-2xl border border-borde-suave bg-white p-3 shadow-suave sm:p-4">
                <p className="mb-2 hidden px-2 text-xs font-bold uppercase tracking-[0.14em] text-gris-azulado lg:block">En esta sección</p>
                <label htmlFor="terms-section-select" className="sr-only">Ir a categoría</label>
                <div className="relative lg:hidden">
                  <select id="terms-section-select" value={activeSection} onChange={(event) => scrollToSection(event.target.value)} className="min-h-12 w-full appearance-none rounded-xl border border-borde-suave bg-fondo-secundario px-3 pr-10 text-sm font-semibold text-azul-petroleo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">
                    {navItems.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                    <option value="documentos">Contratos y documentos</option>
                  </select>
                  <ChevronDown size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-azul-petroleo" aria-hidden="true" />
                </div>
                <nav className="hidden max-h-[calc(100vh-13rem)] space-y-1 overflow-y-auto lg:block" aria-label="Categorías de la pestaña seleccionada">
                  {navGroups.map((group) => {
                    const isCurrentGroup = group.items.some(({ id }) => id === activeSection)
                    return (
                      <details
                        key={group.id}
                        open={openNavGroups.has(group.id) || isCurrentGroup}
                        onToggle={(event) => {
                          const isOpen = event.currentTarget.open
                          setOpenNavGroups((current) => {
                            const next = new Set(current)
                            if (isOpen) next.add(group.id)
                            else next.delete(group.id)
                            return next
                          })
                        }}
                        className="group/nav rounded-lg"
                      >
                        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 py-2 text-[12px] font-bold leading-snug text-azul-petroleo hover:bg-fondo-secundario focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo [&::-webkit-details-marker]:hidden">
                          <span>{group.title}</span>
                          <ChevronDown size={15} className="shrink-0 transition-transform duration-200 group-open/nav:rotate-180" aria-hidden="true" />
                        </summary>
                        <ul className="space-y-0.5 pb-1 pl-2 pt-0.5">
                          {group.items.map((item) => (
                            <li key={item.id}>
                              <button type="button" onClick={() => scrollToSection(item.id)} aria-current={activeSection === item.id ? 'location' : undefined} className={`w-full rounded-md px-2.5 py-2 text-left text-xs leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo ${activeSection === item.id ? 'bg-azul-muy-claro font-bold text-azul-petroleo' : 'text-gris-azulado hover:bg-fondo-secundario hover:text-azul-petroleo'}`}>
                                {item.title.replace(/^\d+\.\s*/, '')}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )
                  })}
                  <button type="button" onClick={() => scrollToSection('documentos')} className={`w-full rounded-lg px-3 py-2.5 text-left text-xs font-semibold leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo ${activeSection === 'documentos' ? 'bg-azul-muy-claro text-azul-petroleo' : 'text-gris-azulado hover:bg-fondo-secundario hover:text-azul-petroleo'}`}>Contratos y documentos</button>
                </nav>
                <div className="mt-3 hidden border-t border-borde-suave pt-3 lg:block">
                  <p className="mb-2 px-2 text-xs text-gris-azulado">Condiciones extensas</p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setAllItems(true)} className="min-h-9 flex-1 rounded-lg border border-borde-suave px-2 text-xs font-semibold text-azul-petroleo hover:bg-fondo-secundario focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">Expandir todo</button>
                    <button type="button" onClick={() => setAllItems(false)} className="min-h-9 flex-1 rounded-lg border border-borde-suave px-2 text-xs font-semibold text-azul-petroleo hover:bg-fondo-secundario focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">Contraer todo</button>
                  </div>
                </div>
              </div>
            </aside>

            <section id="terms-content" role="tabpanel" aria-labelledby={`tab-${activePlanId}`} ref={contentRef} key={activePlanId} className="min-w-0 animate-[termsFadeIn_220ms_ease-out]">
              <div id={activePlanId === 'general' ? undefined : `plan-${activePlanId}`} className="mb-5 scroll-mt-32 flex flex-wrap items-end justify-between gap-3 border-b border-borde-suave pb-4">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-verde-oscuro">Centro de información</p>
                  <h2 className="mb-1 font-titulos text-2xl font-bold text-azul-petroleo sm:text-3xl">{activePlan.label}</h2>
                  <p className="mb-0 text-sm leading-relaxed text-gris-azulado">{activePlan.description}</p>
                </div>
                <div className="flex gap-2 lg:hidden">
                  <button type="button" onClick={() => setAllItems(true)} className="min-h-10 rounded-lg border border-borde-suave px-3 text-xs font-semibold text-azul-petroleo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">Expandir</button>
                  <button type="button" onClick={() => setAllItems(false)} className="min-h-10 rounded-lg border border-borde-suave px-3 text-xs font-semibold text-azul-petroleo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">Contraer</button>
                </div>
              </div>

              <div className="space-y-6">
                {activePlanId === 'general' && (
                  <>
                    <section id="general-info" aria-labelledby="general-info-heading" className="scroll-mt-32 rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-azul-muy-claro text-azul-petroleo"><Scale size={20} aria-hidden="true" /></span>
                        <h3 id="general-info-heading" className="mb-0 font-titulos text-lg font-bold text-azul-petroleo">Información general de SIM</h3>
                      </div>
                      <p className="mb-2 text-sm leading-[1.75] text-gris-azulado">GRUPO EMPRESARIAL SIM S.A.S. — NIT 901.557.605. Domicilio principal: Santa Marta, Magdalena, Colombia.</p>
                      <p className="mb-2 text-sm leading-[1.75] text-gris-azulado">SIM es una empresa privada que administra, coordina y facilita el acceso a beneficios veterinarios privados mediante una membresía y una red de prestadores autorizados. El alcance depende del plan, autorizaciones, periodos de carencia, disponibilidad de red y anexos. SIM no es una compañía de seguros ni medicina prepagada veterinaria. Los actos médicos corresponden a profesionales veterinarios, que conservan autonomía clínica.</p>
                      <p className="mb-0 text-sm leading-[1.75] text-gris-azulado">Correo: <a className="font-semibold text-azul-petroleo underline" href="mailto:servicioalcliente@epssim.co">servicioalcliente@epssim.co</a> · WhatsApp y llamadas: <a className="font-semibold text-azul-petroleo underline" href="tel:+573022386320">302 238 6320</a> · Solo llamadas: <a className="font-semibold text-azul-petroleo underline" href="tel:+573009135026">300 913 5026</a>.</p>
                    </section>
                    <RightsDuties />
                  </>
                )}

                {activePlan.items.filter((item) => activePlanId !== 'general' || item.id !== 'general-info').map((item) => (
                  <ItemAccordion key={item.id} item={item} expanded={openItems.has(item.id)} onToggle={() => toggleItem(item.id)} />
                ))}
                {activePlanId === 'general' && <DocumentLibrary />}
                {activePlanId !== 'general' && <DocumentLibrary />}
              </div>
            </section>
          </div>

          <p className="mt-8 border-t border-borde-suave pt-5 text-sm leading-relaxed text-gris-azulado">
            Este centro organiza las condiciones contractuales para consulta y no sustituye los contratos completos ni sus anexos. Consulta también la{' '}
            <Link to="/tratamiento-datos" className="font-semibold text-azul-petroleo underline">Política de Tratamiento de Datos</Link>.
          </p>
        </div>
      </Container>
      <style>{`@keyframes termsFadeIn { from { opacity: .45; transform: translateY(4px) } to { opacity: 1; transform: translateY(0) } } @media (prefers-reduced-motion: reduce) { [class*="termsFadeIn"] { animation: none !important } }`}</style>
    </main>
  )
}
