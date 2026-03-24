import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { H1, H2 } from '@/components/ui/Typography'
import { Separator } from '@/components/ui/Separator'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { StaggerList, StaggerItem } from '@/components/motion/StaggerList'
import { getMenu, formatPrice } from '@/lib/data'
import { generateMenuSchema } from '@/lib/seo/json-ld'

export const metadata: Metadata = {
  title: 'La Carte',
  description:
    'Découvrez la carte d\'Aux Brochettes : couscous maison à partir de 18€, tajines, grillades et brochettes d\'agneau. Cuisine orientale authentique à Paris 14e.',
}

export default function CartePage() {
  const menu = getMenu()
  const menuSchema = generateMenuSchema()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />

      {/* Header */}
      <section className="bg-brown py-16 text-cream md:py-24">
        <Container>
          <FadeInSection>
            <p className="font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta-light">
              Aux Brochettes
            </p>
            <H1 className="mt-3 text-cream">La Carte</H1>
            <p className="mt-4 max-w-lg font-body text-lg text-cream/60">
              Semoule roulée à la main, viandes sélectionnées, épices du terroir.
              Chaque plat est préparé à la commande.
            </p>
          </FadeInSection>
        </Container>
      </section>

      {/* Sticky category nav */}
      <nav
        className="sticky top-[72px] z-40 border-b border-sand-dark bg-cream/95 backdrop-blur-md"
        aria-label="Catégories du menu"
      >
        <Container>
          <ul className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {menu.categories.map((cat) => (
              <li key={cat.name}>
                <a
                  href={`#${slugify(cat.name)}`}
                  className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-brown-muted transition-colors hover:bg-sand hover:text-brown"
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* Menu sections */}
      <div className="py-12 md:py-20">
        <Container>
          {menu.categories.map((category, catIndex) => (
            <section
              key={category.name}
              id={slugify(category.name)}
              className="scroll-mt-36"
              aria-labelledby={`cat-${slugify(category.name)}`}
            >
              {catIndex > 0 && <Separator />}

              <FadeInSection>
                <H2
                  id={`cat-${slugify(category.name)}`}
                  className="mt-2"
                >
                  {category.name}
                </H2>
                {category.description && (
                  <p className="mt-2 max-w-lg font-body text-base italic text-brown-muted">
                    {category.description}
                  </p>
                )}
              </FadeInSection>

              <StaggerList className="mt-8 space-y-4">
                {category.items.map((item) => (
                  <StaggerItem key={item.name}>
                    <div className="group flex items-start justify-between gap-4 rounded-lg px-4 py-3 transition-colors hover:bg-cream-light">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display text-lg font-semibold text-brown">
                            {item.name}
                          </h3>
                          {item.tags
                            .filter((t) => !['signature', 'best-seller', 'populaire', 'fait maison', 'spécialité maison', 'premium', 'généreux', 'classique'].includes(t))
                            .length === 0 &&
                            item.tags.length > 0 && (
                              <div className="flex gap-1">
                                {item.tags.map((tag) => (
                                  <Badge key={tag} label={tag} />
                                ))}
                              </div>
                            )}
                        </div>
                        {item.description && (
                          <p className="mt-1 font-body text-sm font-light italic leading-relaxed text-brown-muted">
                            {item.description}
                          </p>
                        )}
                      </div>
                      {item.price !== null && (
                        <span className="font-display text-lg font-medium tabular-nums whitespace-nowrap text-terracotta">
                          {formatPrice(item.price)}
                        </span>
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerList>
            </section>
          ))}

          {/* Prix note */}
          {menu.notePrix && (
            <FadeInSection className="mt-16">
              <div className="mx-auto max-w-lg rounded-xl border border-terracotta/20 bg-terracotta/5 p-6 text-center">
                <p className="font-body text-sm italic leading-relaxed text-brown-muted">
                  {menu.notePrix}
                </p>
              </div>
            </FadeInSection>
          )}

          {/* CTA */}
          <FadeInSection className="mt-12 text-center">
            <p className="mb-4 font-body text-brown-muted">
              Envie de commander ? Appelez-nous directement.
            </p>
            <Button
              href="tel:+33145421344"
              variant="phone"
              size="lg"
              ariaLabel="Appeler Aux Brochettes au 01 45 42 13 44"
            >
              01 45 42 13 44
            </Button>
          </FadeInSection>
        </Container>
      </div>
    </>
  )
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
