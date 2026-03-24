import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { H2 } from '@/components/ui/Typography'
import { OpenClosedBadge } from '@/components/ui/OpenClosedBadge'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { getRestaurant, getHoraires } from '@/lib/data'

export function HoursLocation() {
  const restaurant = getRestaurant()
  const horaires = getHoraires()

  return (
    <section className="bg-brown py-20 text-cream md:py-28" aria-labelledby="hours-title">
      <Container>
        <FadeInSection>
          <p className="text-center font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta-light">
            Pratique
          </p>
          <H2 id="hours-title" className="mt-3 text-center text-cream">
            Horaires & Accès
          </H2>
        </FadeInSection>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {/* Horaires */}
          <FadeInSection>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="font-display text-xl font-semibold text-cream">Nos Horaires</h3>
              <OpenClosedBadge />
            </div>
            <table className="w-full text-sm" aria-label="Horaires d'ouverture">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Jour</th>
                  <th scope="col">Horaires</th>
                </tr>
              </thead>
              <tbody>
                {horaires.schedule.map((day) => (
                  <tr key={day.day} className="border-b border-cream/10 last:border-0">
                    <td className="py-2.5 pr-6 font-medium text-cream/90">{day.day}</td>
                    <td className="py-2.5 text-cream/60">
                      {day.periods.map((p, i) => (
                        <span key={i}>
                          {i > 0 && <span className="mx-1 text-cream/30">·</span>}
                          {p.open}–{p.close}
                        </span>
                      ))}
                      {day.note && (
                        <span className="ml-2 text-xs text-cream/40">({day.note})</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FadeInSection>

          {/* Accès */}
          <FadeInSection delay={0.15}>
            <h3 className="mb-6 font-display text-xl font-semibold text-cream">Nous Trouver</h3>

            <address className="not-italic text-cream/80 leading-relaxed">
              <p className="font-semibold text-cream">{restaurant.address.street}</p>
              <p>{restaurant.address.postalCode} {restaurant.address.city}</p>
            </address>

            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              {restaurant.access.directionsHumaines}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-cream/70">
              {restaurant.access.metro.map((m) => (
                <span key={m.station} className="flex items-center gap-1.5">
                  <MetroIcon />
                  {m.station}
                  <span className="rounded bg-cream/10 px-1.5 py-0.5 text-xs font-semibold">
                    L{m.ligne}
                  </span>
                </span>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap gap-4 text-sm text-cream/50">
              {restaurant.access.bus.map((b) => (
                <span key={b.arret} className="flex items-center gap-1.5">
                  <BusIcon />
                  {b.arret} — lignes {b.lignes.join(', ')}
                </span>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-6 overflow-hidden rounded-xl border border-cream/10">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${restaurant.geo.latitude},${restaurant.geo.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-brown-light/50 p-8 text-center transition-colors hover:bg-brown-light"
                aria-label="Ouvrir dans Google Maps"
              >
                <MapPinIcon />
                <p className="mt-2 text-sm font-medium text-cream/60">Voir sur Google Maps →</p>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="tel:+33145421344"
                variant="phone"
                size="md"
                ariaLabel="Appeler Aux Brochettes au 01 45 42 13 44"
              >
                <PhoneSmallIcon />
                01 45 42 13 44
              </Button>
              <Button href="/contact" variant="secondary" size="md" className="border-cream/20 text-cream hover:bg-cream/10">
                Plus d&apos;infos
              </Button>
            </div>
          </FadeInSection>
        </div>
      </Container>
    </section>
  )
}

function MetroIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-6.5v-5l3 2.5-3 2.5z" />
    </svg>
  )
}

function BusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-cream/40" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneSmallIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}
