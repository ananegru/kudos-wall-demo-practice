import { BottomBar, Slide } from '@deckio/deck-engine'
import { Badge } from '@/components/ui/badge'
import BlurText from '@/components/ui/blur-text'
import ShinyText from '@/components/ui/shiny-text'
import octocat from '../data/github-octocat.svg'
import copilotMascot from '../data/copilot-mascot.png'
import { cover, presenter } from '../data/content.js'
import styles from './CoverSlide.module.css'

export default function CoverSlide({ index, project }) {
  return (
    <Slide index={index} className={styles.slide}>
      <div className={`content-frame content-gutter ${styles.content}`}>
        <div className={styles.layout}>
          <div className={styles.main}>
            <Badge variant="outline" className={styles.overline}>
              <ShinyText text={cover.overline} speed={3} color="currentColor" shineColor="var(--accent)" />
            </Badge>
            <BlurText
              text={cover.title}
              className={styles.title}
              delay={120}
              animateBy="words"
              direction="top"
              stepDuration={0.5}
            />
            <BlurText
              text={cover.subtitle}
              className={styles.subtitle}
              delay={40}
              animateBy="words"
              direction="bottom"
              stepDuration={0.4}
            />
            <div className={styles.demo}>
              <span className={styles.dot} />
              {cover.demo}
            </div>
          </div>

          <div className={styles.aside}>
            <div className={styles.window}>
              <div className={styles.chrome}>
                <span /><span /><span />
              </div>
              <div className={styles.windowBody}>
                <img src={octocat} alt="GitHub" className={styles.octocat} />
                <img src={copilotMascot} alt="GitHub Copilot" className={styles.mascot} />
              </div>
            </div>
            <div className={styles.presenter}>
              <span className={styles.name}>{presenter.name}</span>
              {presenter.role && <span className={styles.role}>{presenter.role}</span>}
            </div>
          </div>
        </div>
      </div>
      <BottomBar text={project.title} />
    </Slide>
  )
}
