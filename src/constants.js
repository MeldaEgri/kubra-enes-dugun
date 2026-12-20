// Davetiyedeki tüm bilgiler bu dosyadan değiştirilir.
const DATE = '2027-01-31'
const START = '14:00'
const END = '19:00'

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
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.108082138241!2d32.4326444!3d37.8109373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d08118a39a02a1%3A0xc094395e7c51829a!2zS3JhbCBLZXDDp2UgRMO8xJ_DvG4gU2Fsb25sYXLEsQ!5e0!3m2!1str!2str!4v1797172632033!5m2!1str!2str',
}
export const PROGRAM = [
  { time: '13.15', label: 'Gelin Alma' },
  { time: DATE_TEXT.time, label: 'Düğün' },
]
export const FAMILIES = {
  bride: {  
    title: 'Kübra Gümüş Ailesi',
    parents: 'Emine & Hasan',
    homeUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%87atalh%C3%B6y%C3%BCk%20Mahallesi%20Tepeo%C4%9Flu%20Sokak%20No%3A23/5%20Karatay%20Konya',
  },
  groom: {
    title: 'Enes Karacığay Ailesi',
    parents: 'Havva Hanım & Mehmet',
    homeUrl: 'https://maps.app.goo.gl/akauhiyCDnyosvMV6',  },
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
