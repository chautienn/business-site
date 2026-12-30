export const SALON = {
  name: 'Relax Nails',
  fullName: 'Relax Nails of Lexington, SC',
  phoneDisplay: '803-869-3961',
  phoneHref: 'tel:+18038693961',
  addressLine1: '109 Old Chapin Rd, Ste #O',
  addressLine2: 'Lexington, SC 29072',
  address: '109 Old Chapin Rd, Ste #O, Lexington, SC 29072',
  parkingNote: 'Located next to Tokyo Grill.',
  salonEmail: 'relaxnails5@gmail.com',
  technician: 'Kim',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Relax+Nails+109+Old+Chapin+Rd+Lexington+SC+29072',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=109%20Old%20Chapin%20Rd%2C%20Lexington%2C%20SC%2029072&z=16&output=embed',
  googleReviewUrl:
    'https://www.google.com/maps/place/Relax+Nails/@33.9869708,-81.2488442,16z/data=!3m1!4b1!4m6!3m5!1s0x88f897a72f842441:0x30233fa30cd046c9!8m2!3d33.9869664!4d-81.2462746!16s%2Fg%2F11w3mszhl3',
  copyright: 'Copyright © Relax Nails of Lexington, SC',
} as const

export const HOURS = [
  { label: 'Mon – Sat', value: '9:00 AM – 7:00 PM' },
  { label: 'Sun', value: '12:00 PM – 5:00 PM' },
] as const

export type TabId = 'about' | 'services' | 'gallery' | 'booking' | 'policy' | 'contact'

export const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'booking', label: 'Booking' },
  { id: 'policy', label: 'Policy' },
  { id: 'contact', label: 'Contact' },
]

export function isTabId(value: string): value is TabId {
  return NAV_ITEMS.some((item) => item.id === value)
}

export type ServiceItem = {
  name: string
  price: string
  note?: string
}

export type ServiceCategory = {
  id: string
  title: string
  summary: string
  imageLabel: string
  items: ServiceItem[]
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'enhancements',
    title: 'Nail Enhancements',
    summary:
      'Custom-shaped, long-wearing sets sculpted with precision. Expect a thoughtful consultation on length, shape, and finish before Kim begins.',
    imageLabel: 'Enhancements',
    items: [
      { name: 'Acrylic Full Set', price: '$45+', note: 'Includes shaping & regular polish' },
      { name: 'Acrylic Fill', price: '$35+', note: 'Recommended every 2–3 weeks' },
      { name: 'Gel-X Full Set', price: '$55+', note: 'Soft gel extensions, lightweight wear' },
      { name: 'Dip Powder', price: '$45+', note: 'Add tips for $5' },
      { name: 'Pink & White Full Set', price: '$60+' },
      { name: 'Pink & White Fill', price: '$45+' },
      { name: 'Ombré Full Set', price: '$55+' },
      { name: 'Nail Repair', price: '$5+', note: 'Per nail' },
    ],
  },
  {
    id: 'manicures',
    title: 'Manicures',
    summary:
      'An unhurried ritual of shaping, cuticle care, and hydration, finished with a soothing hand massage and flawless polish.',
    imageLabel: 'Manicure',
    items: [
      { name: 'Classic Manicure', price: '$22', note: 'Shape, cuticle care, massage & polish' },
      { name: 'Gel Manicure', price: '$35', note: 'Chip-resistant shine for up to 3 weeks' },
      { name: 'Deluxe Spa Manicure', price: '$38', note: 'Adds sugar scrub, mask & warm towel' },
      { name: 'Gel Polish Change', price: '$25' },
      { name: 'Regular Polish Change', price: '$12' },
      { name: 'French Tip', price: '+$5', note: 'Add-on to any manicure' },
    ],
  },
  {
    id: 'pedicures',
    title: 'Pedicures',
    summary:
      'Sink into our noiseless, pipeless spa chairs for a deeply restorative soak, gentle exfoliation, warm towel wrap, and relaxing massage.',
    imageLabel: 'Spa Pedicure',
    items: [
      { name: 'Classic Spa Pedicure', price: '$35', note: 'Soak, nail care, massage & polish' },
      { name: 'Deluxe Pedicure', price: '$45', note: 'Adds sugar scrub & hydrating mask' },
      { name: 'Signature Relax Pedicure', price: '$55', note: 'Extended massage, paraffin & warm towels' },
      { name: 'Hot Stone Pedicure', price: '$65', note: 'Heated stone massage for deep relief' },
      { name: 'Gel Polish Upgrade', price: '+$15', note: 'Add-on to any pedicure' },
      { name: 'Polish Change (Toes)', price: '$15' },
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing',
    summary:
      'Gentle, efficient waxing using quality soft wax, followed by a calming finish to soothe the skin.',
    imageLabel: 'Waxing',
    items: [
      { name: 'Eyebrow', price: '$12' },
      { name: 'Lip', price: '$8' },
      { name: 'Chin', price: '$10' },
      { name: 'Full Face', price: '$40' },
      { name: 'Underarm', price: '$20' },
      { name: 'Half Leg', price: '$35' },
      { name: 'Full Leg', price: '$55' },
    ],
  },
  {
    id: 'lashes',
    title: 'Eyelash Extensions',
    summary:
      'Rest with your eyes closed while lashes are applied one by one, customized to flatter your natural shape and desired fullness.',
    imageLabel: 'Lashes',
    items: [
      { name: 'Classic Full Set', price: '$120', note: 'One extension per natural lash' },
      { name: 'Hybrid Full Set', price: '$140', note: 'Blend of classic & volume' },
      { name: 'Volume Full Set', price: '$160', note: 'Soft, fluffy fans for fullness' },
      { name: 'Classic Fill', price: '$55', note: 'Within 2–3 weeks' },
      { name: 'Volume Fill', price: '$70', note: 'Within 2–3 weeks' },
      { name: 'Lash Removal', price: '$25' },
    ],
  },
  {
    id: 'kids',
    title: 'Kids Services',
    summary:
      'Gentle, age-appropriate pampering for little ones 12 and under, with kid-friendly polish colors and plenty of patience.',
    imageLabel: 'Kids',
    items: [
      { name: 'Kids Manicure', price: '$15', note: 'Ages 12 & under' },
      { name: 'Kids Pedicure', price: '$25', note: 'Ages 12 & under' },
      { name: 'Kids Mani & Pedi Combo', price: '$35' },
      { name: 'Kids Polish Change', price: '$8' },
      { name: 'Nail Art', price: '+$5', note: 'Two accent nails' },
    ],
  },
]

export function getHoursForDay(dayOfWeek: number) {
  return dayOfWeek === 0 ? { open: 12, close: 17 } : { open: 9, close: 19 }
}

/** Appointment start times every 30 minutes, ending one hour before close. */
export function getTimeSlots(dayOfWeek: number): string[] {
  const { open, close } = getHoursForDay(dayOfWeek)
  const slots: string[] = []
  for (let minutes = open * 60; minutes <= (close - 1) * 60; minutes += 30) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }
  return slots
}

export function formatTime(slot: string) {
  const [h, m] = slot.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

export function formatDateLong(isoDate: string) {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
