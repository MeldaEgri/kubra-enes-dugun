import { COUPLE, DATE_TEXT, VENUE } from '../constants'

import { LeafCorner } from './BotanicalDecor'

export default function Hero() {
  return (
    <section className="hero">
      <LeafCorner className="hero__leaf hero__leaf--tl" />

      <LeafCorner
        className="hero__leaf hero__leaf--br"
        flip
      />

      <div className="hero__content">
        <p className="hero__eyebrow">Evleniyoruz</p>
        <div className="hero__names">
          <span className="hero__name hero__name--script">
            {COUPLE.bride}
          </span>

          <span className="hero__heart" aria-hidden="true">
            ♡
          </span>

          <span className="hero__name hero__name--script">
            {COUPLE.groom}
          </span>
        </div>

        <p className="hero__date">
          {DATE_TEXT.long}
        </p>

        <p className="hero__place">{VENUE.name} · Konya</p>
      </div>

      {/* SAYFANIN DEVAM ETTİĞİNİ GÖSTEREN YAZI */}
      <div className="hero-scroll">
        <span>Devam etmek için kaydırın</span>
        <span className="hero-scroll__arrow">↓</span>
      </div>
    </section>
  )
}