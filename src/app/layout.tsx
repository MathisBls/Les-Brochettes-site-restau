import type { Metadata } from 'next'
import { playfair, dmSans } from '@/lib/fonts'
import { Header } from '@/components/sections/Header'
import { Footer } from '@/components/sections/Footer'
import { EasterEggs } from '@/components/sections/EasterEggs'
import { generateRestaurantSchema } from '@/lib/seo/json-ld'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Aux Brochettes — Couscous & Grillades Maison | Paris 14e Pernety',
    template: '%s | Aux Brochettes — Paris 14e',
  },
  description:
    'Restaurant de couscous authentique et grillades au charbon à Paris 14e, quartier Pernety. Recettes familiales transmises de père en fils, portions généreuses, accueil chaleureux. Noté 4.7/5 sur Google.',
  keywords: [
    'couscous Paris 14',
    'couscous Pernety',
    'couscous Alésia',
    'restaurant oriental Paris 14',
    'grillades Paris 14',
    'brochettes agneau Paris',
    'meilleur couscous Paris',
    'restaurant marocain Paris 14',
    'couscous royal Paris',
  ],
  authors: [{ name: 'Aux Brochettes' }],
  creator: 'Aux Brochettes',
  metadataBase: new URL('https://auxbrochettes.fr'),
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://auxbrochettes.fr',
    siteName: 'Aux Brochettes',
    title: 'Aux Brochettes — Couscous & Grillades Maison | Paris 14e',
    description:
      'Couscous authentique, grillades au charbon, accueil chaleureux. Une adresse de quartier qu\'on se refile entre connaisseurs, au cœur du 14e arrondissement.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aux Brochettes — Couscous & Grillades | Paris 14e',
    description: 'Couscous authentique et grillades au charbon à Paris 14e. Noté 4.7/5.',
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'theme-color': '#F5F0E8',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const restaurantSchema = generateRestaurantSchema()

  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${dmSans.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-cream text-brown antialiased">
        <a href="#main-content" className="skip-to-content">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content" className="flex-1 pt-[72px]">
          {children}
        </main>
        <Footer />
        <EasterEggs />
      </body>
    </html>
  )
}
