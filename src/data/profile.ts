type Engagement = {
  client: string;
  focus: string;
  contribution: string;
  technologies: readonly string[];
  caseStudyOnRequest?: boolean;
};

type EngagementModel = {
  title: string;
  meta: string;
  description: string;
  idealFor: string;
};

type Experience = {
  employer: string;
  role: string;
  period: string;
  type?: string;
};

// Client names are intentionally anonymized to respect client and subcontractor NDAs.
const engagements: readonly Engagement[] = [
  {
    client: 'Global Consumer Goods Brand',
    focus: 'Composable migration and Azure integration',
    contribution: 'Worked hands-on in .NET 8 and Next.js on the move from Sitecore XP/XM to XM Cloud. Designed the API gateway, decoupled publishing events, and validated multi-region disaster recovery.',
    technologies: ['XM Cloud', 'Azure API Management', 'Service Bus', 'Azure Front Door'],
    caseStudyOnRequest: true,
  },
  {
    client: 'Global Law Firm',
    focus: 'Global digital experience platform',
    contribution: 'Led solution architecture for a global headless platform. Designed search and content discovery, and built publish-triggered revalidation, federated sign-in, and .NET directory services.',
    technologies: ['SitecoreAI / XM Cloud', 'Sitecore Search', 'Next.js', 'Vercel'],
    caseStudyOnRequest: true,
  },
  {
    client: 'Commercial AV & Electronics Manufacturer',
    focus: 'Sitecore XP to XM Cloud migration',
    contribution: 'Led the move from Sitecore MVC to XM Cloud and Next.js, integrating GraphQL delivery and Sitecore Search while improving frontend performance and delivery practices.',
    technologies: ['XM Cloud', 'JSS', 'GraphQL', 'Vercel'],
    caseStudyOnRequest: true,
  },
  {
    client: 'UK Healthcare & Insurance Provider',
    focus: 'Headless modernization on Sitecore XP',
    contribution: 'Moved a quote module from MVC to JSS and Next.js while keeping it on Sitecore Managed Cloud. Worked on SXA, content serialization, deployment pipelines, and caching.',
    technologies: ['Sitecore XP', 'Next.js', 'Docker', 'Azure DevOps'],
  },
  {
    client: 'Multi-Market Retail Group',
    focus: 'Greenfield Sitecore JSS platform',
    contribution: 'Designed a modular Sitecore JSS and Next.js solution on Azure PaaS, with Helix, content serialization, and repeatable infrastructure provisioning.',
    technologies: ['Sitecore XM', 'Next.js', 'Terraform', 'Azure DevOps'],
  },
  {
    client: 'Multi-Brand Grocery Retailer',
    focus: 'Multi-tenant Sitecore platform',
    contribution: 'Designed a Sitecore XP platform on Azure to support multiple retail brands, with infrastructure and delivery pipelines automated through Terraform and Azure DevOps.',
    technologies: ['Sitecore XP', 'Azure PaaS', 'Terraform', 'Azure DevOps'],
  },
];

const engagementModels: readonly EngagementModel[] = [
  {
    title: 'Architecture Audit & Migration Blueprint',
    meta: 'Fixed scope · 1–2 weeks',
    description: 'Review an existing XP/XM estate, custom modules, and Azure integrations before you commit to an estimate. Deliver a phased roadmap covering XP 10.4 / 10.5 upgrades, SitecoreAI / XM Cloud replatforming, or JSS-to-Content SDK and Page builder readiness.',
    idealFor: 'Discovery phases, RFP architecture validation, and upgrade scoping',
  },
  {
    title: 'Embedded Delivery Architect',
    meta: 'Sprint-based · 20–40 hrs/week',
    description: 'Join your engineering team as hands-on overflow capacity alongside your internal leads. Own solution design, PR reviews, Next.js and .NET builds, Sitecore publishing workflows, and Azure integration delivery.',
    idealFor: 'Multi-sprint agency builds with a senior bench gap',
  },
  {
    title: 'Rescue & Cutover Advisory',
    meta: 'Milestone-based · Short-term',
    description: 'Step in to unblock stalled headless builds, fix publish-to-frontend caching and stale 404s, decouple fragile CMS event pipelines with Azure Service Bus and API Management, or lead production cutover and DR readiness checks.',
    idealFor: 'At-risk launches, Vercel cost overruns, and go-live stabilization',
  },
];

const experience: readonly Experience[] = [
  { employer: 'viklab.online', role: 'Independent Sitecore Architect', period: 'Mar 2026 - Present' },
  { employer: 'Altudo Consultancy', role: 'Sitecore Digital Solution Architect', period: 'Sep 2025 - Mar 2026' },
  { employer: 'Konnecting Tree', role: 'Technical Lead / Architect', period: 'Nov 2023 - May 2025', type: 'Contract / Advisory' },
  { employer: 'HTC Global', role: 'Technical Architect', period: 'Sep 2023 - Jul 2024' },
  { employer: 'Trianz', role: 'Architect', period: 'Aug 2022 - Aug 2023' },
  { employer: 'Accenture', role: 'Senior Architect / Technical Lead', period: 'Nov 2016 - Aug 2022' },
  { employer: 'Cognizant Technology Solutions', role: 'Technical Lead / Senior Developer', period: 'Jul 2010 - Nov 2016' },
  { employer: 'AnjuSoft India', role: 'Software Engineer', period: 'May 2007 - Jul 2010' },
  { employer: 'Hewlett-Packard', role: 'Senior Developer', period: 'Apr 2006 - May 2007' },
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
  workingTerms: [
    'Daily overlap with UK/EU & US East morning',
    'B2B / C2C invoicing',
    'Available for Q1 2027 engagements',
  ],
  email: 'vikram@viklab.online',
  bookingUrl: 'https://cal.com/vikramacholan-kandasamy-cioi0v/30min',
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
      description: 'Assess an existing XP or XM estate, run custom module compatibility checks for XP 10.4 / 10.5 upgrades, map content and integrations, and design a phased path to SitecoreAI / XM Cloud. Work with delivery teams on the cutover, not just the architecture.',
      technologies: ['XP 10.4 / 10.5 upgrades', 'SitecoreAI / XM Cloud', 'Experience Edge', 'Sitecore Search'],
    },
    {
      title: 'Build and stabilize headless delivery',
      description: 'Build the Next.js frontend and publishing workflow around it: GraphQL delivery, Vercel deployments, targeted revalidation, and JSS-to-Content SDK upgrades. Use SitecoreAI capabilities for search and discovery, and Sitecore Personalize / CDP for personalization.',
      technologies: ['Content SDK', 'Next.js App Router', 'React', 'GraphQL', 'Vercel', 'Sitecore Personalize / CDP'],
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
  engagementModels,
  engagements,
  experience,
  certifications: [
    'Microsoft Certified: Azure Solutions Architect Expert (active)',
    'Microsoft Certified: Azure Fundamentals',
    'Sitecore 9 Certified Developer (XM Cloud / SitecoreAI cert in progress)',
  ],
  education: [
    'Master of Computer Applications, Bharathidasan University',
    'Bachelor of Computer Science, Bharathidasan University',
  ],
} as const;
