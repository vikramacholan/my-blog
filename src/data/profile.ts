type Engagement = {
  client: string;
  focus: string;
  contribution: string;
  technologies: readonly string[];
  website?: string;
};

const engagements: readonly Engagement[] = [
  {
    client: 'Kimberly-Clark / Huggies',
    focus: 'Composable migration and Azure integration',
    contribution: 'Worked hands-on in .NET 8 and Next.js on the move from Sitecore XP/XM to XM Cloud. Designed the API gateway, decoupled publishing events, and tested multi-region disaster recovery.',
    technologies: ['XM Cloud', 'Azure API Management', 'Service Bus', 'Azure Front Door'],
    website: 'https://www.huggies.com/',
  },
  {
    client: 'DLA Piper',
    focus: 'Global digital experience platform',
    contribution: 'Led solution architecture for a global headless platform. Designed search and content discovery, and built publish-triggered revalidation, federated sign-in, and .NET directory services.',
    technologies: ['SitecoreAI / XM Cloud', 'Sitecore Search', 'Next.js', 'Vercel'],
    website: 'https://www.dlapiper.com/',
  },
  {
    client: 'Legrand AV',
    focus: 'Sitecore XP to XM Cloud migration',
    contribution: 'Led the move from Sitecore MVC to XM Cloud and Next.js, integrating GraphQL delivery and Sitecore Search while improving frontend performance and delivery practices.',
    technologies: ['XM Cloud', 'JSS', 'GraphQL', 'Vercel'],
    website: 'https://www.legrandav.com/',
  },
  {
    client: 'Bupa UK',
    focus: 'Headless modernization on Sitecore XP',
    contribution: 'Moved a quote module from MVC to JSS and Next.js while keeping it on Sitecore Managed Cloud. Worked on SXA, content serialization, deployment pipelines, and caching.',
    technologies: ['Sitecore XP', 'Next.js', 'Docker', 'Azure DevOps'],
  },
  {
    client: 'WSA Retail',
    focus: 'Greenfield Sitecore JSS platform',
    contribution: 'Designed a modular Sitecore JSS and Next.js solution on Azure PaaS, with Helix, content serialization, and repeatable infrastructure provisioning.',
    technologies: ['Sitecore XM', 'Next.js', 'Terraform', 'Azure DevOps'],
  },
  {
    client: 'Foodstuffs / AKQA',
    focus: 'Multi-tenant Sitecore platform',
    contribution: 'Designed a Sitecore XP platform on Azure to support multiple retail brands, with infrastructure and delivery pipelines automated through Terraform and Azure DevOps.',
    technologies: ['Sitecore XP', 'Azure PaaS', 'Terraform', 'Azure DevOps'],
  },
];

export const profile = {
  url: 'https://viklab.online',
  name: 'Vikramacholan Kandasamy',
  title: 'Sitecore Solution Architect',
  focus: 'SitecoreAI / XM Cloud, Azure & .NET',
  description: 'Hands-on Sitecore solution architect for XP to XM Cloud migrations, Next.js and Vercel delivery, and Azure integration. Open to direct contracts.',
  summary: 'I help partner teams move from Sitecore XP to XM Cloud, build headless experiences with Next.js, and connect them to the Azure and .NET systems their clients already rely on.',
  availability: 'Open to discussing direct contracts',
  location: 'Coimbatore, India (IST)',
  email: 'vikramacholan@viklab.online',
  linkedin: 'https://www.linkedin.com/in/vikramacholan/',
  resumePath: '/resume.pdf',
  stats: [
    { value: '9+', label: 'years in Sitecore' },
    { value: '10+', label: 'years in Azure' },
    { value: '20+', label: 'years in .NET and enterprise technology' },
  ],
  services: [
    {
      title: 'Plan and lead a Sitecore migration',
      description: 'Assess an existing XP or XM estate, map content and integrations, and design a phased path to SitecoreAI / XM Cloud. Work with delivery teams on the cutover, not just the architecture.',
      technologies: ['Sitecore XP/XM', 'XM Cloud', 'Experience Edge', 'Sitecore Search'],
    },
    {
      title: 'Build and stabilize headless delivery',
      description: 'Build the Next.js frontend and publishing workflow around it: GraphQL delivery, Vercel deployments, and targeted revalidation. Use SitecoreAI capabilities for search and discovery, with personalization and content intelligence in mind.',
      technologies: ['Next.js App Router', 'React', 'GraphQL', 'Vercel'],
    },
    {
      title: 'Design Azure and .NET integrations',
      description: 'Connect CMS events to downstream systems, secure APIs and sign-in, and modernize legacy workloads in manageable steps. Design for repeatable releases and recovery.',
      technologies: ['Azure API Management', 'Service Bus', 'Entra ID', '.NET', 'Terraform'],
    },
  ],
  impacts: [
    {
      title: 'About 25% lower Vercel hosting costs',
      description: 'Used targeted Next.js on-demand revalidation to refresh changed pages on an enterprise frontend.',
    },
    {
      title: 'Hundreds of stale 404s eliminated',
      description: 'Connected Sitecore publish events to Next.js revalidation so newly published content became reachable without manual checks.',
    },
  ],
  engagements,
  experience: [
    { employer: 'Altudo Consultancy', role: 'Sitecore Digital Solution Architect', period: 'Sep 2025 - Mar 2026' },
    { employer: 'Konnecting Tree', role: 'Technical Lead / Architect', period: 'Nov 2023 - May 2025' },
    { employer: 'HTC Global', role: 'Technical Architect', period: 'Sep 2023 - Jul 2024' },
    { employer: 'Trianz', role: 'Architect', period: 'Aug 2022 - Aug 2023' },
    { employer: 'Accenture', role: 'Senior Architect / Technical Lead', period: 'Nov 2016 - Aug 2022' },
    { employer: 'Cognizant Technology Solutions', role: 'Technical Lead / Senior Developer', period: 'Jul 2010 - Nov 2016' },
    { employer: 'AnjuSoft India', role: 'Software Engineer', period: 'May 2007 - Jul 2010' },
    { employer: 'Hewlett-Packard', role: 'Senior Developer', period: 'Apr 2006 - May 2007' },
  ],
  certifications: [
    'Microsoft Certified: Azure Solutions Architect',
    'Microsoft Certified: Azure Fundamentals',
    'Sitecore 9 Certified Developer',
  ],
  education: [
    'Master of Computer Applications, Bharathidasan University',
    'Bachelor of Computer Science, Bharathidasan University',
  ],
} as const;
