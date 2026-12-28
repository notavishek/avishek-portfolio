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
        description:
          'Avishek Das — Software Engineer & Co-Founder at QbitKernels building full-stack web platforms, secure Node.js microservices, Chrome MV3 systems, and applied NLP.',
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
        mainEntityOfPage: SITE_URL,
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${PROFILE.photoPath}`,
          caption: `${PROFILE.name} — ${PROFILE.headline}`,
        },
        email: `mailto:${PROFILE.email}`,
        jobTitle: PROFILE.headline,
        description: PROFILE.about,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chattogram',
          addressCountry: 'BD',
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Chattogram, Bangladesh',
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
          url: 'https://www.iiuc.ac.bd/',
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
          'PostgreSQL',
          'Serverless Architecture',
          'Upstash Redis',
          'Docker',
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
        name: 'Selected Engineering Projects by Avishek Das',
        numberOfItems: PROJECTS.length,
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

export function buildCvJsonLd() {
  const url = `${SITE_URL}/cv`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'CV / Resume', item: url },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `CV / Resume — ${PROFILE.name}`,
        description: `Software Engineer CV and downloadable PDF resume for ${PROFILE.name}.`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'DigitalDocument',
        name: `${PROFILE.name} — Software Engineer CV (PDF)`,
        url: `${SITE_URL}${PROFILE.cvPath}`,
        encodingFormat: 'application/pdf',
        author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: PROFILE.name, url: SITE_URL },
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
        '@type': project.links.github ? 'SoftwareSourceCode' : 'WebApplication',
        '@id': `${url}#work`,
        name: project.title,
        description: project.summary,
        url,
        author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: PROFILE.name, url: SITE_URL },
        datePublished: `${project.year}-01-01`,
        keywords: project.seoKeywords.join(', '),
        ...(project.links.github ? { codeRepository: project.links.github } : {}),
        ...(project.links.live ? { sameAs: project.links.live } : {}),
        ...(project.links.github
          ? { programmingLanguage: project.stack }
          : { applicationCategory: 'WebApplication', operatingSystem: 'Any' }),
      },
    ],
  };
}
