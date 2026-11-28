export type OfferingCategory =
  | 'guides'
  | 'huddle'
  | 'coaching'
  | 'master-class'
  | 'consulting';

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
}

export interface Offering {
  id: string;
  name: string;
  category: OfferingCategory;
  tagline: string;
  description: string;
  idealFor: string;
  outcomes: string[];
  valueProp: string;
  format: string;
  priceNote?: string;
  pricing: PricingTier[];
}

export type CategoryAccent = 'indigo' | 'emerald' | 'amber' | 'purple' | 'teal';

export interface CategoryInfo {
  slug: OfferingCategory;
  name: string;
  shortName: string;
  description: string;
  audience: string;
  accent: CategoryAccent;
  icon: string;
}

export const categories: CategoryInfo[] = [
  {
    slug: 'guides',
    name: 'Guides',
    shortName: 'Guides',
    description:
      'Comprehensive, practitioner-built guides that walk you through the critical documents every PM needs — step by step.',
    audience: 'New to mid-level PMs, team leads, and BAs transitioning to PM',
    accent: 'indigo',
    icon: 'book',
  },
  {
    slug: 'huddle',
    name: 'Huddle',
    shortName: 'Huddle',
    description:
      'Community-driven learning experiences — webinars, expert-led sessions, and professional recognition that keep you connected and growing.',
    audience: 'PM professionals at all levels',
    accent: 'emerald',
    icon: 'users',
  },
  {
    slug: 'coaching',
    name: 'Coaching & Mentoring',
    shortName: 'Coaching',
    description:
      'Personalized coaching programs for career transitions, skill-building, and professional growth — led by practitioners who\u2019ve walked the path.',
    audience: 'Professionals in career transition or leveling up',
    accent: 'amber',
    icon: 'heart',
  },
  {
    slug: 'master-class',
    name: 'Master Class',
    shortName: 'Master Class',
    description:
      'Intensive, career-defining sessions designed for professionals ready to level up — from PM to Senior PM to Program Manager and beyond.',
    audience: 'Mid-level to senior PMs preparing for the next level',
    accent: 'purple',
    icon: 'award',
  },
  {
    slug: 'consulting',
    name: 'Consulting',
    shortName: 'Consulting',
    description:
      'Full-service consulting for organizations building, scaling, or outsourcing project management and PMO capabilities.',
    audience: 'Organizations launching, scaling, or outsourcing PM/PMO functions',
    accent: 'teal',
    icon: 'briefcase',
  },
];

export const categoryHref = (slug: OfferingCategory) =>
  `/project-excellence/${slug}`;

export const enquiryHref = (offering: Offering) =>
  `/navbar/contactus?interest=${encodeURIComponent(offering.name)}`;

export const offerings: Offering[] = [
  // ---------------- GUIDES ----------------
  {
    id: 'project-charter-guide',
    name: 'Project Charter Guide',
    category: 'guides',
    tagline: 'Draft a stakeholder-ready Project Charter with confidence',
    description:
      'A comprehensive, step-by-step guide for creating a Project Charter from scratch. Covers purpose, scope, stakeholders, objectives, success criteria, risks, and approval processes. Includes annotated templates, real-world examples, and common pitfalls to avoid.',
    idealFor: 'New to mid-level PMs, team leads, BAs transitioning to PM',
    outcomes: [
      'Draft a stakeholder-ready Project Charter with confidence',
      'Align sponsor expectations before the project begins',
      'Avoid common charter mistakes that derail projects at initiation',
    ],
    valueProp:
      'Skip the guesswork. Get a proven, practitioner-built framework that saves hours and sets your project up for success from day one.',
    format: 'Digital guide (PDF/downloadable)',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Digital Guide',
        price: '$47',
        period: 'one-time',
        features: [
          'Full PDF guide',
          'Annotated templates',
          'Real-world examples',
          'Common pitfalls reference',
          'Instant download',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'pmo-charter-guide',
    name: 'PMO Charter Guide',
    category: 'guides',
    tagline: 'Build your PMO on a solid foundation',
    description:
      'An in-depth guide for establishing a Project Management Office Charter — the governing document that defines the PMO\u2019s mandate, structure, and authority. Includes templates and examples for supportive, controlling, and directive PMO models.',
    idealFor: 'PMO directors, senior PMs building a PMO',
    outcomes: [
      'Define clear PMO authority, scope, and service offerings',
      'Align organizational stakeholders on PMO role and value',
      'Launch a PMO with executive backing and structural clarity',
    ],
    valueProp:
      'Build your PMO on a solid foundation. This guide gives you the language, structure, and frameworks to make your PMO charter undeniable.',
    format: 'Digital guide (PDF/downloadable)',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Digital Guide',
        price: '$67',
        period: 'one-time',
        features: [
          'Full PDF guide',
          '3 PMO model templates',
          'Annotated examples',
          'Stakeholder alignment tools',
          'Instant download',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'program-charter-guide',
    name: 'Program Charter Guide',
    category: 'guides',
    tagline: 'Earn executive confidence for your program',
    description:
      'A specialized guide for creating Program Charters that encompass multiple related projects. Covers program vision, benefits realization, governance frameworks, stakeholder mapping, and interdependency management.',
    idealFor: 'Senior PMs, program managers, PMO leaders',
    outcomes: [
      'Articulate a cohesive program vision and benefits framework',
      'Map complex stakeholder relationships across workstreams',
      'Establish governance structures that keep programs on track',
    ],
    valueProp:
      'Programs are not just big projects — they\u2019re strategic investments. This guide ensures your program charter earns executive confidence.',
    format: 'Digital guide (PDF/downloadable)',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Digital Guide',
        price: '$67',
        period: 'one-time',
        features: [
          'Full PDF guide',
          'Governance framework templates',
          'Stakeholder mapping tools',
          'Benefits realization framework',
          'Instant download',
        ],
        highlighted: true,
      },
    ],
  },

  // ---------------- HUDDLE ----------------
  {
    id: 'huddle-webinars',
    name: 'Webinars',
    category: 'huddle',
    tagline: 'Stay sharp, current, and connected — on your schedule',
    description:
      'Live and on-demand webinars covering timely topics in project management, agile delivery, leadership, and career advancement. Sessions feature industry practitioners, thought leaders, and Myrtle Solutions experts sharing actionable insights.',
    idealFor: 'PM professionals at all levels',
    outcomes: [
      'Stay current on PM trends, tools, and methodologies',
      'Gain immediately applicable frameworks',
      'Access a growing library of on-demand content',
    ],
    valueProp:
      'Learning shouldn\u2019t stop after certification. Myrtle Solutions webinars keep you sharp, current, and connected — on your schedule.',
    format: 'Live virtual sessions + on-demand recordings',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Community',
        price: 'Free',
        period: 'forever',
        features: [
          'Access to select live webinars',
          'Community Q&A participation',
          'Basic session replays',
        ],
      },
      {
        name: 'Premium',
        price: '$29',
        period: 'per month',
        features: [
          'Unlimited live webinar access',
          'Full on-demand library',
          'Downloadable resources',
          'Priority Q&A slots',
          'Monthly expert spotlights',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'huddle-topic-hosts',
    name: 'Topic & Session Hosts',
    category: 'huddle',
    tagline: 'Get wisdom — not noise — from curated peer dialogue',
    description:
      'Myrtle Solutions facilitates focused Huddle sessions where subject matter experts and community members lead discussions on specific PM topics — from stakeholder management and risk to agile retrospectives and burnout prevention.',
    idealFor: 'Experienced practitioners, teams exploring new concepts',
    outcomes: [
      'Access curated, community-driven knowledge sharing',
      'Build peer networks with like-minded professionals',
      'Discover new frameworks through expert-moderated dialogue',
    ],
    valueProp:
      'The best insights come from peers who\u2019ve done the work. Myrtle Solutions curates the room so you get wisdom — not noise.',
    format: 'Live facilitated virtual sessions',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Attendee',
        price: 'Free',
        period: 'per session',
        features: [
          'Join any community Huddle session',
          'Peer discussion access',
          'Session notes summary',
        ],
      },
      {
        name: 'Featured Host',
        price: '$49',
        period: 'per session',
        features: [
          'Host your own topic session',
          'Promoted to the full community',
          'Session recording provided',
          'Myrtle Solutions facilitation support',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'huddle-project-hero',
    name: 'Project Hero',
    category: 'huddle',
    tagline: 'Your work deserves to be seen',
    description:
      'Project Hero is a recognition and spotlight program within Huddle that celebrates outstanding project professionals. Members are nominated and featured for their contributions, innovations, and transformations in the field — amplifying their story to the broader community.',
    idealFor: 'High-performing PMs, mentors, team excellence',
    outcomes: [
      'Gain professional recognition and visibility',
      'Build personal brand and credibility',
      'Inspire others through your story',
    ],
    valueProp:
      'You\u2019ve done incredible work. Project Hero makes sure the world knows it — and uses your story to elevate the entire profession.',
    format: 'Community spotlight, feature profile, virtual celebration',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Nomination',
        price: 'Free',
        period: 'nomination-based',
        features: [
          'Community nomination process',
          'Feature profile & spotlight',
          'Virtual celebration event',
          'Amplified across Myrtle channels',
          'Personal brand elevation',
        ],
        highlighted: true,
      },
    ],
  },

  // ---------------- COACHING ----------------
  {
    id: 'coaching-transition-pm',
    name: 'Transition to Project Management',
    category: 'coaching',
    tagline: 'Translate your experience into PM fluency — and land the role',
    description:
      'A structured coaching program for professionals moving into a PM role for the first time — from any background. Covers PM fundamentals, how to tell your transferable story, how to land your first PM role, and how to succeed in it.',
    idealFor: 'Career changers, recent graduates, operations professionals',
    outcomes: [
      'Understand core PM frameworks (waterfall, agile, hybrid)',
      'Build a compelling PM narrative from non-PM experience',
      'Land and thrive in your first official PM role',
    ],
    valueProp:
      'Your background is more valuable than you think. Myrtle Solutions helps you translate your experience into PM fluency — and land the role you\u2019ve been working toward.',
    format: '1:1 coaching sessions (virtual) + structured curriculum',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Starter',
        price: '$297',
        period: 'per month',
        features: [
          '2 x 1:1 coaching sessions/month',
          'PM fundamentals curriculum',
          'Resume review (1 round)',
          'Email support',
        ],
      },
      {
        name: 'Professional',
        price: '$697',
        period: '3-month package',
        features: [
          '4 x 1:1 coaching sessions/month',
          'Full curriculum + accountability check-ins',
          'Resume & LinkedIn overhaul',
          'Role interview prep',
          'Priority email support',
        ],
        highlighted: true,
      },
      {
        name: 'VIP Intensive',
        price: '$1,197',
        period: '6-month package',
        features: [
          'Unlimited coaching sessions',
          'End-to-end career transition support',
          'Job search strategy & outreach coaching',
          'Mock interviews',
          '30-day post-hire check-in',
        ],
      },
    ],
  },
  {
    id: 'coaching-transition-scrum',
    name: 'Transition to Scrum Master',
    category: 'coaching',
    tagline: 'Lead teams with real agility — mindset, skills, and confidence',
    description:
      'A targeted coaching program for professionals transitioning into a Scrum Master role. Covers Scrum theory, team facilitation, servant leadership, removing impediments, and navigating organizational resistance to agile adoption.',
    idealFor: 'PMs pivoting to agile, developers stepping into leadership',
    outcomes: [
      'Master Scrum events, artifacts, and accountabilities',
      'Develop the facilitation and coaching mindset of a servant leader',
      'Navigate common obstacles in agile team environments',
    ],
    valueProp:
      'Scrum Master is more than a title — it\u2019s a practice. Myrtle Solutions equips you with the mindset, skills, and confidence to lead teams with real agility.',
    format: '1:1 coaching or small cohort, virtual sessions',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Starter',
        price: '$297',
        period: 'per month',
        features: [
          '2 x 1:1 coaching sessions/month',
          'Scrum fundamentals curriculum',
          'Certification prep guidance',
          'Email support',
        ],
      },
      {
        name: 'Professional',
        price: '$697',
        period: '3-month package',
        features: [
          '4 x 1:1 sessions/month',
          'Full Scrum + facilitation curriculum',
          'Agile scenario practice',
          'Certification exam strategy',
          'Priority support',
        ],
        highlighted: true,
      },
      {
        name: 'VIP Intensive',
        price: '$1,197',
        period: '6-month package',
        features: [
          'Unlimited coaching sessions',
          'Real-team facilitation coaching',
          'Impediment & conflict playbooks',
          'Role interview prep',
          '30-day post-placement check-in',
        ],
      },
    ],
  },
  {
    id: 'coaching-technical-writing',
    name: 'Technical Writing with Frameworker',
    category: 'coaching',
    tagline: 'Write content that clarifies, not confuses',
    description:
      'A coaching program for professionals looking to enter or advance in technical writing, powered by the Frameworker methodology — a structured approach to documenting complex systems, processes, and products clearly and accurately.',
    idealFor: 'PMs, aspiring technical writers, QA and BA professionals',
    outcomes: [
      'Write clear, structured technical documents and user documentation',
      'Apply the Frameworker methodology to complex subject matter',
      'Build a technical writing portfolio',
    ],
    valueProp:
      'Great documentation is a superpower. Myrtle Solutions teaches you to write content that clarifies, not confuses — using a proven framework built for practitioners.',
    format: 'Coaching sessions + hands-on assignments',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Starter',
        price: '$247',
        period: 'per month',
        features: [
          '2 x 1:1 coaching sessions/month',
          'Frameworker methodology intro',
          '1 document assignment/month',
          'Feedback & review',
        ],
      },
      {
        name: 'Professional',
        price: '$597',
        period: '3-month package',
        features: [
          '4 x 1:1 sessions/month',
          'Full Frameworker curriculum',
          '3 portfolio documents',
          'Peer review sessions',
          'Portfolio feedback',
        ],
        highlighted: true,
      },
      {
        name: 'VIP Intensive',
        price: '$997',
        period: '6-month package',
        features: [
          'Unlimited coaching sessions',
          'Complete portfolio build (6+ docs)',
          'Industry-specific documentation focus',
          'Job placement guidance',
          'LinkedIn profile optimization',
        ],
      },
    ],
  },
  {
    id: 'coaching-qa-data',
    name: 'QA with Data Analysis',
    category: 'coaching',
    tagline: 'Not just find problems — prove and prevent them',
    description:
      'A coaching program combining Quality Assurance fundamentals with data analysis techniques — designed for professionals who want to transition into or level up in QA roles with a data-driven edge.',
    idealFor: 'Junior QA analysts, PMs, BAs expanding their toolkit',
    outcomes: [
      'Understand core QA methodologies and testing frameworks',
      'Apply data analysis to identify quality trends and defects',
      'Build skills for QA roles across industries',
    ],
    valueProp:
      'Quality is measured, not assumed. Myrtle Solutions gives you the analytical foundation to not just find problems — but prove and prevent them.',
    format: 'Coaching sessions + practical exercises and case studies',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Starter',
        price: '$247',
        period: 'per month',
        features: [
          '2 x 1:1 coaching sessions/month',
          'QA fundamentals curriculum',
          'Intro to data analysis tools',
          'Email support',
        ],
      },
      {
        name: 'Professional',
        price: '$597',
        period: '3-month package',
        features: [
          '4 x 1:1 sessions/month',
          'Full QA + data analysis curriculum',
          'Case study exercises',
          'Tool walkthroughs (Excel, SQL basics)',
          'Priority support',
        ],
        highlighted: true,
      },
      {
        name: 'VIP Intensive',
        price: '$997',
        period: '6-month package',
        features: [
          'Unlimited coaching sessions',
          'Advanced analysis techniques',
          'Industry project simulations',
          'Job search & interview prep',
          '30-day post-hire support',
        ],
      },
    ],
  },

  // ---------------- MASTER CLASS ----------------
  {
    id: 'masterclass-positioning',
    name: 'Positioning for Growth',
    category: 'master-class',
    tagline: 'Be seen — so opportunities come to you',
    description:
      'A career strategy master class that teaches project professionals how to position themselves for advancement — using personal branding, executive presence, career narrative, and strategic visibility.',
    idealFor: 'Mid-level PMs, professionals preparing for promotion',
    outcomes: [
      'Clarify and communicate your unique professional value',
      'Build an executive-facing personal brand',
      'Create a strategic plan for your next career move',
    ],
    valueProp:
      'Doing great work isn\u2019t enough — you need to be seen. Myrtle Solutions shows you exactly how to position yourself so opportunities come to you.',
    format: 'Intensive master class session',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Single Session',
        price: '$497',
        period: 'one-time',
        features: [
          'Full-day intensive master class',
          'Personal brand workbook',
          'Career positioning framework',
          'Executive presence strategies',
          '30-day action plan template',
          'Recording access (30 days)',
        ],
      },
      {
        name: 'Session + Coaching',
        price: '$797',
        period: 'one-time',
        features: [
          'Everything in Single Session',
          '2 follow-up 1:1 coaching calls',
          'Personal brand review',
          'Accountability check-in at 30 days',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'masterclass-senior-pm',
    name: 'PM to Senior PM',
    category: 'master-class',
    tagline: 'The gap is mindset, not years',
    description:
      'A focused master class on what separates good PMs from Senior PMs — strategic thinking, stakeholder influence, portfolio awareness, and leading without authority. Includes real scenarios, frameworks, and promotion prep.',
    idealFor: 'PMs with 3\u20137 years experience',
    outcomes: [
      'Demonstrate senior-level judgment and strategic perspective',
      'Influence stakeholders at the executive level',
      'Position yourself as a credible Senior PM candidate',
    ],
    valueProp:
      'The gap between PM and Senior PM is more mindset than years. Myrtle Solutions gives you the map — and the confidence to cross it.',
    format: 'Intensive master class session',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Single Session',
        price: '$597',
        period: 'one-time',
        features: [
          'Full-day intensive master class',
          'Senior PM competency framework',
          'Stakeholder influence playbook',
          'Promotion prep checklist',
          'Recording access (30 days)',
        ],
      },
      {
        name: 'Session + Coaching',
        price: '$897',
        period: 'one-time',
        features: [
          'Everything in Single Session',
          '2 follow-up 1:1 coaching calls',
          'Promotion application strategy',
          'Resume & LinkedIn senior-level review',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'masterclass-program-manager',
    name: 'Senior PM to Program Manager',
    category: 'master-class',
    tagline: 'Lead at the strategic altitude',
    description:
      'A master class for senior PMs making the leap to program management. Covers program governance, benefits realization, portfolio alignment, managing PMs, and executive stakeholder management.',
    idealFor: 'Senior PMs ready for strategic challenge',
    outcomes: [
      'Lead programs with strategic clarity and governance confidence',
      'Shift from project execution to benefits management',
      'Build and lead a team of project managers',
    ],
    valueProp:
      'Program management is a different game. Myrtle Solutions prepares you for the strategic altitude — so you can lead at scale.',
    format: 'Intensive master class session',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Single Session',
        price: '$697',
        period: 'one-time',
        features: [
          'Full-day intensive master class',
          'Program governance framework',
          'Benefits realization toolkit',
          'Managing PMs playbook',
          'Recording access (30 days)',
        ],
      },
      {
        name: 'Session + Coaching',
        price: '$997',
        period: 'one-time',
        features: [
          'Everything in Single Session',
          '2 follow-up 1:1 coaching calls',
          'Program charter review',
          'PgMP credential planning session',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'masterclass-pmo-role',
    name: 'Senior PM to PMO Role',
    category: 'master-class',
    tagline: 'Walk into PMO leadership ready',
    description:
      'A master class designed for Senior PMs transitioning into a PMO leadership role — covering PMO design, governance, portfolio management, change management, and executive alignment.',
    idealFor: 'Senior PMs eyeing PMO Director or VP roles',
    outcomes: [
      'Design a PMO structure aligned to organizational strategy',
      'Lead PMO governance and portfolio prioritization',
      'Build executive credibility as a PMO leader',
    ],
    valueProp:
      'Running a PMO is an organizational leadership role — not just a PM role with more projects. Myrtle Solutions ensures you walk in ready.',
    format: 'Intensive master class session',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Single Session',
        price: '$697',
        period: 'one-time',
        features: [
          'Full-day intensive master class',
          'PMO design framework',
          'Executive alignment strategies',
          'Portfolio prioritization toolkit',
          'Recording access (30 days)',
        ],
      },
      {
        name: 'Session + Coaching',
        price: '$997',
        period: 'one-time',
        features: [
          'Everything in Single Session',
          '2 follow-up 1:1 coaching calls',
          'PMO charter draft review',
          'Executive presentation coaching',
        ],
        highlighted: true,
      },
    ],
  },

  // ---------------- CONSULTING ----------------
  {
    id: 'consulting-establishing-pmo',
    name: 'Establishing Your PMO',
    category: 'consulting',
    tagline: 'A PMO that actually sticks',
    description:
      'End-to-end consulting to design, launch, and stabilize a PMO. Includes current-state assessment, PMO model selection, charter development, process design, tooling recommendations, and leadership coaching.',
    idealFor: 'Organizations launching their first PMO',
    outcomes: [
      'A fully operational PMO with defined charter, processes, and KPIs',
      'Stakeholder alignment and executive sponsorship strategy',
      'A roadmap for PMO maturity growth in Year 1 and beyond',
    ],
    valueProp:
      'Most PMO launches fail because they copy a template instead of building for their culture. Myrtle Solutions builds PMOs that actually stick.',
    format: 'Discovery \u2192 Design \u2192 Build \u2192 Launch \u2192 Stabilize',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Essentials',
        price: 'From $7,500',
        period: 'engagement',
        features: [
          'Current-state assessment',
          'PMO charter development',
          'Core process design',
          'Tooling recommendations',
          'Leadership orientation session',
        ],
      },
      {
        name: 'Full Build',
        price: 'From $15,000',
        period: 'engagement',
        features: [
          'Everything in Essentials',
          'Full PMO launch support',
          'Staff onboarding & training',
          'KPI dashboard setup',
          '90-day stabilization support',
        ],
        highlighted: true,
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'engagement',
        features: [
          'Everything in Full Build',
          'Multi-site or multi-division PMO',
          'Executive coaching for PMO leader',
          'Year 1 maturity roadmap',
          'Ongoing advisory retainer option',
        ],
      },
    ],
  },
  {
    id: 'consulting-pmo-small-business',
    name: 'PMO for Small Businesses',
    category: 'consulting',
    tagline: 'The right PMO for your business — not a Fortune 500 one',
    description:
      'A right-sized PMO consulting service for small and mid-sized businesses that need PM structure without enterprise overhead. Practical governance, reporting, and PM practices that scale with you.',
    idealFor: 'Small business owners, agencies, growing startups',
    outcomes: [
      'Simple, scalable PM processes tailored to your team',
      'Project visibility and reporting without bureaucracy',
      'A lightweight PMO model that grows with the business',
    ],
    valueProp:
      'You don\u2019t need a Fortune 500 PMO — you need the right PMO for your business. Myrtle Solutions designs it to fit you perfectly.',
    format: 'Assessment \u2192 Lightweight design \u2192 Implementation support',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Starter',
        price: '$2,500',
        period: 'engagement',
        features: [
          'PM process assessment',
          'Lightweight governance design',
          '1 core PM template set',
          '2-hour team orientation',
        ],
      },
      {
        name: 'Growth',
        price: '$5,000',
        period: 'engagement',
        features: [
          'Everything in Starter',
          'Reporting dashboard setup',
          'Tool selection & configuration',
          'Monthly check-in (3 months)',
          'PM playbook creation',
        ],
        highlighted: true,
      },
    ],
  },
  {
    id: 'consulting-pm-as-service',
    name: 'PM as a Service',
    category: 'consulting',
    tagline: 'Expert PM leadership without the hire',
    description:
      'Experienced project managers provided on a fractional or contract basis — embedded directly into client teams to lead specific projects, fill PM gaps, or provide surge capacity during high-demand periods.',
    idealFor: 'Organizations between PM hires, one-time projects',
    outcomes: [
      'Expert PM leadership without the overhead of a full-time hire',
      'Seamless integration into existing teams and tools',
      'Projects delivered on time, on scope, within budget',
    ],
    valueProp:
      'Great project management shouldn\u2019t wait for the right hire. Myrtle Solutions steps in immediately — delivering results from day one.',
    format: 'Project-based, retainer, or time-and-materials',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Hourly',
        price: '$150',
        period: 'per hour',
        features: [
          'On-demand PM support',
          'Flexible engagement',
          'Ideal for short-term needs',
          'Weekly status updates',
        ],
      },
      {
        name: 'Project Retainer',
        price: '$4,500',
        period: 'per month',
        features: [
          'Dedicated PM (up to 30 hrs/month)',
          'Project reporting & governance',
          'Stakeholder communication mgmt',
          'Risk & issue tracking',
        ],
        highlighted: true,
      },
      {
        name: 'Full Embed',
        price: 'Custom',
        period: 'per month',
        features: [
          'Full-time embedded PM',
          'End-to-end project ownership',
          'Team integration & tool setup',
          'Executive reporting',
          'Tailored to project scope',
        ],
      },
    ],
  },
  {
    id: 'consulting-pmo-as-service',
    name: 'PMO as a Service',
    category: 'consulting',
    tagline: 'Have a PMO tomorrow — we run it for you',
    description:
      'A fully managed PMO service where Myrtle Solutions operates as the organization\u2019s PMO function — providing portfolio oversight, governance, reporting, PM standards, and continuous improvement.',
    idealFor: 'Organizations needing PMO capabilities without building internally',
    outcomes: [
      'Full PMO function operating immediately',
      'Portfolio visibility, prioritization, and governance',
      'A clear picture of what an internal PMO should eventually look like',
    ],
    valueProp:
      'Why wait years to build a PMO when you can have one tomorrow? Myrtle Solutions runs your PMO so you can focus on running your business.',
    format: 'Ongoing managed service with defined SLAs and deliverables',
    priceNote: 'All prices in USD. Pricing is subject to change. Contact us for custom quotes and volume discounts.',
    pricing: [
      {
        name: 'Essentials',
        price: '$3,500',
        period: 'per month',
        features: [
          'Portfolio tracking & reporting',
          'PM standards & templates',
          'Monthly executive dashboard',
          'Bi-weekly governance check-in',
        ],
      },
      {
        name: 'Professional',
        price: '$6,500',
        period: 'per month',
        features: [
          'Everything in Essentials',
          'Active project oversight (up to 10)',
          'Risk & issue escalation mgmt',
          'Quarterly portfolio review',
          'Stakeholder communication support',
        ],
        highlighted: true,
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'per month',
        features: [
          'Everything in Professional',
          'Unlimited project portfolio',
          'Dedicated PMO lead',
          'Change management support',
          'Internal PMO build-out roadmap',
        ],
      },
    ],
  },
];

export const getOfferingsByCategory = (slug: OfferingCategory) =>
  offerings.filter((o) => o.category === slug);

export const getCategory = (slug: OfferingCategory) =>
  categories.find((c) => c.slug === slug);

// Short price label shown on the product card (matches the catalogue badges)
const cardPriceOverrides: Record<string, string> = {
  'huddle-webinars': 'Free–$29/mo',
  'huddle-topic-hosts': 'Free–$49',
  'huddle-project-hero': 'Free',
  'consulting-establishing-pmo': 'Custom',
  'consulting-pm-as-service': 'From $150/hr',
};

export const cardPrice = (o: Offering): string => {
  const override = cardPriceOverrides[o.id];
  if (override) return override;
  const first = o.pricing[0];
  if (!first) return '';
  if (o.category === 'coaching') return `From ${first.price}/mo`;
  if (o.category === 'consulting') {
    return `From ${first.price}${first.period === 'per month' ? '/mo' : ''}`;
  }
  return first.price;
};

// Badge label on the highlighted pricing tier
export const tierBadgeLabel = (o: Offering): string => {
  if (o.pricing.length === 1) {
    return o.category === 'huddle' ? 'Free Program' : 'Best Value';
  }
  return 'Most Popular';
};

export const offeringCtaLabel = (category: OfferingCategory) => {
  switch (category) {
    case 'guides':
      return 'Get the Guide';
    case 'huddle':
      return 'Join Huddle';
    case 'coaching':
      return 'Book a Discovery Call';
    case 'master-class':
      return 'Reserve Your Seat';
    case 'consulting':
      return 'Request a Consultation';
  }
};
