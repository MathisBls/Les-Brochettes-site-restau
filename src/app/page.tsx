import { Hero } from '@/components/sections/Hero'
import { MenuPreview } from '@/components/sections/MenuPreview'
import { Testimonials } from '@/components/sections/Testimonials'
import { AboutTeaser } from '@/components/sections/AboutTeaser'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuPreview />
      <Testimonials />
      <AboutTeaser />
    </>
  )
}
