import { achievements } from '../data/portfolio'
import { TbArrowUpRight } from 'react-icons/tb'
import Reveal from './Reveal'

export default function Achievements() {
  return (
    <section className="section achievements" id="achievements">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">Achievements</span>
          <h2 className="section__title">Signals that make the portfolio easier to trust.</h2>
        </div>
        <p className="section__lead">
          Quantified outcomes, certification proof points, and automation depth surfaced in a format that recruiters can scan quickly.
        </p>
      </Reveal>

      <div className="achievements__grid">
        {achievements.map((item, index) => (
          <Reveal key={item.title} className="achievement-card" delay={index * 70}>
            <div className="achievement-card__top">
              <span className="achievement-card__value">{item.value}</span>
              <span className="achievement-card__arrow" aria-hidden="true">
                <TbArrowUpRight />
              </span>
            </div>
            <h3 className="achievement-card__title">{item.title}</h3>
            <p className="achievement-card__description">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
