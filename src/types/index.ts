export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'mail'
}

export interface SiteConfig {
  brand: string
  tagline: string
  name: string
  title: string
  description: string
  email: string
  location: string
  availability: string
  url: string
  socials: SocialLink[]
  nav: NavItem[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  type: string
  summary: string
  bullets: string[]
}

export type ProjectStatus = 'In Development' | 'Completed' | 'Concept'


export interface ProjectTimelineItem {
  title: string
  description: string
  status: 'Completed' | 'In Progress' | 'Planned'
  date?: string
}

export interface ProjectDetail {
  slug: string
  overview: string
  problem: string
  objectives: string[]
  architecture?: string
  developmentTimeline: ProjectTimelineItem[]
  challenges: string[]
  outcomes: string[]
}


export interface Service {
  title: string
  description: string
  icon: 'pipeline' | 'analysis' | 'warehouse' | 'automation' | 'software' | 'web' | 'mobile'
}




export interface ProjectLinks {
  github?: string
  demo?: string
  caseStudy?: string
}

export interface Project {
  name: string
  tagline: string
  description: string
  status: ProjectStatus
  category: string
  tech: string[]
  image?: string
  links: ProjectLinks
  featured?: boolean
}
