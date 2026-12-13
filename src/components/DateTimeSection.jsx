import { DATE_TEXT } from '../constants'
import ScrollReveal from './ScrollReveal'
import { SmallSprig } from './BotanicalDecor'

export default function DateTimeSection() {
  return (
    <section className="datetime">
      <ScrollReveal>
        <SmallSprig className="datetime__sprig datetime__sprig--left" />
        <SmallSprig className="datetime__sprig datetime__sprig--right" />

        <div className="datetime__inner">
          <p className="datetime__date">{DATE_TEXT.upper}</p>
          <p className="datetime__day">{DATE_TEXT.day}</p>
          <p className="datetime__time">{DATE_TEXT.time}</p>
        </div>
      </ScrollReveal>
    </section>
  )
}
