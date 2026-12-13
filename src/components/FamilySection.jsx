import { FAMILIES } from '../constants'

import ScrollReveal from './ScrollReveal'

import { LeafDivider } from './BotanicalDecor'

export default function FamilySection() {
  return (
    <section id="aileler" className="families">
      <ScrollReveal>

        <h2 className="families__title">Ailelerimiz</h2>

        <LeafDivider />

        <div className="families__grid">

          {/* GELİN TARAFI */}
          <div className="families__card">
            <h3 className="families__family-name">
              {FAMILIES.bride.title}
            </h3>

            <p className="families__parents">
              {FAMILIES.bride.parents.split(' & ')[0]}
              <span className="families__amp">&amp;</span>
              {FAMILIES.bride.parents.split(' & ')[1]}
            </p>

            <a
              href={FAMILIES.bride.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="family-direction"
            >
              📍 Gelin evine yol tarifi
            </a>
          </div>

          <div
            className="families__divider"
            aria-hidden="true"
          />

          {/* DAMAT TARAFI */}
          <div className="families__card">
            <h3 className="families__family-name">
              {FAMILIES.groom.title}
            </h3>

            <p className="families__parents">
              {FAMILIES.groom.parents.split(' & ')[0]}
              <span className="families__amp">&amp;</span>
              {FAMILIES.groom.parents.split(' & ')[1]}
            </p>

            <a
              href={FAMILIES.groom.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="family-direction"
            >
              📍 Damat evine yol tarifi
            </a>
          </div>

        </div>

      </ScrollReveal>
    </section>
  )
}