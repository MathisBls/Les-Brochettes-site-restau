import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { H1, H2 } from '@/components/ui/Typography'
import { Separator } from '@/components/ui/Separator'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { getRestaurant, getYearsSinceOpening } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Notre Histoire',
  description:
    'Aux Brochettes, c\'est une histoire de famille. Des recettes kabyles transmises de père en fils, dans le quartier Plaisance de Paris 14e depuis plus de 15 ans.',
}

export default function HistoirePage() {
  const restaurant = getRestaurant()
  const years = getYearsSinceOpening()

  return (
    <>
      {/* Header */}
      <section className="bg-brown py-16 text-cream md:py-24">
        <Container>
          <FadeInSection>
            <p className="font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta-light">
              Depuis {years} ans
            </p>
            <H1 className="mt-3 text-cream">Notre Histoire</H1>
            <p className="mt-4 max-w-lg font-body text-lg text-cream/60">
              Une affaire de famille, de recettes et de passion.
            </p>
          </FadeInSection>
        </Container>
      </section>

      {/* Story */}
      <div className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            {/* Block 1 — Les origines */}
            <FadeInSection>
              <H2>De Père en Fils</H2>
              <p className="mt-6 font-body text-lg leading-relaxed text-brown-muted">
                Tout a commencé avec le père. Un homme qui connaissait le goût
                de la semoule bien roulée, la cuisson parfaite de la viande,
                et la générosité qu&apos;on met dans un plat quand on cuisine
                pour les gens qu&apos;on aime.
              </p>
              <p className="mt-4 font-body text-lg leading-relaxed text-brown-muted">
                Aujourd&apos;hui, c&apos;est Hakim qui tient les rênes. Même adresse,
                mêmes recettes, même exigence. Le chef travaille seul en cuisine —
                chaque couscous, chaque brochette, chaque tajine sort de ses mains.
                Pendant ce temps, Hakim accueille, sert, discute, et sort parfois
                fumer sur le pas de la porte en gardant un œil sur la salle.
              </p>
            </FadeInSection>

            <Separator />

            {/* Block 2 — La cuisine */}
            <FadeInSection>
              <H2>La Cuisine d&apos;Ici</H2>
              <p className="mt-6 font-body text-lg leading-relaxed text-brown-muted">
                Pas de chichis. Pas de dressage instagrammable. Ici, on sert
                des plats généreux, honnêtes, préparés avec des produits frais
                et des épices qui voyagent depuis la Kabylie.
              </p>
              <p className="mt-4 font-body text-lg leading-relaxed text-brown-muted">
                La semoule est fine et beurrée. Le bouillon mijote doucement
                avec ses légumes de saison. Les brochettes sont marinées et
                grillées minute. Et les merguez ? Faites maison,
                évidemment.
              </p>
              <p className="mt-4 font-body text-base italic text-brown-muted/70">
                Le patron a résisté quatre ans avant d&apos;augmenter ses prix
                d&apos;un euro cinquante. Parce qu&apos;ici, on préfère servir
                plus que facturer plus.
              </p>
            </FadeInSection>

            <Separator />

            {/* Block 3 — Le quartier */}
            <FadeInSection>
              <H2>Le Quartier</H2>
              <p className="mt-6 font-body text-lg leading-relaxed text-brown-muted">
                Plaisance, Pernety — un ancien village ouvrier annexé à Paris
                en 1860. Des ruelles pavées, une ambiance de village,
                l&apos;impasse du Moulin Vert juste à côté, et l&apos;Église
                Notre-Dame-du-Travail avec sa charpente métallique héritée de
                l&apos;Exposition universelle de 1900.
              </p>
              <p className="mt-4 font-body text-lg leading-relaxed text-brown-muted">
                C&apos;est dans ce décor que se niche Aux Brochettes.
                Pas un restaurant qu&apos;on trouve sur un guide touristique,
                mais une adresse qu&apos;on se refile entre connaisseurs du
                quartier. Les habitués viennent depuis des années — certains
                commandent même du champagne pour trinquer avec le patron.
              </p>
            </FadeInSection>

            <Separator />

            {/* Block 4 — Les habitués */}
            <FadeInSection>
              <H2>Ce Qu&apos;ils en Disent</H2>
              <div className="mt-6 space-y-4">
                {restaurant.avis.verbatims.slice(0, 4).map((avis, i) => (
                  <blockquote
                    key={i}
                    className="rounded-lg border-l-2 border-terracotta/30 bg-cream-light pl-4 py-3 pr-4"
                  >
                    <p className="font-body text-base italic text-brown">
                      &laquo; {avis.text} &raquo;
                    </p>
                    <cite className="mt-1 block font-body text-xs not-italic text-brown-muted/60">
                      — Avis {avis.source}
                    </cite>
                  </blockquote>
                ))}
              </div>
            </FadeInSection>

            <Separator />

            {/* CTA */}
            <FadeInSection className="text-center">
              <p className="font-display text-2xl font-semibold text-brown">
                Venez nous rendre visite.
              </p>
              <p className="mt-3 font-body text-brown-muted">
                {restaurant.address.street}, {restaurant.address.postalCode} {restaurant.address.city}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button
                  href="tel:+33145421344"
                  variant="phone"
                  size="lg"
                  ariaLabel="Appeler Aux Brochettes au 01 45 42 13 44"
                >
                  {restaurant.contact.phoneDisplay}
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  Plan d&apos;Accès
                </Button>
              </div>
            </FadeInSection>
          </div>
        </Container>
      </div>
    </>
  )
}
