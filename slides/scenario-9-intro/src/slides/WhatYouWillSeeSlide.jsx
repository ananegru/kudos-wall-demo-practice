import { BottomBar, Slide } from '@deckio/deck-engine'
import { Badge } from '@/components/ui/badge'
import BlurText from '@/components/ui/blur-text'
import { whatYouWillSee } from '../data/content.js'
import styles from './WhatYouWillSeeSlide.module.css'

export default function WhatYouWillSeeSlide({ index, project }) {
  const { steps } = whatYouWillSee
  return (
    <Slide index={index} className={styles.slide}>
      <div className={`content-frame content-gutter ${styles.body}`}>
        <div className={styles.header}>
          <Badge variant="secondary">{whatYouWillSee.eyebrow}</Badge>
          <BlurText
            text={whatYouWillSee.title}
            className={styles.title}
            delay={60}
            animateBy="words"
            direction="top"
            stepDuration={0.4}
          />
        </div>

        <div className={styles.chain}>
          {steps.map((step, i) => (
            <div key={step.label} className={styles.cell}>
              <div className={`${styles.step} tile ${step.tile}`} style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
                <span className={styles.num}>{i + 1}</span>
                <span className={styles.icon}>{step.icon}</span>
                <h3 className={styles.label}>{step.label}</h3>
                <p className={styles.why}>{step.why}</p>
                <div className={styles.tech}>
                  {step.tech.map((t) => (
                    <span key={t} className={styles.pill}>{t}</span>
                  ))}
                </div>
              </div>
              {i < steps.length - 1 && <span className={styles.arrow}>→</span>}
            </div>
          ))}
        </div>

        <p className={styles.footer}>{whatYouWillSee.footer}</p>
      </div>
      <BottomBar text={project.title} />
    </Slide>
  )
}
