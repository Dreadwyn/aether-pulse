/**
 * Single source of truth for copy, links, pricing, and SEO metadata.
 * Customize your product here — all sections pull from this file.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type FeatureItem = {
  icon: "orbit" | "signal" | "layers" | "shield" | "spark" | "flow";
  title: string;
  description: string;
};

export type StepItem = {
  step: string;
  title: string;
  description: string;
};

export type PlanItem = {
  id: string;
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  cta: string;
  highlighted?: boolean;
  features: string[];
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const siteConfig = {
  brand: {
    name: "Aether Pulse",
    short: "Pulse",
    mark: "AP",
  },

  seo: {
    title: "Aether Pulse — AI Analytics & Task Orchestration",
    description:
      "Aether Pulse connects product analytics, support signals, and task orchestration in one quiet workflow. Spot drops early and route work to the right owner automatically.",
    url: "https://dreadwyn.github.io/aether-pulse",
    ogImage: "/og.png",
    locale: "en_US",
    keywords: [
      "AI analytics",
      "task orchestration",
      "product intelligence",
      "SaaS landing template",
      "Next.js template",
    ],
  },

  links: {
    product: "#features",
    how: "#how",
    pricing: "#pricing",
    stories: "#stories",
    faq: "#faq",
    login: "#cta",
    signup: "#cta",
    demo: "#cta",
    twitter: "https://x.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com/Dreadwyn/aether-pulse",
    privacy: "#faq",
    terms: "#faq",
    status: "#faq",
  },

  nav: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
    { label: "Stories", href: "#stories" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],

  hero: {
    eyebrow: "Product operations layer",
    title: "Product pulse.
Tasks route themselves.",
    subtitle:
      "Aether Pulse listens to metrics, support tickets, and team threads — turning raw anomalies into prioritized work with an owner and a clear hypothesis.",
    primaryCta: "Start free trial",
    secondaryCta: "Watch 90s overview",
    trustLine: "Built for teams tired of gluing Amplitude, Linear, and Slack by hand",
    stats: [
      { value: "41%", label: "faster cycle from signal to closed ticket (sample)" },
      { value: "12k", label: "events per minute without losing context (sample)" },
      { value: "3.2x", label: "higher weekly analytics adoption (sample)" },
    ],
  },

  logos: [
    "Northwind Labs",
    "Kite & Co",
    "Helios Bank",
    "Paperfold",
    "Vanta Grove",
    "Orbital HR",
  ],

  features: {
    eyebrow: "Features",
    title: "Not another dashboard. An action queue.",
    subtitle:
      "Most analytics tools stop at charts. Pulse turns meaningful shifts into scoped tasks with an owner, SLA, and draft hypothesis.",
    items: [
      {
        icon: "signal",
        title: "Signal layer",
        description:
          "Metrics, funnels, and anomalies compress into short pulse events with likely causes instead of forty noisy charts.",
      },
      {
        icon: "orbit",
        title: "Task orchestration",
        description:
          "Every confirmed signal can open a ticket, epic, or experiment — routed to the owner responsible for that surface.",
      },
      {
        icon: "spark",
        title: "Draft hypotheses",
        description:
          "Pulse drafts what changed, who is impacted, and which lever to test first so teams edit instead of starting blank.",
      },
      {
        icon: "layers",
        title: "Unified context",
        description:
          "Keep the funnel snapshot, discussion thread, and Linear ticket in one card without tab-switching across tools.",
      },
      {
        icon: "flow",
        title: "Weekly brief",
        description:
          "A concise digest highlighting what accelerated, what stalled, and which SLAs are trending at risk.",
      },
      {
        icon: "shield",
        title: "Scoped permissions",
        description:
          "SSO, role-based access, and audit logs. Models only read the sources you explicitly connect.",
      },
    ] satisfies FeatureItem[],
  },

  how: {
    eyebrow: "How it works",
    title: "Three steps from raw signal to shipped fix.",
    subtitle:
      "Connect your existing stack in an afternoon. Pulse sits cleanly on top without replacing your analytics database.",
    steps: [
      {
        step: "01",
        title: "Connect sources",
        description:
          "Link analytics, your issue tracker, repository, and team chat. Pulse reads events without duplicating raw databases.",
      },
      {
        step: "02",
        title: "Define pulse zones",
        description:
          "Map growth, activation, billing, and reliability. Each zone stores an owner, SLA target, and baseline range.",
      },
      {
        step: "03",
        title: "Work the queue",
        description:
          "Review a calm daily pulse feed instead of morning dashboards. Approve a hypothesis and the ticket lands directly in sprint.",
      },
    ] satisfies StepItem[],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Pay for workflow volume, not idle seats.",
    subtitle:
      "Annual billing saves two months. Every tier includes the signal layer; higher plans unlock orchestration and governance.",
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    yearlyHint: "−17%",
    yearlyNote: "Annual billing equals 10 months priced across 12.",
    plans: [
      {
        id: "signal",
        name: "Signal",
        blurb: "For small product squads that want live anomaly alerts.",
        monthly: 49,
        yearly: 41,
        cta: "Start with Signal",
        features: [
          "Up to 5 pulse zones",
          "2 connected data sources",
          "Weekly Pulse Brief",
          "Draft hypotheses",
          "Email support",
        ],
      },
      {
        id: "orbit",
        name: "Orbit",
        blurb: "For product teams turning insights directly into sprint tickets.",
        monthly: 129,
        yearly: 107,
        cta: "Choose Orbit",
        highlighted: true,
        features: [
          "Unlimited zones and sources",
          "Linear and Jira task orchestration",
          "Auto-assignment by ownership map",
          "Audit log for automated actions",
          "SSO and priority chat",
          "Custom daily or weekly digests",
        ],
      },
      {
        id: "aether",
        name: "Aether",
        blurb: "For multi-product organizations with strict data boundaries.",
        monthly: 349,
        yearly: 290,
        cta: "Contact sales",
        features: [
          "Multi-product workspaces",
          "Dedicated inference option",
          "Data residency controls and DPA",
          "Guided onboarding engineer",
          "99.9% uptime SLA",
          "Custom integration support",
        ],
      },
    ] satisfies PlanItem[],
  },

  testimonials: {
    eyebrow: "Sample stories",
    title: "Replace these placeholder quotes with your real customers.",
    subtitle:
      "Template social proof slots wired directly to siteConfig.ts for quick editing.",
    items: [
      {
        quote:
          "Replace this sample testimonial with feedback from an early design partner explaining how quickly their team acts on product anomalies.",
        name: "Maya Klein",
        role: "Head of Product",
        company: "Paperfold (sample)",
        initials: "MK",
      },
      {
        quote:
          "Use this slot to highlight measurable time saved between detecting a conversion drop and assigning the follow-up task.",
        name: "Jonas Hale",
        role: "Founder",
        company: "Kite & Co (sample)",
        initials: "JH",
      },
      {
        quote:
          "Keep customer quotes concise and specific about ownership, workflow speed, or reduced dashboard fatigue.",
        name: "David Chen",
        role: "VP Engineering",
        company: "Helios Labs (sample)",
        initials: "DC",
      },
    ] satisfies TestimonialItem[],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Common questions before getting started.",
    items: [
      {
        question: "Does this replace Amplitude or Mixpanel?",
        answer:
          "No. Pulse reads events from your existing tools and turns them into an operational queue. Your analytics warehouse stays the source of truth.",
      },
      {
        question: "Where are tasks created?",
        answer:
          "Linear, Jira, or the built-in queue. Rules can automatically route critical alerts with zone labels and context attached.",
      },
      {
        question: "How autonomous is task creation?",
        answer:
          "By default Pulse proposes and a human confirms. Teams can enable narrow automation rules for high-confidence thresholds only.",
      },
      {
        question: "Where is data processed?",
        answer:
          "EU region by default, with dedicated deployment options on enterprise plans. Customer events are never used to train public models.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes — 14 days on Orbit with no credit card required. Disconnect sources and export signal history anytime.",
      },
      {
        question: "How fast is setup?",
        answer:
          "Most teams see their first useful pulse events within 48 hours after connecting analytics and an issue tracker.",
      },
    ] satisfies FaqItem[],
  },

  cta: {
    title: "Give your product a pulse, not another report.",
    subtitle:
      "Test Orbit free for 14 days. Customize every headline, price, and link in a single TypeScript file.",
    placeholder: "work email",
    button: "Request access",
    note: "Demo form only — wire this action to your API or newsletter provider.",
  },

  footer: {
    tagline: "Next.js 14 SaaS landing template.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "How it works", href: "#how" },
          { label: "Pricing", href: "#pricing" },
          { label: "Status", href: "#faq" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Stories", href: "#stories" },
          { label: "FAQ", href: "#faq" },
          { label: "Privacy", href: "#faq" },
          { label: "Terms", href: "#faq" },
        ],
      },
    ],
    copyright: "Aether Pulse · Next.js 14 template by Dreadwyn.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
