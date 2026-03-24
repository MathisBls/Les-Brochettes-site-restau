import menuData from '@/content/menu.json'
import horairesData from '@/content/horaires.json'
import restaurantData from '@/content/restaurant.json'
import type { MenuData, HorairesData, RestaurantData } from './types'

export function getMenu(): MenuData {
  return menuData as MenuData
}

export function getHoraires(): HorairesData {
  return horairesData as HorairesData
}

export function getRestaurant(): RestaurantData {
  return restaurantData as unknown as RestaurantData
}

export function formatPrice(price: number | null): string | null {
  if (price === null) return null
  if (Number.isInteger(price)) return `${price}€`
  return `${price.toFixed(2).replace('.', ',')}€`
}

export function getYearsSinceOpening(): number {
  const creationYear = parseInt(restaurantData.anciennete, 10)
  return new Date().getFullYear() - creationYear
}

export function isCurrentlyOpen(): boolean {
  const now = new Date()
  const parisTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Paris' }))

  const dayIndex = parisTime.getDay()
  const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
  const todayName = days[dayIndex]

  const todaySchedule = horairesData.schedule.find(s => s.day === todayName)
  if (!todaySchedule) return false

  const currentMinutes = parisTime.getHours() * 60 + parisTime.getMinutes()

  return todaySchedule.periods.some(period => {
    const [openH, openM] = period.open.split(':').map(Number)
    const [closeH, closeM] = period.close.split(':').map(Number)
    const openMinutes = openH * 60 + openM
    const closeMinutes = closeH * 60 + closeM
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes
  })
}

export function getTodaySchedule(): { periods: { open: string; close: string }[]; note?: string } | null {
  const now = new Date()
  const parisTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Paris' }))
  const dayIndex = parisTime.getDay()
  const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
  const todayName = days[dayIndex]

  const todaySchedule = horairesData.schedule.find(s => s.day === todayName)
  if (!todaySchedule) return null

  return { periods: todaySchedule.periods, note: todaySchedule.note }
}
