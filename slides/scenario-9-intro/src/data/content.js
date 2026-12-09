// Edit the wording here. The slides read everything from this file.

export const presenter = {
  name: 'Ana Negru',
  role: '',
}

export const cover = {
  overline: 'Customer session',
  title: 'Agentic AI Development with GitHub Copilot',
  subtitle: 'Stay adaptable by moving fast. Give the system the right context, keep an eye on it, and let deterministic checks protect quality.',
  demo: 'Live demo: Add new feature to Kudos Wall',
}

export const why = {
  eyebrow: 'Why we are here',
  title: 'Lose the bottlenecks, not control',
  assumptionsTitle: 'What we heard in discovery',
  assumptions: [
    'Your teams already build on GitHub.',
    'The backlog grows faster than you can deliver it.',
    'Planning, handoffs and reviews are the bottleneck, not writing code.',
    'Any AI use must pass security and stay auditable.',
    'You need to adapt fast without lowering the bar.',
  ],
  risk: 'The risk: agentic output that looks done but is AI slop in disguise.',
  pillars: [
    {
      icon: '🧭',
      tile: 'tile-gh-blue',
      title: 'Right context in',
      text: 'Decisions, specs and issues tell agents what to build and why. Instructions and skills tell them how.',
    },
    {
      icon: '👀',
      tile: 'tile-gh-purple',
      title: 'Monitor the work',
      text: 'Every agent runs in its own session and branch. You see the status, the logs and the pull request.',
    },
    {
      icon: '🛡️',
      tile: 'tile-gh-green',
      title: 'Deterministic gates out',
      text: 'CI, CodeQL, secret scanning and rulesets apply the same bar to agents as to people.',
    },
  ],
  footer: 'Agents remove the bottlenecks. Engineers keep the decisions and the accountability.',
}

export const whatYouWillSee = {
  eyebrow: 'The next 15 minutes',
  title: 'One traceable chain, from decision to merge',
  steps: [
    {
      icon: '🗺️',
      tile: 'tile-gh-blue',
      label: 'Decide',
      why: 'Humans make the call',
      tech: ['Wayfinder skill', 'GitHub Issues'],
    },
    {
      icon: '📄',
      tile: 'tile-gh-blue',
      label: 'Spec',
      why: 'Intent lives in the repo',
      tech: ['Spec', 'to-spec skill'],
    },
    {
      icon: '🎫',
      tile: 'tile-gh-purple',
      label: 'Tickets',
      why: 'Small, agent-ready work',
      tech: ['to-tickets skill', 'Issue dependencies'],
    },
    {
      icon: '🤖',
      tile: 'tile-gh-purple',
      label: 'Agents',
      why: 'Parallel work, isolated',
      tech: ['Copilot cloud agent', 'Fleet', 'Auto model routing'],
    },
    {
      icon: '🔍',
      tile: 'tile-gh-orange',
      label: 'Review',
      why: 'You approve, not the agent',
      tech: ['Pull requests', 'Copilot code review'],
    },
    {
      icon: '🛡️',
      tile: 'tile-gh-green',
      label: 'Gates',
      why: 'Same bar for everyone',
      tech: ['Actions CI', 'CodeQL', 'Push protection', 'Rulesets'],
    },
  ],
  footer: 'Beyond the IDE: driven from the GitHub Copilot App, all of it recorded on GitHub.',
}
