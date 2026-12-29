export type SkillCategory = 'All' | 'AI' | 'Frontend' | 'Backend' | 'Tooling'

export interface SkillItem {
  name: string
  category: Exclude<SkillCategory, 'All'>
  level: string
  detail: string
}

export interface ProductItem {
  name: string
  description: string
  tag: string
  url: string
}

export interface ContactLink {
  label: string
  value: string
  href: string
  kind: 'email' | 'github' | 'linkedin' | 'x'
}

export interface ProfileData {
  brand: string
  headline: string
  role: string
  availability: string
  description: string[]
  highlights: Array<{ label: string; value: string }>
  navigation: Array<{ label: string; href: string }>
  skills: SkillItem[]
  products: ProductItem[]
  contacts: ContactLink[]
  location: string
}

export const profile: ProfileData = {
  brand: 'NFDL',
  headline: 'Building thoughtful software and practical AI experiences.',
  role: 'Developer & AI Builder',
  availability: 'Open to collaborations & new projects',
  description: [
    'Hi, I am NFDL. I design and build fast, reliable web applications with a strong focus on clarity, usability, and modern engineering.',
    'Alongside full-stack product development, I actively work with AI workflows, LLM integrations, and intelligent automation to turn complex ideas into practical tools.',
  ],
  highlights: [
    { label: 'Focus', value: 'Web & AI Systems' },
    { label: 'Approach', value: 'Minimal & Reliable' },
    { label: 'Status', value: 'Available' },
  ],
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Products', href: '#products' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    {
      name: 'LLM Integration',
      category: 'AI',
      level: 'Core',
      detail: 'Prompt design, structured outputs, tool calling, and API orchestration.',
    },
    {
      name: 'AI Agents & Workflows',
      category: 'AI',
      level: 'Core',
      detail: 'Multi-step automation pipelines, evaluation loops, and developer assistants.',
    },
    {
      name: 'Retrieval & Embeddings',
      category: 'AI',
      level: 'Working',
      detail: 'Semantic search, context chunking, and grounding responses in custom data.',
    },
    {
      name: 'TypeScript',
      category: 'Frontend',
      level: 'Core',
      detail: 'Type-safe application architecture, strict modeling, and clean interfaces.',
    },
    {
      name: 'React',
      category: 'Frontend',
      level: 'Core',
      detail: 'Component-driven UI, modern hooks, state management, and performance tuning.',
    },
    {
      name: 'Modern CSS',
      category: 'Frontend',
      level: 'Core',
      detail: 'Responsive layouts, fluid typography, custom properties, and accessible themes.',
    },
    {
      name: 'Node.js & APIs',
      category: 'Backend',
      level: 'Working',
      detail: 'REST services, request validation, authentication flows, and integrations.',
    },
    {
      name: 'Databases & Data',
      category: 'Backend',
      level: 'Working',
      detail: 'Relational schema design, indexing fundamentals, and query optimization.',
    },
    {
      name: 'Git, Vite & Nix',
      category: 'Tooling',
      level: 'Core',
      detail: 'Reproducible dev environments, fast bundling, linting, and clean commits.',
    },
  ],
  products: [
    {
      name: 'AI Workspace Kit',
      description: 'Modular toolkit for building prompt workflows and agent-assisted interfaces.',
      tag: 'AI Tool',
      url: 'https://github.com/nfdl',
    },
    {
      name: 'Web Profile Starter',
      description: 'Minimal, accessible portfolio template built with React, TypeScript, and Vite.',
      tag: 'Web App',
      url: 'https://github.com/nfdl',
    },
    {
      name: 'Notes & Snippets CLI',
      description: 'Fast keyboard-first utility for indexing engineering notes and code references.',
      tag: 'Utility',
      url: 'https://github.com/nfdl',
    },
  ],
  contacts: [
    {
      label: 'Email',
      value: 'hello@nfdl.dev',
      href: 'mailto:hello@nfdl.dev',
      kind: 'email',
    },
    {
      label: 'GitHub',
      value: 'github.com/nfdl',
      href: 'https://github.com/nfdl',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/nfdl',
      href: 'https://linkedin.com/in/nfdl',
      kind: 'linkedin',
    },
    {
      label: 'X',
      value: '@nfdl',
      href: 'https://x.com/nfdl',
      kind: 'x',
    },
  ],
  location: 'Digital & Remote',
}
