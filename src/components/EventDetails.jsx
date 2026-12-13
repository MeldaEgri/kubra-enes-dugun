
import { VENUE, DATE_TEXT } from '../constants'
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar'
import ScrollReveal from './ScrollReveal'

export default function EventDetails() {
  const handleMapsClick = () => {
    window.open(VENUE.mapsUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCalendarClick = () => {
    window.open(getGoogleCalendarUrl(), '_blank', 'noopener,noreferrer')
  }

  const handleIcsClick = () => {
    downloadIcsFile()
  }

  return (
<section id="mekan" className="event-details">      <ScrollReveal>
        <div className="event-card">
          <p className="event-card__label">Düğün Mekânı</p>

          <h2 className="event-card__venue">
            {VENUE.name}
          </h2>

          <div className="event-card__datetime">
            <p>{DATE_TEXT.long}</p>
            <p>{DATE_TEXT.time}</p>
          </div>

          {/* Google Maps */}
          <div className="event-map">
            <iframe
              src={VENUE.embedUrl}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title={`${VENUE.name} konumu`}
            />
          </div>

          <div className="event-card__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleMapsClick}
            >
              📍 Yol Tarifi Al
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleCalendarClick}
            >
              📅 Takvime Ekle
            </button>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={handleIcsClick}
            >
              Manuel Takvimine Ekle
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}

