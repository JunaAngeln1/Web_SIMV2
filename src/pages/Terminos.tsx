import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'

const sections = [
  {
    title: '1. Identificación de la compañía',
    content: (
      <p>
        Estos términos se refieren a los planes y servicios ofrecidos por <strong>Grupo SIM PET S.A.S.</strong>,
        identificada con NIT <span data-pending="true">[PENDIENTE_SIM: NIT]</span>, con domicilio en{' '}
        <span data-pending="true">[PENDIENTE_SIM: dirección y ciudad]</span>. Canales de atención: correo{' '}
        <a href="mailto:servicioalcliente@epssim.co" className="font-medium text-azul-petroleo underline">servicioalcliente@epssim.co</a>,
        teléfono y WhatsApp <a href="tel:+573022386320" className="font-medium text-azul-petroleo underline">+57 302 238 6320</a>.
      </p>
    ),
  },
  {
    title: '2. Alcance y aceptación',
    content: (
      <>
        <p>
          Estos términos describen las condiciones generales aplicables a las solicitudes de afiliación y a los planes
          ofrecidos por Grupo SIM PET S.A.S. La afiliación podrá solicitarse mediante WhatsApp, formularios electrónicos,
          el sitio web u otros canales que la compañía habilite y comunique oficialmente.
        </p>
        <p>
          Cuando exista un proceso electrónico de afiliación, la persona deberá poder consultar estos términos y las
          condiciones particulares del plan antes de aceptar. La aceptación deberá quedar registrada por el canal
          correspondiente. La página web actual presenta información y no completa por sí sola una afiliación.
        </p>
      </>
    ),
  },
  {
    title: '3. Solicitud y confirmación de afiliación',
    content: (
      <p>
        La información, los documentos y la solicitud enviados por la persona no constituyen por sí solos la aceptación
        definitiva de la afiliación. De acuerdo con las condiciones informadas para el plan, la afiliación se entenderá
        confirmada únicamente cuando Grupo SIM PET S.A.S. valide el cumplimiento de los requisitos aplicables y confirme
        la recepción efectiva del pago correspondiente. Los requisitos, el proceso de validación y el medio de
        confirmación deben ser informados por la compañía antes de contratar: <span data-pending="true">[PENDIENTE_SIM: completar proceso y requisitos]</span>.
      </p>
    ),
  },
  {
    title: '4. Plan contratado y condiciones del servicio',
    content: (
      <p>
        Los servicios, beneficios, exclusiones, periodos de carencia, copagos, tarifas, límites y demás condiciones
        dependen del plan seleccionado. Antes de afiliarse, la persona debe revisar la ficha y el documento oficial
        vigente del plan correspondiente. La información publicada en la página de planes y sus documentos anexos
        debe mantenerse concordante. Las condiciones específicas y sus versiones vigentes: <span data-pending="true">[PENDIENTE_SIM: confirmar aprobación y vigencia de cada documento]</span>.
      </p>
    ),
  },
  {
    title: '5. Precio, pagos y cambios del plan',
    content: (
      <p>
        El precio aplicable será el informado para el plan al momento de la solicitud y confirmado por Grupo SIM PET S.A.S.
        antes de completar la afiliación. Medios y fechas de pago, periodicidad, renovaciones, mora, cambios de precio,
        cambios de plan y sus efectos deben ser comunicados de forma clara antes de contratar: <span data-pending="true">[PENDIENTE_SIM: completar condiciones aprobadas]</span>.
      </p>
    ),
  },
  {
    title: '6. Información suministrada por la persona afiliada',
    content: (
      <p>
        La persona solicitante se compromete a proporcionar información veraz, completa, exacta y actualizada, y a
        informar cambios relevantes para la gestión de la afiliación o la prestación de los servicios. La compañía
        deberá indicar qué información es necesaria, cómo actualizarla y qué efectos puede tener la falta de
        actualización: <span data-pending="true">[PENDIENTE_SIM: confirmar requisitos y procedimiento]</span>.
      </p>
    ),
  },
  {
    title: '7. Uso de los servicios y atención',
    content: (
      <p>
        La solicitud y coordinación de los servicios deberán realizarse por los canales autorizados por EPS SIM y de
        acuerdo con las condiciones del plan contratado. La disponibilidad, red de prestadores, forma de solicitar
        atención y reglas aplicables a cada servicio deben corresponder a la información oficial vigente del plan.
        Procedimientos operativos adicionales: <span data-pending="true">[PENDIENTE_SIM: confirmar y completar]</span>.
      </p>
    ),
  },
  {
    title: '8. Comunicaciones',
    content: (
      <p>
        Las comunicaciones necesarias para gestionar una solicitud o una afiliación podrán enviarse por los datos de
        contacto que la persona proporcione y por canales habilitados, como correo electrónico, llamadas o WhatsApp.
        El envío de publicidad o comunicaciones promocionales deberá contar con la autorización que corresponda y
        permitir que la persona gestione sus preferencias. Canales y procedimiento para retirar dicha autorización:{' '}
        <span data-pending="true">[PENDIENTE_SIM: confirmar]</span>.
      </p>
    ),
  },
  {
    title: '9. Protección de datos personales',
    content: (
      <>
        <p>
          El tratamiento de datos personales se rige por la{' '}
          <Link to="/tratamiento-datos" className="font-medium text-azul-petroleo underline">Política de Tratamiento de Datos Personales</Link>
          {' '}y por los avisos y autorizaciones que correspondan. La aceptación de estos términos no reemplaza ni debe
          entenderse como autorización general para finalidades de tratamiento que requieran una autorización específica.
        </p>
        <p>
          Si se habilita un formulario o proceso electrónico, la compañía deberá presentar la política y obtener por
          separado las autorizaciones requeridas, con finalidades claras y una acción afirmativa de la persona. La
          información relacionada con la mascota se solicitará únicamente en la medida necesaria para el servicio y
          según las condiciones informadas.
        </p>
      </>
    ),
  },
  {
    title: '10. Cancelación, terminación y reclamaciones',
    content: (
      <p>
        Las condiciones para cancelar o terminar la afiliación, sus efectos, solicitudes de reembolso —si aplican— y
        canales para presentar peticiones, quejas o reclamos deben informarse antes de contratar y estar disponibles
        para la persona afiliada: <span data-pending="true">[PENDIENTE_SIM: definir y aprobar procedimiento, efectos y canales]</span>.
      </p>
    ),
  },
  {
    title: '11. Documentos electrónicos y legislación aplicable',
    content: (
      <p>
        Las solicitudes y aceptaciones electrónicas se gestionarán conforme a las normas colombianas aplicables,
        incluidas —cuando correspondan— la Ley 527 de 1999, la Ley 1480 de 2011, la Ley 1581 de 2012, el Decreto 1074
        de 2015 y las disposiciones que las modifiquen o complementen. La aplicación de estas normas a cada proceso
        deberá ser validada por asesoría jurídica de Grupo SIM PET S.A.S.
      </p>
    ),
  },
  {
    title: '12. Modificaciones',
    content: (
      <p>
        Grupo SIM PET S.A.S. informará las actualizaciones de estos términos y su fecha de vigencia. Los cambios no
        deberán aplicarse retroactivamente en perjuicio de personas afiliadas; cuando una modificación requiera nueva
        aceptación, deberá solicitarse por el canal correspondiente. Fecha de vigencia y mecanismo de notificación:{' '}
        <span data-pending="true">[PENDIENTE_SIM: completar]</span>.
      </p>
    ),
  },
]

const planConditions = [
  {
    id: 'elite',
    name: 'Élite',
    pdf: '/pdfs/elite.pdf',
    price: '$63.000 COP mensuales',
    conditions: [
      'El PDF del plan establece una cuota de afiliación única de $20.000 COP para Élite. El mismo documento indica un pago inicial de $83.000 COP y luego $63.000 COP mensuales.',
      'El documento indica un descuento del 20% para pago anual: $604.800 COP.',
      'La inyectología de estabilización tiene un máximo de $20.000 COP por evento, según las condiciones del documento.',
      'Los descuentos descritos para especialistas, laboratorio, rayos X/ecografía, hospitalización y procedimientos varían según proveedor, autorización y condiciones del PDF.',
      'Las urgencias vitales se solicitan mediante llamada de voz a la línea SIM; el documento señala un periodo de carencia de 7 días calendario para los servicios que especifica.',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    pdf: '/pdfs/plus.pdf',
    price: '$102.000 COP mensuales',
    conditions: [
      'El PDF indica un descuento del 20% para pago anual: $979.200 COP.',
      'Los beneficios PLUS específicos descritos en el PDF se activan a los 90 días calendario del pago; el documento señala activación inmediata para pago anual.',
      'El documento establece inyectología de estabilización de hasta $30.000 COP por evento.',
      'La cobertura de laboratorio, vacunación y desparasitación está sujeta a los servicios, esquemas, tiempos, autorizaciones y condiciones indicadas en el PDF y el Anexo POS aplicable.',
      'Los descuentos para especialistas, rayos X/ecografía, hospitalización y procedimientos dependen de autorización, prestador y condiciones del documento.',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    pdf: '/pdfs/super-premium.pdf',
    price: '$220.000 COP mensuales',
    conditions: [
      'El PDF indica un descuento del 20% para pago anual: $2.112.000 COP.',
      'El plan está sujeto al Anexo POS de SIM, donde se especifican los servicios y copagos; se debe consultar la versión vigente.',
      'El PDF describe hasta cuatro (4) noches de hospitalización por evento y hasta $600.000 COP para procedimientos y cirugías, sujeto a indicación, autorización, copagos y demás condiciones del documento.',
      'En especialistas, el PDF describe una cobertura del 60% para la consulta inicial y hasta cinco (5) terapias derivadas, conforme a sus requisitos.',
      'El documento especifica un máximo de $40.000 COP por evento para inyectología de estabilización y condiciones particulares sobre medicamentos, vacunación, desparasitación y preexistencias.',
    ],
  },
]

export default function Terminos() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    target?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <main data-page="terminos" className="pb-16 pt-[80px] sm:pb-20 sm:pt-[96px]">
      <Header />
      <PageHero
        narrow
        title="Términos y condiciones"
        subtitle="Condiciones generales para las solicitudes de afiliación y los planes de Grupo SIM PET S.A.S."
      />
      <Container narrow className="pt-8 sm:pt-10">
        <div role="note" data-pending="true" className="mb-8 rounded-2xl border border-verde-claro bg-verde-pastel p-4 text-sm leading-relaxed text-azul-petroleo sm:p-5">
          <strong className="block font-titulos">Borrador pendiente de aprobación por Grupo SIM PET S.A.S.</strong>
          Los campos marcados como PENDIENTE_SIM deben completarse. Este documento requiere revisión y aprobación
          jurídica antes de usarse como contrato o solicitar aceptación a usuarios.
        </div>

        <nav aria-label="Condiciones particulares por plan" className="mb-10 rounded-2xl border border-borde-suave bg-white p-4 shadow-suave sm:p-5">
          <h2 className="mb-3 font-titulos text-base font-semibold text-azul-petroleo">Ir a las condiciones de un plan</h2>
          <ul className="flex flex-wrap gap-2 p-0">
            {planConditions.map((plan) => (
              <li key={plan.id}>
                <a href={`#plan-${plan.id}`} className="inline-flex min-h-11 items-center rounded-full border border-azul-petroleo px-4 text-sm font-semibold text-azul-petroleo hover:bg-azul-muy-claro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo">
                  Plan {plan.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8 text-sm leading-relaxed text-gris-azulado sm:text-base">
          {sections.map(({ title, content }, index) => (
            <section key={title} aria-labelledby={`terms-${index + 1}`}>
              <h2 id={`terms-${index + 1}`} className="mb-3 font-titulos text-lg font-bold text-azul-petroleo sm:text-xl">
                {title}
              </h2>
              {content}
            </section>
          ))}
        </div>

        <section aria-labelledby="condiciones-particulares" className="mt-12 border-t border-borde-suave pt-8">
          <h2 id="condiciones-particulares" className="mb-3 font-titulos text-2xl font-bold text-azul-petroleo">
            Condiciones particulares por plan
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-gris-azulado sm:text-base">
            Este resumen destaca algunas condiciones de cada documento. No reemplaza el PDF ni el Anexo POS. Las cifras y
            cláusulas deben cotejarse y aprobarse por Grupo SIM PET S.A.S. antes de publicar una versión contractual.
          </p>

          <div className="space-y-6">
            {planConditions.map((plan) => (
              <section id={`plan-${plan.id}`} key={plan.id} aria-labelledby={`titulo-plan-${plan.id}`} className="scroll-mt-28 rounded-2xl border border-borde-suave bg-white p-5 shadow-suave sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 id={`titulo-plan-${plan.id}`} className="mb-1 font-titulos text-xl font-bold text-azul-petroleo">
                      Plan {plan.name}
                    </h3>
                    <p className="mb-0 text-sm font-semibold text-azul-petroleo">Valor mensual indicado en el PDF: {plan.price}</p>
                  </div>
                  <a href={plan.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-azul-petroleo px-4 text-sm font-semibold text-white hover:bg-azul-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo focus-visible:ring-offset-2">
                    Leer PDF completo
                  </a>
                </div>
                <ul className="mt-5 space-y-2 pl-5 text-sm leading-relaxed text-gris-azulado sm:text-base">
                  {plan.conditions.map((condition) => <li key={condition}>{condition}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <p className="mt-10 border-t border-borde-suave pt-5 text-sm text-gris-azulado">
          Para consultas, visita <Link to="/contacto" className="font-medium text-azul-petroleo underline">Contacto</Link> o consulta la{' '}
          <Link to="/tratamiento-datos" className="font-medium text-azul-petroleo underline">Política de Tratamiento de Datos</Link>.
        </p>
      </Container>
    </main>
  )
}
