/* ── Menu ── */
export interface MenuItem {
  name: string
  price: number | null
  tags: string[]
  description?: string
  note?: string
}

export interface MenuCategory {
  name: string
  description?: string
  items: MenuItem[]
}

export interface MenuData {
  currency: string
  priceRange: string
  budgetMoyen: { min: number; max: number }
  categories: MenuCategory[]
  notePrix?: string
}

/* ── Horaires ── */
export interface TimePeriod {
  open: string
  close: string
}

export interface DaySchedule {
  day: string
  periods: TimePeriod[]
  note?: string
}

export interface HorairesData {
  timezone: string
  schedule: DaySchedule[]
}

/* ── Restaurant ── */
export interface RestaurantAddress {
  street: string
  postalCode: string
  city: string
  country: string
  arrondissement: string
  quartier: string
}

export interface RestaurantGeo {
  latitude: number
  longitude: number
}

export interface RestaurantContact {
  phone: string
  phoneDisplay: string
  email: string
}

export interface RestaurantOwner {
  name: string
  title: string
}

export interface RestaurantLegal {
  siren: string
  siret: string
  tvaIntracommunautaire: string
  nafApe: string
  nafLabel: string
  dateCreation: string
}

export interface RestaurantAccess {
  metro: { station: string; ligne: string; distanceM: number }[]
  bus: { arret: string; lignes: string[] }[]
  parking: string
  directionsHumaines: string
  reperesLocaux: string[]
}

export interface RestaurantRatings {
  google: { score: number; count: string }
  restaurantGuru: { score: number; count: number }
  mapstr: { usersSaved: number; reviews: number }
}

export interface RestaurantServices {
  surPlace: boolean
  aEmporter: boolean
  livraison: boolean
  livraisonPlateformes: string[]
  terrasse: boolean
  evenementsPrives: boolean
  receptionsMariage: boolean
  reservation: boolean
  groupes: boolean
  animauxAcceptes: boolean
  accesHandicape: boolean
  enfantsBienvenus: boolean
}

export interface RestaurantPaiements {
  especes: boolean
  cheque: boolean
  visa: boolean
  mastercard: boolean
  carteDebit: boolean
  titresRestaurant: boolean
  titresRestaurantTypes: string[]
}

export interface Verbatim {
  text: string
  source: string
}

export interface RestaurantAvis {
  themesPositifs: string[]
  verbatims: Verbatim[]
}

export interface RestaurantData {
  name: string
  address: RestaurantAddress
  geo: RestaurantGeo
  contact: RestaurantContact
  owner: RestaurantOwner
  legal: RestaurantLegal
  access: RestaurantAccess
  ratings: RestaurantRatings
  services: RestaurantServices
  paiements: RestaurantPaiements
  avis: RestaurantAvis
  cuisineTags: string[]
  ambiance: string
  histoire: string
  anciennete: string
}
