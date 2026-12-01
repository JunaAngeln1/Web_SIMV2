import { Link } from 'react-router-dom'
import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'

const sections = [
  {
    title: '1. Responsable del tratamiento',
    content: (
      <>
        <p>
          El responsable del tratamiento es <strong data-pending="true">[PENDIENTE_SIM: razón social completa]</strong>,
          identificado con NIT <strong data-pending="true">[PENDIENTE_SIM: NIT]</strong>, con domicilio en{' '}
          <strong data-pending="true">[PENDIENTE_SIM: dirección y ciudad]</strong>.
        </p>
        <p>Canales para consultas sobre datos personales:</p>
        <ul>
          <li>Correo: <a className="font-medium text-azul-petroleo underline" href="mailto:servicioalcliente@epssim.co">servicioalcliente@epssim.co</a></li>
          <li>Teléfono: <a className="font-medium text-azul-petroleo underline" href="tel:+573022386320">+57 302 238 6320</a></li>
          <li>Dirección física: <span data-pending="true">[PENDIENTE_SIM]</span></li>
        </ul>
      </>
    ),
  },
  {
    title: '2. Alcance y estado del sitio',
    content: (
      <>
        <p>
          Esta política describe el tratamiento relacionado con el sitio web de EPS SIM, sus canales de contacto
          y la sección de cobertura. Debe actualizarse si se habilitan formularios, afiliaciones en línea u otras
          funciones que recojan información adicional.
        </p>
        <p>
          Actualmente, el formulario de contacto del sitio no está habilitado para enviar información. Si se activa,
          EPS SIM deberá informar previamente qué datos solicita, con qué finalidades y qué proveedor procesa los envíos.
        </p>
      </>
    ),
  },
  {
    title: '3. Datos y funciones del sitio',
    content: (
      <>
        <h3 className="mb-2 mt-5 font-titulos text-base font-semibold text-azul-petroleo">Canales de contacto</h3>
        <p>
          Si la persona se comunica por teléfono, correo o WhatsApp, EPS SIM podrá tratar la información que esta
          proporcione para atender su solicitud. El proveedor de cada canal también puede tratar información conforme
          a sus propias políticas.
        </p>

        <h3 className="mb-2 mt-5 font-titulos text-base font-semibold text-azul-petroleo">Ubicación y cobertura</h3>
        <p>
          La sección de cobertura puede solicitar permiso del navegador para acceder a la ubicación del dispositivo.
          Si la persona lo autoriza, la página usa las coordenadas durante esa sesión para centrar el mapa y apoyar
          la búsqueda o el cálculo de distancias. La ubicación es opcional; también se puede buscar por dirección,
          departamento o ciudad.
        </p>
        <p>
          Según la implementación actual, el sitio no guarda las coordenadas en almacenamiento persistente propio.
          Si Google Maps está habilitado, Google puede procesar información técnica y de ubicación necesaria para
          prestar el servicio del mapa, de acuerdo con sus términos y políticas: <span data-pending="true">[PENDIENTE_SIM: agregar enlaces oficiales y confirmar configuración]</span>.
        </p>

        <h3 className="mb-2 mt-5 font-titulos text-base font-semibold text-azul-petroleo">Almacenamiento local de la promoción</h3>
        <p>
          El sitio usa el almacenamiento local del navegador para recordar la fecha en que se cerró el mensaje
          promocional y evitar mostrarlo repetidamente durante el mismo día. La clave técnica utilizada es{' '}
          <code className="break-all rounded bg-gris-claro px-1.5 py-0.5 text-xs">sim-promo-ultima-visualizacion</code>.
          EPS SIM debe confirmar si esta función y la promoción se mantendrán activas en producción.
        </p>

        <h3 className="mb-2 mt-5 font-titulos text-base font-semibold text-azul-petroleo">Datos técnicos de navegación</h3>
        <p>
          El proveedor de alojamiento podría generar registros técnicos para entregar, mantener y proteger el sitio.
          Proveedor, datos registrados, ubicación de procesamiento y periodo de conservación:{' '}
          <span data-pending="true">[PENDIENTE_SIM: confirmar con el proveedor de hosting]</span>.
        </p>
      </>
    ),
  },
  {
    title: '4. Finalidades',
    content: (
      <>
        <p>Una vez confirmadas por EPS SIM, las finalidades podrán incluir:</p>
        <ul>
          <li>Atender consultas recibidas por los canales oficiales.</li>
          <li>Orientar sobre planes, afiliación y cobertura, de acuerdo con la solicitud de la persona.</li>
          <li>Permitir el uso de las funciones de búsqueda y visualización de cobertura solicitadas por el usuario.</li>
          <li>Mantener la seguridad y disponibilidad del sitio.</li>
          <li>Otras finalidades autorizadas por la persona y aprobadas por EPS SIM: <span data-pending="true">[PENDIENTE_SIM]</span>.</li>
        </ul>
        <p data-pending="true">
          EPS SIM debe confirmar estas finalidades, eliminar las que no correspondan e indicar por separado si tratará
          datos para publicidad o comunicaciones comerciales.
        </p>
      </>
    ),
  },
  {
    title: '5. Derechos de los titulares',
    content: (
      <>
        <p>La persona titular podrá ejercer los derechos reconocidos por la normativa aplicable, incluidos:</p>
        <ul>
          <li>Conocer, actualizar y rectificar sus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada, cuando sea exigible.</li>
          <li>Consultar el uso dado a sus datos.</li>
          <li>Presentar consultas o reclamos ante EPS SIM.</li>
          <li>Solicitar revocatoria de la autorización o supresión de datos cuando sea legalmente procedente.</li>
          <li>Acudir a la autoridad competente una vez se haya agotado el trámite aplicable ante EPS SIM.</li>
        </ul>
      </>
    ),
  },
  {
    title: '6. Consultas y reclamos',
    content: (
      <>
        <p>
          Las consultas o reclamos sobre datos personales pueden enviarse a{' '}
          <a className="font-medium text-azul-petroleo underline" href="mailto:servicioalcliente@epssim.co">servicioalcliente@epssim.co</a>{' '}
          o solicitar orientación al <a className="font-medium text-azul-petroleo underline" href="tel:+573022386320">+57 302 238 6320</a>.
          Para facilitar su gestión, se recomienda describir la solicitud e indicar un medio de respuesta. EPS SIM podrá
          solicitar información razonable para verificar la identidad y localizar los datos.
        </p>
        <p data-pending="true">
          Procedimiento detallado, requisitos, responsable interno y plazos legales de respuesta: [PENDIENTE_SIM: validar
          con el área responsable y asesoría jurídica antes de publicar como versión definitiva].
        </p>
      </>
    ),
  },
  {
    title: '7. Proveedores y transmisión de información',
    content: (
      <p>
        EPS SIM debe identificar los proveedores tecnológicos que intervienen efectivamente en el sitio —por ejemplo,
        alojamiento, mapas y canales de comunicación—, precisar qué información reciben y confirmar las condiciones
        aplicables cuando el procesamiento ocurra fuera de Colombia. Detalle de proveedores, países y enlaces a sus
        políticas: <span data-pending="true">[PENDIENTE_SIM]</span>.
      </p>
    ),
  },
  {
    title: '8. Conservación y seguridad',
    content: (
      <p>
        Los periodos de conservación y las medidas de seguridad deben ser definidos por EPS SIM de acuerdo con las
        finalidades informadas y las obligaciones aplicables. Criterios de conservación, controles y área responsable:{' '}
        <span data-pending="true">[PENDIENTE_SIM: completar y validar]</span>.
      </p>
    ),
  },
  {
    title: '9. Datos sensibles y de menores de edad',
    content: (
      <p>
        El sitio no tiene actualmente un formulario activo para solicitar estos datos. Si EPS SIM habilita funciones
        que recojan datos sensibles, información de salud vinculada a una persona o datos de menores de edad, deberá
        definir las finalidades, avisos y autorizaciones correspondientes antes de activar la recolección. Tratamientos
        aplicables: <span data-pending="true">[PENDIENTE_SIM: confirmar con asesoría jurídica]</span>.
      </p>
    ),
  },
  {
    title: '10. Cambios a esta política',
    content: (
      <p>
        EPS SIM publicará las modificaciones de esta política en esta página e indicará la fecha de actualización.
        Responsable y mecanismo de aviso de cambios: <span data-pending="true">[PENDIENTE_SIM]</span>.
      </p>
    ),
  },
]

export default function TratamientoDatos() {
  return (
    <main data-page="tratamiento-datos" className="pb-16 pt-[80px] sm:pb-20 sm:pt-[96px]">
      <Header />
      <PageHero
        narrow
        title="Política de tratamiento de datos"
        subtitle="Información sobre el tratamiento de datos personales relacionado con el sitio web de EPS SIM."
      />
      <Container narrow className="pt-8 sm:pt-10">
        <div role="note" data-pending="true" className="mb-8 rounded-2xl border border-verde-claro bg-verde-pastel p-4 text-sm leading-relaxed text-azul-petroleo sm:p-5">
          <strong className="block font-titulos">Borrador pendiente de aprobación por EPS SIM</strong>
          Esta página es un borrador de trabajo. Los campos marcados como PENDIENTE_SIM deben completarse y el texto
          debe ser revisado y aprobado por la empresa y su asesoría jurídica antes de presentarse como política definitiva.
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-gris-azulado sm:text-base">
          {sections.map(({ title, content }) => (
            <section key={title} aria-labelledby={`policy-${title.slice(0, 2)}`}>
              <h2 id={`policy-${title.slice(0, 2)}`} className="mb-3 font-titulos text-lg font-bold text-azul-petroleo sm:text-xl">
                {title}
              </h2>
              {content}
            </section>
          ))}
        </div>

        <p className="mt-10 border-t border-borde-suave pt-5 text-sm text-gris-azulado">
          ¿Tienes una consulta? Escríbenos a{' '}
          <a href="mailto:servicioalcliente@epssim.co" className="font-medium text-azul-petroleo underline">servicioalcliente@epssim.co</a>.
          {' '}También puedes volver a <Link to="/contacto" className="font-medium text-azul-petroleo underline">Contacto</Link>.
        </p>
      </Container>
    </main>
  )
}
