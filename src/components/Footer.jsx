import { COUPLE, DATE_TEXT } from '../constants'
import ScrollReveal from './ScrollReveal'
import { LeafCorner } from './BotanicalDecor'

export default function Footer() {
  return (
    <footer className="footer">
      <LeafCorner className="footer__leaf footer__leaf--tl" />
      <LeafCorner className="footer__leaf footer__leaf--br" flip />

      <ScrollReveal>
        <p className="footer__names">
          {COUPLE.bride} <span aria-hidden="true">♡</span> {COUPLE.groom}
        </p>
        <p className="footer__date">{DATE_TEXT.short}</p>
        <p className="footer__tagline">Sizinle daha güzel olacak.</p>
      </ScrollReveal>
    </footer>
  )
}
