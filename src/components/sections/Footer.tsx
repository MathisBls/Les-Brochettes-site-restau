import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Separator } from '@/components/ui/Separator'
import { OpenClosedBadge } from '@/components/ui/OpenClosedBadge'
import { getRestaurant, getHoraires, getYearsSinceOpening } from '@/lib/data'

export function Footer() {
  const restaurant = getRestaurant()
  const horaires = getHoraires()
  const years = getYearsSinceOpening()

  return (
    <footer className="bg-brown text-cream" role="contentinfo">
      <Separator className="[&_svg]:text-cream/20" />
      <Container className="pb-8 pt-0">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Colonne 1 : Identité */}
          <div>
            <p className="font-display text-2xl font-bold">Aux Brochettes</p>
            <p className="mt-1 text-sm text-cream/60">
              Couscous & Grillades — Depuis {years} ans
            </p>
            <OpenClosedBadge className="mt-4" />

            <address className="mt-6 not-italic text-sm leading-relaxed text-cream/80">
              <p>{restaurant.address.street}</p>
              <p>{restaurant.address.postalCode} {restaurant.address.city}</p>
              <p className="mt-3">
                <a
                  href={`tel:${restaurant.contact.phone}`}
                  className="text-terracotta-light hover:text-terracotta transition-colors"
                  aria-label={`Appeler Aux Brochettes au ${restaurant.contact.phoneDisplay}`}
                >
                  {restaurant.contact.phoneDisplay}
                </a>
              </p>
              <p className="mt-1">
                <a
                  href={`mailto:${restaurant.contact.email}`}
                  className="text-cream/60 hover:text-cream transition-colors"
                >
                  {restaurant.contact.email}
                </a>
              </p>
            </address>
          </div>

          {/* Colonne 2 : Horaires */}
          <div>
            <p className="font-display text-lg font-semibold mb-4">Horaires</p>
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
                    <td className="py-1.5 pr-4 font-medium text-cream/80">{day.day}</td>
                    <td className="py-1.5 text-cream/60">
                      {day.periods.map((p, i) => (
                        <span key={i}>
                          {i > 0 && ' · '}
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
          </div>

          {/* Colonne 3 : Liens */}
          <div>
            <p className="font-display text-lg font-semibold mb-4">Retrouvez-nous</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.ubereats.com/fr/store/aux-brochettes/qaLku0t_Uoes0e4BayQyOw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 hover:text-cream transition-colors"
                >
                  Commander sur Uber Eats →
                </a>
              </li>
              <li>
                <a
                  href="https://www.tripadvisor.fr/Restaurant_Review-g187147-d30454795-Reviews-Aux_Brochettes-Paris_Ile_de_France.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 hover:text-cream transition-colors"
                >
                  Avis sur TripAdvisor →
                </a>
              </li>
              <li>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${restaurant.geo.latitude},${restaurant.geo.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 hover:text-cream transition-colors"
                >
                  Voir sur Google Maps →
                </a>
              </li>
            </ul>

            <div className="mt-8 space-y-1 text-xs text-cream/30">
              <p>
                <Link href="/mentions-legales" className="hover:text-cream/50 transition-colors">
                  Mentions légales
                </Link>
              </p>
              <p>SIREN {restaurant.legal.siren}</p>
              <p>© {new Date().getFullYear()} Aux Brochettes</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
