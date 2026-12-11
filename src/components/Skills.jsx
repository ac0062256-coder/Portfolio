import { FaJava } from 'react-icons/fa6'
import { BiLogoCss3 } from 'react-icons/bi'
import {
  SiApachemaven,
  SiGithub,
  SiGit,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJson,
  SiMysql,
  SiPostman,
  SiReact,
  SiSelenium,
  SiSpringboot,
} from 'react-icons/si'
import { TbApi, TbArrowUpRight, TbAutomation, TbBrandVscode, TbCodeDots, TbFileTypeXml, TbSql } from 'react-icons/tb'
import { whatIDoCards, whatIDoHighlights } from '../data/portfolio'
import Reveal from './Reveal'

const iconMap = {
  api: TbApi,
  css3: BiLogoCss3,
  git: SiGit,
  github: SiGithub,
  html5: SiHtml5,
  intellij: SiIntellijidea,
  java: FaJava,
  javascript: SiJavascript,
  json: SiJson,
  maven: SiApachemaven,
  mysql: SiMysql,
  playwright: TbAutomation,
  postman: SiPostman,
  react: SiReact,
  selenium: SiSelenium,
  springboot: SiSpringboot,
  sql: TbSql,
  vscode: TbBrandVscode,
  xml: TbFileTypeXml,
}

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <Reveal className="section__header skills__header">
        <span className="section__label">What I Do</span>
        <h2 className="section__title skills__title">Building software across automation, backend systems, and clean interfaces.</h2>
        <p className="section__lead skills__lead">
          Building enterprise automation solutions, scalable backend applications, and modern web experiences with Java, Spring Boot, Playwright, and React.
        </p>
      </Reveal>

      <div className="skills__panel">
        <Reveal className="skills__summary" delay={80}>
          <div className="skills__summary-copy">
            <span className="skills__summary-kicker">Software Engineering Focus</span>
            <p className="skills__summary-text">
              I work best where business workflows, reliable backend logic, and modern interface execution need to meet clean engineering discipline.
            </p>
          </div>
          <div className="skills__summary-tags">
            {whatIDoHighlights.map((item) => (
              <span key={item} className="skills__summary-tag">
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="skills__grid">
          {whatIDoCards.map((skill, index) => {
            const Icon = iconMap[skill.icon] || TbCodeDots

            return (
              <Reveal
                key={skill.name}
                className="tech-card"
                delay={120 + index * 35}
                as="article"
                style={{ '--tech-accent': skill.color }}
              >
                <div className="tech-card__top">
                  <span className="tech-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="tech-card__arrow" aria-hidden="true">
                    <TbArrowUpRight />
                  </span>
                </div>
                <div className="tech-card__meta">
                  <h3 className="tech-card__name">{skill.name}</h3>
                  <span className="tech-card__level">{skill.level}</span>
                </div>
                <p className="tech-card__description">{skill.description}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
