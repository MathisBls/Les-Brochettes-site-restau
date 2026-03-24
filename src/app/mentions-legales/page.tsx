import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { H1, H2 } from '@/components/ui/Typography'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { getRestaurant } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Mentions Légales',
  description: 'Mentions légales du site Aux Brochettes — Informations éditeur, hébergeur, RGPD.',
  robots: { index: false, follow: false },
}

export default function MentionsLegalesPage() {
  const restaurant = getRestaurant()

  return (
    <>
      <section className="bg-brown py-16 text-cream md:py-20">
        <Container>
          <FadeInSection>
            <H1 className="text-cream">Mentions Légales</H1>
          </FadeInSection>
        </Container>
      </section>

      <div className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl space-y-12">
            <FadeInSection>
              <H2>Éditeur du Site</H2>
              <dl className="mt-4 space-y-2 text-brown-muted">
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Nom :</dt>
                  <dd>{restaurant.owner.name}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Statut :</dt>
                  <dd>Entrepreneur individuel</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Nom commercial :</dt>
                  <dd>{restaurant.name}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">SIREN :</dt>
                  <dd>{restaurant.legal.siren}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">SIRET :</dt>
                  <dd>{restaurant.legal.siret}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">N° TVA :</dt>
                  <dd>{restaurant.legal.tvaIntracommunautaire}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Code NAF :</dt>
                  <dd>{restaurant.legal.nafApe} — {restaurant.legal.nafLabel}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Adresse :</dt>
                  <dd>{restaurant.address.street}, {restaurant.address.postalCode} {restaurant.address.city}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Téléphone :</dt>
                  <dd>
                    <a href={`tel:${restaurant.contact.phone}`} className="text-terracotta hover:underline">
                      {restaurant.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Email :</dt>
                  <dd>
                    <a href={`mailto:${restaurant.contact.email}`} className="text-terracotta hover:underline">
                      {restaurant.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </FadeInSection>

            <FadeInSection>
              <H2>Hébergeur</H2>
              <dl className="mt-4 space-y-2 text-brown-muted">
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Raison sociale :</dt>
                  <dd>Vercel Inc.</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Adresse :</dt>
                  <dd>440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-brown">Site :</dt>
                  <dd>
                    <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-terracotta hover:underline">
                      vercel.com
                    </a>
                  </dd>
                </div>
              </dl>
            </FadeInSection>

            <FadeInSection>
              <H2>Propriété Intellectuelle</H2>
              <p className="mt-4 text-brown-muted leading-relaxed">
                L&apos;ensemble du contenu de ce site (textes, images, éléments graphiques,
                logo, icônes) est la propriété exclusive de {restaurant.owner.name}
                exerçant sous le nom commercial {restaurant.name}, sauf mention contraire.
                Toute reproduction, représentation, modification, publication, transmission
                ou dénaturation, totale ou partielle du site ou de son contenu, par
                quelque procédé que ce soit, et sur quelque support que ce soit, est
                interdite sans l&apos;autorisation écrite préalable de l&apos;éditeur.
              </p>
            </FadeInSection>

            <FadeInSection>
              <H2>Protection des Données Personnelles (RGPD)</H2>
              <div className="mt-4 space-y-4 text-brown-muted leading-relaxed">
                <p>
                  Conformément au Règlement Général sur la Protection des Données (RGPD)
                  et à la loi Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès,
                  de rectification, de suppression et de portabilité de vos données personnelles.
                </p>
                <p>
                  Ce site ne collecte aucune donnée personnelle de manière automatique.
                  Aucun cookie de tracking, aucun outil d&apos;analyse tiers n&apos;est utilisé.
                </p>
                <p>
                  Pour exercer vos droits ou pour toute question relative à vos données
                  personnelles, vous pouvez nous contacter à l&apos;adresse suivante :{' '}
                  <a href={`mailto:${restaurant.contact.email}`} className="text-terracotta hover:underline">
                    {restaurant.contact.email}
                  </a>.
                </p>
                <p>
                  Vous pouvez également introduire une réclamation auprès de la CNIL
                  (Commission Nationale de l&apos;Informatique et des Libertés) :{' '}
                  <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-terracotta hover:underline">
                    www.cnil.fr
                  </a>.
                </p>
              </div>
            </FadeInSection>

            <FadeInSection>
              <H2>Cookies</H2>
              <p className="mt-4 text-brown-muted leading-relaxed">
                Ce site n&apos;utilise aucun cookie publicitaire, analytique ou de suivi.
                Seuls des cookies strictement nécessaires au fonctionnement technique
                du site peuvent être utilisés.
              </p>
            </FadeInSection>
          </div>
        </Container>
      </div>
    </>
  )
}
