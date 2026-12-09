import { BottomBar, Slide } from '@deckio/deck-engine'
import { Badge } from '@/components/ui/badge'
import BlurText from '@/components/ui/blur-text'
import { why } from '../data/content.js'
import styles from './WhySlide.module.css'

export default function WhySlide({ index, project }) {
  return (
    <Slide index={index} className={styles.slide}>
      <div className={`content-frame content-gutter ${styles.body}`}>
        <div className={styles.header}>
          <Badge variant="secondary">{why.eyebrow}</Badge>
          <BlurText
            text={why.title}
            className={styles.title}
            delay={60}
            animateBy="words"
            direction="top"
            stepDuration={0.4}
          />
        </div>

        <div className={styles.grid}>
          <div className={styles.assumptions}>
            <h3 className={styles.panelTitle}>{why.assumptionsTitle}</h3>
            <ul className={styles.list}>
              {why.assumptions.map((item) => (
                <li key={item}>
                  <span className={styles.check}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.risk}>{why.risk}</p>
          </div>

          <div className={styles.pillars}>
            {why.pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className={`${styles.pillar} tile ${pillar.tile}`}
                style={{ animationDelay: `${0.25 + i * 0.15}s` }}
              >
                <span className={styles.icon}>{pillar.icon}</span>
                <div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarText}>{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className={styles.footer}>{why.footer}</p>
      </div>
      <BottomBar text={project.title} />
    </Slide>
  )
}
