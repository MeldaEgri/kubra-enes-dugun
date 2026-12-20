import { DATE_TEXT, PROGRAM } from '../constants'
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

          <ul className="program">
            {PROGRAM.map((item) => (
              <li key={item.label} className="program__item">
                <span className="program__time">{item.time}</span>
                <span className="program__label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  )
}