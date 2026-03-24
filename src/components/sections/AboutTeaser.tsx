import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { H2 } from '@/components/ui/Typography'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { Separator } from '@/components/ui/Separator'

export function AboutTeaser() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="about-teaser-title">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <FadeInSection>
            <p className="font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta">
              Notre Histoire
            </p>
            <H2 id="about-teaser-title" className="mt-3">
              De Père en Fils
            </H2>
            <p className="mt-6 font-body text-lg leading-relaxed text-brown-muted">
              Le père a posé les premières brochettes sur le gril.
              Le fils Hakim a pris la relève avec la même exigence :
              des produits frais, des recettes transmises, et un accueil comme à la maison.
              Ici, le chef travaille seul en cuisine pendant que le patron
              accueille chaque client avec le sourire.
            </p>
            <p className="mt-4 font-body text-base italic text-brown-muted/70">
              &laquo; On a connu papa, aujourd&apos;hui c&apos;est le fils. &raquo;
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2} className="mt-10">
            <Button href="/histoire" variant="secondary" size="md">
              Découvrir Notre Histoire
            </Button>
          </FadeInSection>
        </div>

        <Separator />
      </Container>
    </section>
  )
}
