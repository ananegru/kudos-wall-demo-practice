import CoverSlide from './src/slides/CoverSlide.jsx'
import WhySlide from './src/slides/WhySlide.jsx'
import WhatYouWillSeeSlide from './src/slides/WhatYouWillSeeSlide.jsx'

export default {
  id: 'scenario-9-intro',
  title: 'Agentic AI Development with GitHub Copilot',
  subtitle: 'Adaptability through speed, with engineers in control',
  description: 'Intro slides for the Scenario 9 Feature Request Board demo',
  icon: '🐙',
  accent: '#3fb950',
  theme: 'shadcn',
  designSystem: 'shadcn',
  appearance: 'dark',
  aurora: {
    palette: 'github',
    colors: ['#8957e5', '#3fb950', '#58a6ff'],
  },
  order: 1,
  slides: [CoverSlide, WhySlide, WhatYouWillSeeSlide],
}
