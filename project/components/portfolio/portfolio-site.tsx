'use client'

import type { ComponentType } from 'react'
import { useState } from 'react'

import { CertificatesSection } from '@/components/portfolio/certificates-section'
import { EducationSection } from '@/components/portfolio/education-section'
import { InternshipSection } from '@/components/portfolio/internship-section'
import { OverviewSection } from '@/components/portfolio/overview-section'
import { ProfileSection } from '@/components/portfolio/profile-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SectionNav } from '@/components/portfolio/section-nav'
import { SiteHeader } from '@/components/portfolio/site-header'
import { SoftSkillsSection } from '@/components/portfolio/soft-skills-section'
import { TechnicalSkillsSection } from '@/components/portfolio/technical-skills-section'
import type { SectionId } from '@/lib/portfolio-data'

const sectionComponents: Record<SectionId, ComponentType> = {
  profile: ProfileSection,
  overview: OverviewSection,
  education: EducationSection,
  internship: InternshipSection,
  projects: ProjectsSection,
  technical: TechnicalSkillsSection,
  'soft-skills': SoftSkillsSection,
  certificates: CertificatesSection,
}

export function PortfolioSite() {
  const [activeSection, setActiveSection] = useState<SectionId>('profile')
  const ActiveSection = sectionComponents[activeSection]

  return (
    <>
      <SiteHeader />
      <SectionNav activeSection={activeSection} onSelect={setActiveSection} />
      <main id="main" className="mx-auto w-full max-w-5xl px-4 py-10 md:py-14">
        <ActiveSection />
      </main>
    </>
  )
}
