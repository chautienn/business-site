'use server'

import nodemailer from 'nodemailer'
import { SALON, SERVICE_CATEGORIES, formatDateLong, formatTime, getTimeSlots } from '@/lib/salon'

export type BookingInput = {
  categoryId: string
  services: string[]
  date: string
  time: string
  name: string
  email: string
  phone: string
  notes?: string
}

export type BookingResult =
  | { ok: true; emailDelivered: boolean; reminderScheduled: boolean }
  | { ok: false; error: string }

const SALON_TIME_ZONE = 'America/New_York'
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_DAYS_AHEAD = 60

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function timeZoneOffsetMs(at: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  )
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second)
  return asUtc - at.getTime()
}

function salonTimeToUtc(date: string, time: string) {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  const guess = Date.UTC(y, m - 1, d, hh, mm)
  return new Date(guess - timeZoneOffsetMs(new Date(guess), SALON_TIME_ZONE))
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;',
  )
}

function validate(raw: BookingInput): { data: BookingInput; appointmentAt: Date } | { error: string } {
  const category = SERVICE_CATEGORIES.find((c) => c.id === clean(raw?.categoryId, 40))
  if (!category) return { error: 'Please choose a service category.' }

  const allowed = new Set(category.items.map((i) => i.name))
  const services = Array.isArray(raw.services)
    ? [...new Set(raw.services.map((s) => clean(s, 80)))].filter((s) => allowed.has(s))
    : []
  if (services.length === 0 || services.length > 6) return { error: 'Please choose at least one treatment.' }

  const date = clean(raw.date, 10)
  const time = clean(raw.time, 5)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return { error: 'Please choose a valid date and time.' }
  }
  const [y, m, d] = date.split('-').map(Number)
  const dayOfWeek = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  if (!getTimeSlots(dayOfWeek).includes(time)) return { error: 'That time is outside our business hours.' }

  const appointmentAt = salonTimeToUtc(date, time)
  const now = Date.now()
  if (Number.isNaN(appointmentAt.getTime()) || appointmentAt.getTime() <= now) {
    return { error: 'Please choose a time in the future.' }
  }
  if (appointmentAt.getTime() - now > MAX_DAYS_AHEAD * DAY_MS) {
    return { error: `Appointments can be booked up to ${MAX_DAYS_AHEAD} days ahead.` }
  }

  const name = clean(raw.name, 100)
  const email = clean(raw.email, 254).toLowerCase()
  const phone = clean(raw.phone, 30)
  const notes = clean(raw.notes, 1000)
  if (name.length < 2) return { error: 'Please enter your full name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' }
  if (phone.replace(/\D/g, '').length < 10) return { error: 'Please enter a valid phone number.' }

  return {
    data: { categoryId: category.id, services, date, time, name, email, phone, notes },
    appointmentAt,
  }
}

function emailLayout(title: string, rows: [string, string][], intro: string) {
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 0;color:#5b6168;font-size:13px;width:120px;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 0;color:#1E242B;font-size:15px">${escapeHtml(value)}</td></tr>`,
    )
    .join('')
  return `<div style="background:#F8FAFC;padding:32px;font-family:Helvetica,Arial,sans-serif">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #E6D5B8;border-radius:12px;overflow:hidden">
    <div style="background:#132238;color:#F3E9D8;padding:24px 28px;font-family:Georgia,serif;font-size:24px">Relax Nails</div>
    <div style="padding:28px">
      <h1 style="margin:0 0 12px;font-family:Georgia,serif;font-weight:normal;color:#132238;font-size:26px">${escapeHtml(title)}</h1>
      <p style="margin:0 0 20px;color:#1E242B;line-height:1.6">${escapeHtml(intro)}</p>
      <table style="width:100%;border-collapse:collapse;border-top:1px solid #E6D5B8">${body}</table>
      <p style="margin:24px 0 0;color:#5b6168;font-size:13px;line-height:1.6">${escapeHtml(SALON.address)}<br/>${escapeHtml(SALON.parkingNote)}<br/>To reschedule, call ${escapeHtml(SALON.phoneDisplay)}.</p>
    </div>
  </div>
</div>`
}

async function sendEmail(payload: {
  to: string
  subject: string
  html: string
  replyTo?: string
}) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) throw new Error('Gmail SMTP is not configured.')

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from: `Relax Nails <${user}>`,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
    replyTo: payload.replyTo,
  })

  return true
}

export async function submitBooking(raw: BookingInput): Promise<BookingResult> {
  const result = validate(raw)
  if ('error' in result) return { ok: false, error: result.error }

  const { data, appointmentAt } = result
  const category = SERVICE_CATEGORIES.find((c) => c.id === data.categoryId)!
  const when = `${formatDateLong(data.date)} at ${formatTime(data.time)}`
  const rows: [string, string][] = [
    ['When', when],
    ['Category', category.title],
    ['Services', data.services.join(', ')],
    ['Technician', SALON.technician],
    ['Guest', data.name],
    ['Email', data.email],
    ['Phone', data.phone],
    ...(data.notes ? ([['Notes', data.notes]] as [string, string][]) : []),
  ]

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error('[booking] Gmail SMTP credentials are not set.')
    return {
      ok: false,
      error: 'Online booking email delivery is not configured yet. Please call the salon to book.',
    }
  }

  const [clientConfirm, salonNotify] = await Promise.allSettled([
    sendEmail({
      to: data.email,
      subject: `Your Relax Nails appointment — ${when}`,
      html: emailLayout('You are booked.', rows, `Thank you, ${data.name}. Kim looks forward to seeing you.`),
      replyTo: SALON.salonEmail,
    }),
    sendEmail({
      to: SALON.salonEmail,
      subject: `New booking: ${data.name} — ${when}`,
      html: emailLayout('New appointment request', rows, 'A new appointment was booked through the website.'),
      replyTo: data.email,
    }),
  ])

  const sent = (r: PromiseSettledResult<boolean>) => r.status === 'fulfilled' && r.value
  if (!sent(clientConfirm) || !sent(salonNotify)) {
    console.error('[booking] Required booking emails failed.', {
      customer: clientConfirm,
      salon: salonNotify,
    })
    return {
      ok: false,
      error: 'We could not send the booking confirmation. Please call the salon to confirm your appointment.',
    }
  }

  return {
    ok: true,
    emailDelivered: true,
    reminderScheduled: false,
  }
}
