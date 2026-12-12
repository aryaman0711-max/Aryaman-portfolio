import siteContent from './site-content.json'

export type ProjectLayout = 'featured' | 'wide' | 'half'

export type Complexity = 'Moderate' | 'High' | 'Very High'

/** The six facets a project is presented through — a system, not a case-study card. */
export interface SystemProfile {
  problem: string
  system: string
  role: string
  complexity: Complexity
  solution: string
  impact: string
}

export interface Project {
  id: string
  number: string
  name: string
  tagline: string
  discipline: string
  year: string
  layout: ProjectLayout
  palette: [string, string]
  href?: string
  image?: string
  /** Internal case-study route — rendered as a router Link instead of a plain anchor. */
  internal?: boolean
  system: SystemProfile
}

// Actual data lives in site-content.json (edited through the /cms page).
export const projects = siteContent.projects as Project[]
