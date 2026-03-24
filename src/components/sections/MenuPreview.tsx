import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { H2 } from '@/components/ui/Typography'
import { Separator } from '@/components/ui/Separator'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { StaggerList, StaggerItem } from '@/components/motion/StaggerList'
import { getMenu, formatPrice } from '@/lib/data'

export function MenuPreview() {
  const menu = getMenu()

  // Sélectionner les plats signature/populaires
  const highlights = menu.categories
    .flatMap((cat) =>
      cat.items
        .filter((item) => item.tags.some((t) => ['signature', 'populaire', 'best-seller'].includes(t)))
        .map((item) => ({ ...item, category: cat.name }))
    )
    .slice(0, 4)

  return (
    <section className="py-20 md:py-28" aria-labelledby="menu-preview-title">
      <Container>
        <FadeInSection>
          <p className="text-center font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta">
            Notre Carte
          </p>
          <H2 id="menu-preview-title" className="mt-3 text-center">
            Les Incontournables
          </H2>
          <p className="mx-auto mt-4 max-w-lg text-center font-body text-brown-muted">
            Semoule roulée à la main, bouillon parfumé aux épices, viandes sélectionnées
            et grillées à la commande.
          </p>
        </FadeInSection>

        <StaggerList className="mt-14 grid gap-6 sm:grid-cols-2">
          {highlights.map((item) => (
            <StaggerItem key={item.name}>
              <div className="group flex h-full flex-col rounded-xl border border-sand/60 bg-cream-light p-6 shadow-[0_2px_8px_rgba(140,80,40,0.08)] transition-shadow duration-250 hover:shadow-[0_8px_32px_rgba(140,80,40,0.18)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-body text-xs font-medium uppercase tracking-wider text-brown-muted/60">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-brown">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="mt-2 font-body text-sm italic leading-relaxed text-brown-muted">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <Badge key={tag} label={tag} />
                      ))}
                    </div>
                  </div>
                  {item.price !== null && (
                    <span className="font-display text-xl font-medium tabular-nums text-terracotta">
                      {formatPrice(item.price)}
                    </span>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>

        <FadeInSection className="mt-12 text-center">
          <Button href="/carte" variant="secondary" size="lg">
            Découvrir la Carte Complète
          </Button>
        </FadeInSection>

        <Separator />
      </Container>
    </section>
  )
}
