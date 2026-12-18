import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, ProjectItem, SITE_URL } from '@/data/profile';

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PROFILE.name} — Software Engineer`,
        description: PROFILE.about,
        inLanguage: 'en-US',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PROFILE.name} — Software Engineer Portfolio`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PROFILE.name,
        givenName: PROFILE.firstName,
        familyName: PROFILE.lastName,
        alternateName: PROFILE.handle,
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.photoPath}`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        jobTitle: PROFILE.headline,
        description: PROFILE.about,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chattogram',
          addressCountry: 'BD',
        },
        sameAs: [
          PROFILE.links.github,
          PROFILE.links.linkedin,
          PROFILE.links.qbitkernels,
        ],
        worksFor: {
          '@type': 'Organization',
          name: EXPERIENCE[0].organization,
          url: EXPERIENCE[0].orgUrl,
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: EDUCATION.institution,
        },
        hasCredential: CERTIFICATIONS.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.title,
          credentialCategory: 'certificate',
          recognizedBy: {
            '@type': 'Organization',
            name: c.issuer,
          },
          url: c.verifyUrl,
        })),
        knowsAbout: [
          'Software Engineering',
          'Full-Stack Web Development',
          'Node.js',
          'React',
          'Next.js',
          'TypeScript',
          'Python',
          'Express.js',
          'Serverless Architecture',
          'Upstash Redis',
          'Supabase Realtime',
          'Chrome Extensions Manifest V3',
          'Natural Language Processing',
          'PyTorch',
          'XLM-RoBERTa',
          'Application Security',
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Featured Engineering Projects by Avishek Das',
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/projects/${project.slug}`,
          name: project.title,
        })),
      },
    ],
  };
}

export function buildProjectJsonLd(project: ProjectItem) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/#work` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
      {
        '@type': project.links.github ? 'SoftwareSourceCode' : 'CreativeWork',
        '@id': `${url}#work`,
        name: project.title,
        description: project.summary,
        url,
        author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: PROFILE.name, url: SITE_URL },
        datePublished: `${project.year}-01-01`,
        keywords: project.seoKeywords.join(', '),
        ...(project.links.github ? { codeRepository: project.links.github } : {}),
        ...(project.links.live ? { sameAs: project.links.live } : {}),
        programmingLanguage: project.stack,
      },
    ],
  };
}
