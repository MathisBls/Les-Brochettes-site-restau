import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { H2 } from '@/components/ui/Typography'
import { FadeInSection } from '@/components/motion/FadeInSection'
import { StaggerList, StaggerItem } from '@/components/motion/StaggerList'
import { getRestaurant } from '@/lib/data'

export function Testimonials() {
  const restaurant = getRestaurant()
  const verbatims = restaurant.avis.verbatims.slice(0, 6)

  return (
    <section className="bg-sand/40 py-20 md:py-28" aria-labelledby="testimonials-title">
      <Container>
        <FadeInSection>
          <p className="text-center font-body text-sm font-medium uppercase tracking-[0.15em] text-terracotta">
            Ce qu&apos;ils en disent
          </p>
          <H2 id="testimonials-title" className="mt-3 text-center">
            Nos Clients Parlent
          </H2>
        </FadeInSection>

        <StaggerList className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {verbatims.map((avis, index) => (
            <StaggerItem key={index}>
              <Card hover className="flex h-full flex-col justify-between">
                <blockquote>
                  <QuoteIcon />
                  <p className="mt-3 font-body text-base leading-relaxed text-brown">
                    {avis.text}
                  </p>
                </blockquote>
                <p className="mt-4 font-body text-xs font-medium text-brown-muted/60">
                  — Avis {avis.source}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerList>

        <FadeInSection className="mt-10 text-center">
          <p className="font-body text-sm text-brown-muted">
            <span className="font-display text-lg font-semibold text-terracotta">4.7/5</span>
            {' '}sur Google — Plus de 100 avis
          </p>
        </FadeInSection>
      </Container>
    </section>
  )
}

function QuoteIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"
        fill="#C4724E"
        opacity="0.3"
      />
    </svg>
  )
}
