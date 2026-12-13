// Davetiyedeki tüm bilgiler bu dosyadan değiştirilir.
const DATE = '2027-01-31'
const START = '19:00'
const END = '23:00'

export const WEDDING_DATE = new Date(`${DATE}T${START}:00+03:00`)

export const DATE_TEXT = {
  long: '31 Ocak 2027',
  upper: '31 OCAK 2027',
  day: 'PAZAR',
  short: '31.01.2027',
  time: START.replace(':', '.'),
}

export const COUPLE = {
  bride: 'Kübra',
  groom: 'Enes',
  brideFull: 'Kübra Gümüş',
  groomFull: 'Enes Karacığay',
}

export const VENUE = {
  name: 'Kral Kepçe',
  mapsUrl: 'https://maps.app.goo.gl/s1hz4PoSkGwSeohs8',
  embedUrl: 'https://maps.google.com/maps?q=37.8109373,32.4326444&hl=tr&z=15&output=embed',
}

export const FAMILIES = {
  bride: {
    title: 'Kübra Gümüş Ailesi',
    parents: 'Ayşe & Hasan',
    homeUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%87atalh%C3%B6y%C3%BCk%20Mahallesi%20Tepeo%C4%9Flu%20Sokak%20No%3A23/5%20Karatay%20Konya',
  },
  groom: {
    title: 'Enes Karacığay Ailesi',
    parents: 'Havva Hanım & Mehmet',
    homeUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%87atalh%C3%B6y%C3%BCk%20Mahallesi%20Tepeo%C4%9Flu%20Sokak%20No%3A23/5%20Karatay%20Konya',
  },
}

export const ASSETS = {
  music: `${import.meta.env.BASE_URL}assets/dugun-muzik.mp3`,
}
export const PHOTO_UPLOAD_URL = 'https://forms.gle/1niAJ4QzWAWFZcqa8'
export const INVITATION_TEXT = `Hayatımızın en güzel yolculuğuna birlikte çıkarken, mutluluğumuzu bizim için değerli olan sevdiklerimizle paylaşmak istiyoruz.

Bu özel günümüzde sizleri de aramızda görmekten büyük mutluluk duyacağız.`

export const CALENDAR_EVENT = {
  title: `${COUPLE.bride} & ${COUPLE.groom} - Düğün`,
  description: `${COUPLE.brideFull} & ${COUPLE.groomFull} düğün davetiyesi`,
  location: `${VENUE.name}, Konya`,
  start: `${DATE.replaceAll('-', '')}T${START.replace(':', '')}00`,
  end: `${DATE.replaceAll('-', '')}T${END.replace(':', '')}00`,
}
