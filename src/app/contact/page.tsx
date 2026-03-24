import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { H1, H2 } from '@/components/ui/Typography'
import { OpenClosedBadge } from '@/components/ui/OpenClosedBadge'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { getRestaurant, getHoraires } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact & Accès',
  description:
    'Aux Brochettes — 82 Rue du Moulin Vert, 75014 Paris. Métro Pernety (L13) ou Alésia (L4). Appelez-nous au 01 45 42 13 44. Sur place, à emporter ou en livraison.',
}

export default function ContactPage() {
  const restaurant = getRestaurant()
  const horaires = getHoraires()

  return (
    <>
      {/* Header */}
      <section className="bg-brown py-16 text-cream md:py-24">
        <Container>
          <FadeInSection>
            <p className="font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta-light">
              Venez nous voir
            </p>
            <H1 className="mt-3 text-cream">Contact & Accès</H1>
          </FadeInSection>
        </Container>
      </section>

      <div className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Colonne gauche — Infos */}
            <div className="space-y-10">
              {/* Contact direct */}
              <FadeInSection>
                <H2>Nous Contacter</H2>
                <div className="mt-6 space-y-4">
                  <a
                    href="tel:+33145421344"
                    className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-cream-light"
                    aria-label={`Appeler Aux Brochettes au ${restaurant.contact.phoneDisplay}`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/10 text-olive">
                      <PhoneIcon />
                    </span>
                    <div>
                      <p className="font-semibold text-brown">{restaurant.contact.phoneDisplay}</p>
                      <p className="text-sm text-brown-muted">Appelez pour réserver ou commander</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${restaurant.contact.email}`}
                    className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-cream-light"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                      <EmailIcon />
                    </span>
                    <div>
                      <p className="font-semibold text-brown">{restaurant.contact.email}</p>
                      <p className="text-sm text-brown-muted">Pour les événements privés</p>
                    </div>
                  </a>
                </div>
              </FadeInSection>

              {/* Adresse & directions */}
              <FadeInSection>
                <H2>Nous Trouver</H2>
                <address className="mt-6 not-italic">
                  <p className="text-lg font-semibold text-brown">{restaurant.address.street}</p>
                  <p className="text-brown-muted">{restaurant.address.postalCode} {restaurant.address.city}</p>
                </address>

                <p className="mt-4 font-body text-sm leading-relaxed text-brown-muted">
                  {restaurant.access.directionsHumaines}
                </p>

                <div className="mt-4 space-y-2">
                  {restaurant.access.metro.map((m) => (
                    <div key={m.station} className="flex items-center gap-2 text-sm text-brown-muted">
                      <span className="font-semibold text-brown">Métro {m.station}</span>
                      <span className="rounded bg-sand px-2 py-0.5 text-xs font-bold">Ligne {m.ligne}</span>
                      <span className="text-brown-muted/60">({m.distanceM}m)</span>
                    </div>
                  ))}
                  {restaurant.access.bus.map((b) => (
                    <div key={b.arret} className="flex items-center gap-2 text-sm text-brown-muted">
                      <span className="font-semibold text-brown">Bus</span>
                      <span>{b.arret} — lignes {b.lignes.join(', ')}</span>
                    </div>
                  ))}
                </div>

                {/* Map link */}
                <div className="mt-6">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${restaurant.geo.latitude},${restaurant.geo.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-xl border border-sand-dark bg-sand/30 p-10 text-center transition-colors hover:bg-sand/50"
                    aria-label="Ouvrir Aux Brochettes dans Google Maps"
                  >
                    <MapPinIcon />
                    <p className="mt-2 text-sm font-medium text-brown-muted">Ouvrir dans Google Maps →</p>
                  </a>
                </div>
              </FadeInSection>
            </div>

            {/* Colonne droite — Horaires + Services */}
            <div className="space-y-10">
              {/* Horaires */}
              <FadeInSection>
                <div className="flex items-center gap-3">
                  <H2>Horaires</H2>
                  <OpenClosedBadge />
                </div>
                <table className="mt-6 w-full" aria-label="Horaires d'ouverture d'Aux Brochettes">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Jour</th>
                      <th scope="col">Horaires</th>
                    </tr>
                  </thead>
                  <tbody>
                    {horaires.schedule.map((day) => (
                      <tr key={day.day} className="border-b border-sand last:border-0">
                        <td className="py-3 pr-6 font-semibold text-brown">{day.day}</td>
                        <td className="py-3 text-brown-muted">
                          {day.periods.map((p, i) => (
                            <span key={i}>
                              {i > 0 && ' · '}
                              {p.open}–{p.close}
                            </span>
                          ))}
                          {day.note && (
                            <span className="ml-2 text-xs text-brown-muted/50">({day.note})</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </FadeInSection>

              {/* Services */}
              <FadeInSection>
                <H2>Services</H2>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { label: 'Sur place', active: restaurant.services.surPlace },
                    { label: 'À emporter', active: restaurant.services.aEmporter },
                    { label: 'Livraison (Uber Eats)', active: restaurant.services.livraison },
                    { label: 'Terrasse', active: restaurant.services.terrasse },
                    { label: 'Événements privés', active: restaurant.services.evenementsPrives },
                    { label: 'Réceptions', active: restaurant.services.receptionsMariage },
                    { label: 'Groupes', active: restaurant.services.groupes },
                    { label: 'Animaux acceptés', active: restaurant.services.animauxAcceptes },
                    { label: 'Accès handicapé', active: restaurant.services.accesHandicape },
                    { label: 'Enfants bienvenus', active: restaurant.services.enfantsBienvenus },
                  ]
                    .filter((s) => s.active)
                    .map((service) => (
                      <div
                        key={service.label}
                        className="flex items-center gap-2 rounded-lg bg-cream-light px-3 py-2 text-sm text-brown-muted"
                      >
                        <CheckIcon />
                        {service.label}
                      </div>
                    ))}
                </div>
              </FadeInSection>

              {/* Paiements */}
              <FadeInSection>
                <H2>Paiements Acceptés</H2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    restaurant.paiements.visa && 'Visa',
                    restaurant.paiements.mastercard && 'Mastercard',
                    restaurant.paiements.carteDebit && 'CB',
                    restaurant.paiements.especes && 'Espèces',
                    restaurant.paiements.cheque && 'Chèque',
                    restaurant.paiements.titresRestaurant &&
                      `Titres-restaurant (${restaurant.paiements.titresRestaurantTypes.join(', ')})`,
                  ]
                    .filter(Boolean)
                    .map((method) => (
                      <span
                        key={method as string}
                        className="rounded-full border border-sand-dark bg-cream-light px-3 py-1 text-xs font-medium text-brown-muted"
                      >
                        {method}
                      </span>
                    ))}
                </div>
              </FadeInSection>

              {/* CTA */}
              <FadeInSection>
                <Card className="bg-olive/5 border-olive/20">
                  <p className="font-display text-lg font-semibold text-brown">
                    Réservez votre table
                  </p>
                  <p className="mt-2 font-body text-sm text-brown-muted">
                    Pour les réservations, les grands groupes ou les événements,
                    appelez-nous directement.
                  </p>
                  <Button
                    href="tel:+33145421344"
                    variant="phone"
                    size="md"
                    className="mt-4"
                    ariaLabel="Appeler Aux Brochettes au 01 45 42 13 44"
                  >
                    {restaurant.contact.phoneDisplay}
                  </Button>
                </Card>
              </FadeInSection>
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-brown-muted/40" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-olive" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
