import { getRestaurant, getHoraires, getMenu } from '@/lib/data'

export function generateRestaurantSchema() {
  const r = getRestaurant()
  const h = getHoraires()

  const dayMap: Record<string, string> = {
    Lundi: 'Monday',
    Mardi: 'Tuesday',
    Mercredi: 'Wednesday',
    Jeudi: 'Thursday',
    Vendredi: 'Friday',
    Samedi: 'Saturday',
    Dimanche: 'Sunday',
  }

  const openingHours = h.schedule.flatMap((day) =>
    day.periods.map((period) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayMap[day.day],
      opens: period.open,
      closes: period.close,
    }))
  )

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: r.name,
    description: `Restaurant de couscous, grillades et cuisine orientale authentique à ${r.address.city} ${r.address.arrondissement}. ${r.ambiance}`,
    url: 'https://auxbrochettes.fr',
    telephone: r.contact.phone,
    email: r.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: r.address.street,
      addressLocality: r.address.city,
      postalCode: r.address.postalCode,
      addressCountry: r.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: r.geo.latitude,
      longitude: r.geo.longitude,
    },
    servesCuisine: r.cuisineTags,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card, Debit Card',
    openingHoursSpecification: openingHours,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: r.ratings.google.score.toString(),
      reviewCount: r.ratings.google.count,
      bestRating: '5',
    },
    hasMenu: {
      '@type': 'Menu',
      url: 'https://auxbrochettes.fr/carte',
    },
    acceptsReservations: r.services.reservation,
    amenityFeature: [
      ...(r.services.terrasse ? [{ '@type': 'LocationFeatureSpecification', name: 'Terrasse', value: true }] : []),
      ...(r.services.accesHandicape ? [{ '@type': 'LocationFeatureSpecification', name: 'Accès handicapé', value: true }] : []),
    ],
  }
}

export function generateMenuSchema() {
  const menu = getMenu()

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'La Carte — Aux Brochettes',
    description: 'Couscous maison, tajines, grillades et brochettes',
    hasMenuSection: menu.categories.map((cat) => ({
      '@type': 'MenuSection',
      name: cat.name,
      description: cat.description ?? undefined,
      hasMenuItem: cat.items.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        description: item.description ?? undefined,
        ...(item.price !== null
          ? {
              offers: {
                '@type': 'Offer',
                price: item.price.toString(),
                priceCurrency: 'EUR',
              },
            }
          : {}),
      })),
    })),
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
