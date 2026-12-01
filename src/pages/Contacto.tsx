import Card from '@/components/ui/Card'
import Container from '@/components/layout/Container'
import Header from '@/components/layout/Header'
import PageHero from '@/components/ui/PageHero'
import { Link } from 'react-router-dom'

export default function Contacto() {
  return (
    <main data-page="contacto" className="pt-[80px] sm:pt-[96px] pb-16 sm:pb-20">
      <Header />
      <PageHero
        narrow
        title="Contacto y afiliación"
        subtitle="Canales oficiales, formulario de solicitud de información y enlace al proceso de afiliación."
      />
      <div className="relative">
        <Container narrow>
          <section
            data-section="contacto-formulario"
            aria-label="Contacto"
            className="relative mt-10"
          >
            <Card padded>
              <div data-purpose="contacto-canales" className="mb-6">
                <h3 className="font-titulos font-semibold text-lg text-azul-petroleo mb-3">
                  Canales oficiales
                </h3>
                <ul data-purpose="canales-list" className="space-y-2 text-sm text-gris-azulado">
                  <li>Teléfono: <a href="tel:+573022386320" className="font-medium text-azul-petroleo hover:underline">+57 302 238 6320</a></li>
                  <li>Emergencias 24/7: <a href="tel:+573022386320" className="font-medium text-azul-petroleo hover:underline">302 238 6320</a></li>
                  <li>Correo: <a href="mailto:servicioalcliente@epssim.co" className="font-medium text-azul-petroleo hover:underline">servicioalcliente@epssim.co</a></li>
                  <li>WhatsApp: <a href="https://wa.me/573022386320" target="_blank" rel="noreferrer" className="font-medium text-azul-petroleo hover:underline">+57 302 238 6320</a></li>
                  <li data-pending="true">Dirección: pendiente de SIM</li>
                </ul>
              </div>

              <form data-purpose="formulario-contacto" noValidate className="space-y-4">
                <p data-pending="true" className="text-gris-azulado">
                  Formulario de solicitud de información pendiente de configuración de endpoint
                  (VITE_FORM_ENDPOINT) y aprobación del aviso de privacidad por SIM. Consulta el{' '}
                  <Link to="/tratamiento-datos" className="font-medium text-azul-petroleo underline">
                    borrador de la política de tratamiento de datos
                  </Link>.
                </p>
              </form>

              <div
                data-purpose="enlace-afiliacion"
                className="mt-6 pt-6 border-t border-borde-suave"
              >
                <p data-pending="true" className="text-gris-azulado text-sm">
                  Enlace al proceso oficial de afiliación: pendiente de SIM.
                </p>
              </div>
            </Card>
          </section>
        </Container>
      </div>
    </main>
  )
}
