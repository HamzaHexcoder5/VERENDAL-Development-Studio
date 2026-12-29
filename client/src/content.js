// Site content. One source of truth: React renders it, the API serves it,
// and server/src/db/seed.js imports this same file to seed PostgreSQL.
// All copy follows D:\LeadGen\VERENDAL_Website_Development_Brief.docx:
// no invented clients, metrics, team size or response-time claims; work items
// are labelled "Capability concept" until the owner approves real case studies.

export const CONTENT = {
  work: [
    {
      tag: "Capability concept",
      name: "Shared mobility platform",
      line: "Booking, membership and fleet operations concept for a city bike-share. We designed the rider journey end to end — find a bike, unlock, ride, pay — and the operator console that keeps the fleet charged, balanced and accounted for.",
      img: {
        src: "https://images.unsplash.com/photo-1620802090791-fd9420668913?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZWxlY3RyaWMlMjBiaWtlJTIwY2l0eSUyMHJpZGVyfGVufDF8MHx8fDE3OTEyMDk3MDZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1140&h=713&q=60",
        width: "1600",
        height: "1000",
        alt: "A rider on an electric bike on a seaside promenade under a wide blue sky"
      }
    },
    {
      tag: "Capability concept",
      name: "Loyalty and rewards app",
      line: "Points, tiers and referrals concept for a multi-store retailer. One app for customers to earn, redeem and refer, with an admin layer for launching campaigns without shipping an update.",
      img: {
        src: "https://images.unsplash.com/photo-1713371690087-baafaf440240?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29tYW4lMjBzbWlsaW5nJTIwaG9sZGluZyUyMHBob25lJTIwY29sb3JmdWx8ZW58MXwwfHx8MTc5MTIwOTcwN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1140&h=713&q=60",
        width: "1600",
        height: "1000",
        alt: "A smiling woman in an orange sweater against a lilac wall"
      }
    },
    {
      tag: "Capability concept",
      name: "Wholesale ordering portal",
      line: "Trade ordering, delivery slots and invoicing concept for a bakery group. Live stock, account pricing and standing orders, so wholesale customers can order at 6am without a phone call.",
      img: {
        src: "https://images.unsplash.com/photo-1587241321921-91a834d6d191?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXJ0aXNhbiUyMGJha2VyeSUyMGJyZWFkJTIwY291bnRlcnxlbnwxfDB8fHwxNzkxMjA5NzA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1140&h=713&q=60",
        width: "1600",
        height: "1000",
        alt: "A baker in front of warmly lit wooden shelves of bread"
      }
    },
    {
      tag: "Capability concept",
      name: "Ticketing and membership system",
      line: "Timed entry, memberships and events concept for an independent museum. Timed slots, member benefits, group bookings and a door-ready scan view, in one system the front desk can actually run.",
      img: {
        src: "https://images.unsplash.com/photo-1544213456-bc37cb97df74?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bXVzZXVtJTIwZ2FsbGVyeSUyMHZpc2l0b3JzfGVufDF8MHx8fDE3OTEyMDk3MDd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1140&h=713&q=60",
        width: "1600",
        height: "1000",
        alt: "Visitors walking among white statues in a gallery with blue walls"
      }
    },
    {
      tag: "Capability concept",
      name: "Direct-to-consumer storefront",
      line: "Storefront, pre-orders and support concept for an audio brand. Product stories, cart and checkout, plus a support desk that keeps every post-purchase question in one thread.",
      img: {
        src: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGVhZHBob25lcyUyMGNvbG9yZnVsJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxMjA5NzA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1360&h=850&q=60",
        width: "1600",
        height: "1000",
        alt: "Black wireless headphones lit in red and blue"
      }
    }
  ],
  techLayers: [
    {
      year: "01",
      name: "Product and interface",
      line: "Front-ends, design systems and accessible interfaces built to be used, not demoed.",
      img: {
        src: "https://images.unsplash.com/photo-1581080247486-57989c1f14ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cHJpbnRlZCUyMG1hZ2F6aW5lJTIwcGFnZXMlMjB0eXBvZ3JhcGh5fGVufDF8MHx8fDE3OTEyMDk3NzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "Bold yellow and blue type printed on a box"
      }
    },
    {
      year: "02",
      name: "Application and data",
      line: "APIs, services and databases with clear boundaries and honest documentation.",
      img: {
        src: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "Handwritten sticky notes pinned to a corkboard after a research session"
      }
    },
    {
      year: "03",
      name: "AI and integrations",
      line: "Agents, assistants and workflow automation with human oversight where the stakes are real.",
      img: {
        src: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29uZmVyZW5jZSUyMHN0YWdlJTIwYXVkaWVuY2UlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTIwOTc3M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "A speaker on a stage addressing a large audience in a dim hall"
      }
    },
    {
      year: "04",
      name: "Infrastructure and delivery",
      line: "Cloud architecture, CI/CD, containers and infrastructure as code, released in small steps.",
      img: {
        src: "https://images.unsplash.com/photo-1641675301559-468f9f4ca037?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2l0eSUyMGhhbGwlMjBwZW9wbGUlMjBzdHJlZXR8ZW58MXwxfHx8MTc5MTIwOTczMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "A cyclist riding past a red-brick city hall under a blue sky"
      }
    },
    {
      year: "05",
      name: "Operations and security",
      line: "Monitoring, backups, access hygiene and written support boundaries before anything breaks.",
      img: {
        src: "https://images.unsplash.com/photo-1558324190-c940eb141401?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bmVvbiUyMGFyY2FkZSUyMGdhbWluZ3xlbnwxfDF8fHwxNzkxMjA5NzMwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "Rows of arcade machines glowing with neon light"
      }
    },
    {
      year: "06",
      name: "Selection and handover",
      line: "Technology chosen to fit the problem — versioned, documented and handed over as yours.",
      img: {
        src: "https://images.unsplash.com/photo-1658296777645-0f389d06867c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGlrZXIlMjBtb3VudGFpbiUyMHJpZGdlfGVufDF8MXx8fDE3OTEyMDk3Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "1000",
        height: "1250",
        alt: "A hiker with a backpack standing on a rock above green mountains"
      }
    }
  ],
  industries: [
    {
      year: "01",
      name: "Retail and e-commerce",
      line: "Storefronts, order flow, inventory integrations and growth measurement.",
      img: {
        src: "https://images.unsplash.com/photo-1532713107108-dfb5d8d2fc42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmFyaXN0YSUyMHBvdXJpbmclMjBjb2ZmZWV8ZW58MXwxfHx8MTc5MTIwOTcyOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "A barista pouring milk into a latte"
      }
    },
    {
      year: "02",
      name: "Health and wellbeing",
      line: "Booking, patient-facing workflows and privacy-aware automation.",
      img: {
        src: "https://images.unsplash.com/photo-1761234852163-23f2ededd04e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZG9jdG9yJTIwcGF0aWVudCUyMGNsaW5pY3xlbnwxfDF8fHwxNzkxMjA5NzMxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "A nurse comforting a young child on a sofa"
      }
    },
    {
      year: "03",
      name: "Public and civic",
      line: "Services people can finish on a phone, with accessible interfaces as standard.",
      img: {
        src: "https://images.unsplash.com/photo-1641675301559-468f9f4ca037?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2l0eSUyMGhhbGwlMjBwZW9wbGUlMjBzdHJlZXR8ZW58MXwxfHx8MTc5MTIwOTczMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "A cyclist riding past a red-brick city hall under a blue sky"
      }
    },
    {
      year: "04",
      name: "Media and entertainment",
      line: "Membership, publishing and campaign systems that hold up when an audience arrives at once.",
      img: {
        src: "https://images.unsplash.com/photo-1558324190-c940eb141401?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bmVvbiUyMGFyY2FkZSUyMGdhbWluZ3xlbnwxfDF8fHwxNzkxMjA5NzMwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "Rows of arcade machines glowing with neon light"
      }
    },
    {
      year: "05",
      name: "Travel and hospitality",
      line: "Booking flows, channel integrations and front-ends that work on a poor connection.",
      img: {
        src: "https://images.unsplash.com/photo-1594386245199-289c2fe0bd0a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWlycGxhbmUlMjB3aW5kb3clMjBza3klMjBzdW5zZXR8ZW58MXwxfHx8MTc5MTIwOTcyOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "A sunset sky and a wing seen through an airplane window"
      }
    },
    {
      year: "06",
      name: "Startups and SaaS",
      line: "MVPs, customer portals and the hardening that turns a pilot into a product.",
      img: {
        src: "https://images.unsplash.com/photo-1658296777645-0f389d06867c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGlrZXIlMjBtb3VudGFpbiUyMHJpZGdlfGVufDF8MXx8fDE3OTEyMDk3Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&h=913&q=60",
        width: "900",
        height: "1125",
        alt: "A hiker with a backpack standing on a rock above green mountains"
      }
    }
  ],
  services: [
    {
      slug: "software",
      title: "Software",
      line: "Web and mobile products, platforms and APIs — designed, built and maintained.",
      tags: ["Web apps", "Mobile apps", "APIs and backends", "Integrations"],
      img: {
        src: "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZCUyMGhvbGRpbmclMjBzbWFydHBob25lJTIwYXBwJTIwc2NyZWVufGVufDF8MXx8fDE3OTEyMDk3NzJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&h=540&q=60",
        width: "1200",
        height: "900",
        alt: "A hand holding a phone that shows a food ordering app"
      }
    },
    {
      slug: "ai-automation",
      title: "AI and automation",
      line: "Agents, assistants and workflow automation with human oversight where it matters.",
      tags: ["AI agents", "Workflow automation", "Assistants", "Document processing"],
      img: {
        src: "/assets/verendal-ai-automation-visual.webp",
        width: "900",
        height: "675",
        alt: "Blue light trails curving across a dark background"
      }
    },
    {
      slug: "design",
      title: "Design",
      line: "Product strategy, UX and UI, design systems and brand identity.",
      tags: ["UX and UI", "Design systems", "Web design", "Brand identity"],
      img: {
        src: "/assets/verendal-design-visual.webp",
        width: "1024",
        height: "765",
        alt: "Translucent layered interface panels and a chrome ring in a 3D design composition"
      }
    },
    {
      slug: "growth",
      title: "Growth",
      line: "Technical SEO, content, conversion paths and measurement that compounds.",
      tags: ["Technical SEO", "Content", "Conversion optimisation", "Measurement"],
      img: {
        src: "/assets/verendal-growth-visual.webp",
        width: "1024",
        height: "765",
        alt: "Rising teal and navy trend lines with minimal analytics cards"
      }
    },
    {
      slug: "it-systems",
      title: "IT and systems",
      line: "Networks, infrastructure and business systems with documentation and clear support boundaries.",
      tags: ["Networking", "Infrastructure", "IT consulting", "Support"],
      img: {
        src: "/assets/verendal-it-systems-visual-dark.webp",
        width: "1024",
        height: "765",
        alt: "Stacked servers linked by flowing blue data ribbons"
      }
    },
    {
      slug: "cloud-devops",
      title: "Cloud and DevOps",
      line: "Cloud architecture, CI/CD and release operations that make deployments boring.",
      tags: ["CI/CD", "Containers", "Infrastructure as code", "Observability"],
      img: {
        src: "/assets/verendal-cloud-devops-visual-dark.webp",
        width: "1024",
        height: "768",
        alt: "A frosted glass cloud with a silver rim and blue glow above a studio surface"
      }
    }
  ],
  servicePages: [
    {
      slug: "software",
      name: "Software",
      title: "Software development",
      lead: "Web applications, mobile apps and custom platforms for teams that need software they can own, extend and maintain.",
      problems: [
        "A product idea with no clear technical path from concept to launch.",
        "A legacy system that costs more to run than it would to replace.",
        "Manual workarounds holding a growing operation together.",
        "Integrations that fail quietly between the tools you rely on.",
        "A codebase only one person can safely deploy.",
        "A roadmap blocked by release friction, reliability or performance."
      ],
      deliverables: [
        "Web and mobile applications",
        "APIs, backend services and data models",
        "E-commerce, customer and partner portals",
        "Third-party integrations and data sync",
        "Automated tests, CI pipelines and deployment",
        "Documentation, training and full handover"
      ],
      engagements: ["Discovery and scoping", "Prototype or MVP", "Full build", "Integration", "Modernisation", "Ongoing support"],
      approach: "We start with the people using the software and the decisions it has to support, then design the architecture around them. Front-end, back-end, APIs and data are built with code review, tests and staged releases, so the system is documented and maintainable from the day it ships — not just the day it launches.",
      tech: ["TypeScript and React", "Node.js", "PostgreSQL", "REST and GraphQL APIs", "React Native", "Docker"],
      related: [
        { slug: "ai-automation", name: "AI and automation" },
        { slug: "design", name: "Design" },
        { slug: "cloud-devops", name: "Cloud and DevOps" }
      ],
      faqs: [
        { question: "How do you estimate a build?", answer: "After discovery we scope phase by phase with explicit assumptions, exclusions and dependencies. Fixed fees apply to defined phases; larger builds run in milestones you can stop at." },
        { question: "Who owns the code?", answer: "You do. Work lives in your repositories and accounts, and handover includes documentation, credentials and a walkthrough for your team." },
        { question: "Can you take over an existing codebase?", answer: "Yes. We begin with an audit of architecture, tests and deployment, tell you plainly what should be kept or replaced, and improve it in small releasable steps." }
      ],
      cta: "Describe the product or system you have in mind — the problem, the users and the deadline."
    },
    {
      slug: "ai-automation",
      name: "AI and automation",
      title: "AI and automation",
      lead: "Practical AI and automation for workflows where it measurably saves time — with human oversight built in.",
      problems: [
        "Repetitive document and data handling eating team hours.",
        "Customers waiting on answers a system could safely give.",
        "AI pilots that never leave the demo stage.",
        "Disconnected tools forcing the same data to be entered twice.",
        "Model output nobody can verify, audit or correct.",
        "Automation that stops at the first unexpected input."
      ],
      deliverables: [
        "AI agents and agentic workflows",
        "Business-process automation",
        "Chatbots and internal assistants",
        "AI integrations into existing systems",
        "Document and data processing pipelines",
        "Evaluation, monitoring and failure handling"
      ],
      engagements: ["Use-case assessment", "Prototype", "Workflow automation build", "Integration", "Ongoing tuning"],
      approach: "We assess whether AI is the right tool for the task before writing any code: volume, cost of error, data availability, oversight and integration surface. Then we build the smallest useful version, measure it against today's baseline, and keep a human in the loop wherever the stakes are real. We do not promise that an agent can autonomously do everything.",
      tech: ["OpenAI and Anthropic APIs", "Python", "Vector search and RAG", "Workflow engines", "Webhooks and API integrations", "Evaluation harnesses"],
      related: [
        { slug: "software", name: "Software" },
        { slug: "it-systems", name: "IT and systems" },
        { slug: "design", name: "Design" }
      ],
      faqs: [
        { question: "How do you decide what to automate first?", answer: "We rank use cases by volume, error cost, data availability and required oversight. The winner is usually the boring, high-volume task — not the most impressive demo." },
        { question: "What happens when the model gets it wrong?", answer: "Every workflow ships with failure handling: confidence thresholds, human review queues and an audit trail. You choose where the human checkpoint sits." },
        { question: "Is our data used to train public models?", answer: "No. We configure providers with zero-data-retention settings where available, keep secrets in environment variables, and can run components inside your own infrastructure when policy requires it." }
      ],
      cta: "Bring one workflow your team would never fully trust to a machine — we will tell you honestly whether AI fits it."
    },
    {
      slug: "design",
      name: "Design",
      title: "Design",
      lead: "Product strategy, UX and UI, and design systems that hand off cleanly to engineering.",
      problems: [
        "Interfaces grown one urgent feature at a time.",
        "Users abandoning flows the team cannot explain.",
        "No shared design language between products or pages.",
        "Brand and product speaking with different voices.",
        "Designs that look finished but cannot be built as drawn.",
        "Accessibility treated as a final pass instead of a requirement."
      ],
      deliverables: [
        "Product strategy support",
        "UX research, journeys and flows",
        "UI and interaction design",
        "Design systems and component libraries",
        "Web and graphic design",
        "Brand identity and guidelines"
      ],
      engagements: ["Discovery and research", "Prototype", "Design system", "Redesign", "Ongoing design support"],
      approach: "We design in the open: flows before screens, prototypes before pixels, decisions recorded as we go. Accessibility is treated as a requirement rather than a pass at the end, and everything hands over as tokens, components and guidelines your engineers can build from directly.",
      tech: ["Figma", "Design tokens", "Storybook", "WCAG 2.2 AA", "HTML and CSS prototypes"],
      related: [
        { slug: "software", name: "Software" },
        { slug: "growth", name: "Growth" },
        { slug: "ai-automation", name: "AI and automation" }
      ],
      faqs: [
        { question: "Do you also build what you design?", answer: "Yes — most design engagements continue into a build with the same team, which is why our handoff is a working component library rather than a folder of screens." },
        { question: "Can you work within our existing brand?", answer: "Yes. We extend what you have into a usable product language, and only recommend identity work when the current brand is genuinely blocking the product." },
        { question: "How do you test designs?", answer: "Clickable prototypes with real content and real users where possible, before a line of production code. Findings are written down so the reasoning survives the project." }
      ],
      cta: "Send the flow, product or brand that is not working — a screen recording is enough to start."
    },
    {
      slug: "growth",
      name: "Growth",
      title: "Digital growth and SEO",
      lead: "Technical SEO, content and conversion work that compounds — measured, never promised as a ranking guarantee.",
      problems: [
        "A site that search engines struggle to crawl and index.",
        "Traffic that never turns into enquiries.",
        "Pages that rank but do not convert.",
        "No reliable picture of which channels actually work.",
        "Content published on a schedule nobody measures.",
        "Technical debt quietly capping every campaign."
      ],
      deliverables: [
        "Technical and on-page SEO",
        "SEO strategy and content planning",
        "Conversion-rate optimisation",
        "Analytics and measurement setup",
        "E-commerce growth programmes",
        "Experimentation and reporting"
      ],
      engagements: ["Technical audit", "SEO foundation build", "Conversion optimisation", "Ongoing growth work"],
      approach: "We fix crawlability, speed and page structure first, because no amount of content outranks a broken foundation. Then we build a content and conversion system: topics mapped to real demand, pages written for people, and experiments that are measured against a baseline. We report what changed and what it moved — we do not guarantee rankings or revenue.",
      tech: ["Core Web Vitals", "Structured data", "GA4 and server-side tagging", "A/B testing", "Headless and traditional CMS"],
      related: [
        { slug: "software", name: "Software" },
        { slug: "design", name: "Design" },
        { slug: "cloud-devops", name: "Cloud and DevOps" }
      ],
      faqs: [
        { question: "Do you guarantee first-page rankings?", answer: "No, and you should be cautious of anyone who does. We commit to agreed technical work, published plans and transparent reporting of what improved." },
        { question: "How long before results show?", answer: "Technical fixes can show within weeks; content and authority compounds over months. We set expectations against your baseline during discovery." },
        { question: "Who writes the content?", answer: "We can write it with your subject-matter input, or brief your team and edit. Either way it is reviewed for accuracy before publishing." }
      ],
      cta: "Share your site and the number you are trying to move — we will start with what is technically in the way."
    },
    {
      slug: "it-systems",
      name: "IT and systems",
      title: "IT and systems",
      lead: "Networking, infrastructure and business systems with documentation and clear support boundaries.",
      problems: [
        "Unreliable networks and Wi-Fi that nobody owns.",
        "Machines and accounts with no inventory or patching routine.",
        "Tool sprawl with the same data entered into three systems.",
        "Support that fixes symptoms because the cause was never documented.",
        "Access rights that outlive the people who needed them.",
        "A recovery plan that has never been tested."
      ],
      deliverables: [
        "Network and infrastructure design",
        "Identity and endpoint management",
        "Business system selection and setup",
        "Monitoring and alerting",
        "Documentation and runbooks",
        "Support and maintenance with agreed boundaries"
      ],
      engagements: ["Current-state assessment", "System design and rollout", "Migration", "Managed support"],
      approach: "We document what exists before changing anything: inventory, dependencies, access and risk. From that map we design the target state, migrate in planned windows with a rollback path, and leave behind written runbooks so the next person is not starting from zero.",
      tech: ["Linux and Windows Server", "VPN and VLAN networking", "Microsoft 365 and Google Workspace", "MDM and endpoint tools", "Zabbix and Grafana monitoring"],
      related: [
        { slug: "cloud-devops", name: "Cloud and DevOps" },
        { slug: "software", name: "Software" },
        { slug: "ai-automation", name: "AI and automation" }
      ],
      faqs: [
        { question: "Can you take over from our current IT provider?", answer: "Yes. We begin with a structured handover of inventory, credentials and documentation, and only change contracts or tooling after you have approved the plan." },
        { question: "How does support work day to day?", answer: "Agreed channels, agreed hours and agreed response targets written into the engagement — so support boundaries are clear before something goes wrong." },
        { question: "Do you work on-site or remote?", answer: "Most work is remote from Sialkot; on-site visits are scheduled where physical infrastructure work requires them." }
      ],
      cta: "Tell us what is currently breaking and who is fixing it — we will map the current state and propose the first stable step."
    },
    {
      slug: "cloud-devops",
      name: "Cloud and DevOps",
      title: "Cloud and DevOps",
      lead: "Cloud architecture, CI/CD and release operations that make deployments boring.",
      problems: [
        "Deploys that require the one person who knows how.",
        "No staging environment and no tested rollback path.",
        "Cloud bills nobody can explain line by line.",
        "Systems discovered through alerts — or not discovered at all.",
        "Environments that drift until staging no longer matches production.",
        "Secrets and permissions spread across tools with no single owner."
      ],
      deliverables: [
        "Cloud architecture and migration",
        "CI/CD pipelines and release process",
        "Containers and orchestration",
        "Infrastructure as code",
        "Observability, alerting and dashboards",
        "Backup and recovery, tested"
      ],
      engagements: ["Architecture review", "Migration", "Pipeline and platform build", "Ongoing operations"],
      approach: "We design for reversibility: infrastructure as code so environments are reproducible, pipelines so releases are routine, monitoring so problems surface before customers do, and backups that have actually been restored once. Cost and reliability trade-offs are written down, not left as a surprise on the invoice.",
      tech: ["AWS and GCP", "Docker and Kubernetes", "Terraform", "GitHub Actions", "Prometheus and Grafana", "PostgreSQL"],
      related: [
        { slug: "software", name: "Software" },
        { slug: "it-systems", name: "IT and systems" },
        { slug: "ai-automation", name: "AI and automation" }
      ],
      faqs: [
        { question: "Which cloud provider do you use?", answer: "Whichever fits the problem and your constraints — we are most experienced with AWS and GCP, and we avoid lock-in where a portable option exists." },
        { question: "How do migrations avoid downtime?", answer: "By running old and new in parallel, moving traffic in controlled steps with a rollback point at each stage, and cutting over only when the new path has proven itself." },
        { question: "Who has access to our infrastructure?", answer: "Least-privilege access through your own accounts, named users, audited changes — and full ownership handed to you at any time." }
      ],
      cta: "Send your current architecture or your last incident report — that is enough for a first review."
    }
  ],
  steps: [
    {
      title: "Discover",
      text: "Interviews, data and a look at the current state before anything is drawn. Gate: a written problem statement and success measures you sign off. Output: a scoped plan."
    },
    {
      title: "Shape",
      text: "Flows, architecture and a delivery plan take shape together. Gate: agreed scope, estimate and milestones. Output: prototypes and a prioritised build backlog."
    },
    {
      title: "Build",
      text: "Design and engineering run in short cycles with demos you can click. Gate: review at every milestone. Output: tested software in a staging environment."
    },
    {
      title: "Launch",
      text: "Deployment, monitoring and a documented release. Gate: your approval against agreed go-live criteria. Output: a live product with rollback and runbooks."
    },
    {
      title: "Improve",
      text: "We watch real usage and iterate on evidence. Gate: a regular review of what changed and what it moved. Output: measured improvements and the next prioritised step."
    }
  ],
  expectations: [
    { title: "Clear scoping", place: "Written scope, assumptions and exclusions before build" },
    { title: "Direct founder contact", place: "You speak with the person accountable for delivery" },
    { title: "Maintainable engineering", place: "Code review, version control and tests as standard" },
    { title: "Documented handover", place: "Repositories, docs and credentials are yours" },
    { title: "Integration thinking", place: "New tools designed around the systems you have" },
    { title: "Support after launch", place: "Monitoring, fixes and a clear support boundary" }
  ],
  studioShots: [
    {
      className: "shot shot--wide",
      img: {
        src: "https://images.unsplash.com/photo-1787647559705-d2ad3322020e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3JlYXRpdmUlMjB0ZWFtJTIwbWVldGluZyUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMjA5NzQ5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&h=300&q=60",
        width: "1400",
        height: "933",
        alt: "A team working together around a desk in a colourful studio"
      }
    },
    {
      className: "shot shot--tall",
      img: {
        src: "https://images.unsplash.com/photo-1643373977342-73cfc7cc0c5e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGVvcGxlJTIwbGF1Z2hpbmclMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTIwOTc1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&h=280&q=60",
        width: "900",
        height: "1200",
        alt: "Two colleagues laughing together on a blue chair"
      }
    },
    {
      className: "shot shot--tall",
      img: {
        src: "https://images.unsplash.com/photo-1745434159123-4908d0b9df94?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVvcGxlJTIwbGF1Z2hpbmclMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTIwOTc1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&h=267&q=60",
        width: "900",
        height: "1200",
        alt: "A smiling designer standing in front of a warm wall"
      }
    },
    {
      className: "shot shot--wide",
      img: {
        src: "https://images.unsplash.com/photo-1787647560262-ebfcf6c5f979?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y3JlYXRpdmUlMjB0ZWFtJTIwbWVldGluZyUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMjA5NzQ5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&h=307&q=60",
        width: "1400",
        height: "933",
        alt: "Four people collaborating around a table seen from above"
      }
    },
    {
      className: "shot shot--wide",
      img: {
        src: "https://images.unsplash.com/photo-1623652653308-d49d335c92eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&h=293&q=60",
        width: "1400",
        height: "933",
        alt: "A team discussing ideas in front of a wall of notes"
      }
    }
  ],
  journalShots: [
    {
      src: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29uZmVyZW5jZSUyMHN0YWdlJTIwYXVkaWVuY2UlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTIwOTc3M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&h=713&q=60",
      width: "1000",
      height: "1250",
      alt: "A speaker on a stage addressing a large audience in a dim hall"
    },
    {
      src: "https://images.unsplash.com/photo-1783094269325-4ba186e8e01b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2VydmljZSUyMGRlc2slMjBjdXN0b21lciUyMHNtaWxpbmd8ZW58MXwwfHx8MTc5MTIwOTc3NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&h=713&q=60",
      width: "1000",
      height: "1250",
      alt: "A smiling woman working on a laptop at a bright desk"
    },
    {
      src: "https://images.unsplash.com/photo-1581080247486-57989c1f14ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cHJpbnRlZCUyMG1hZ2F6aW5lJTIwcGFnZXMlMjB0eXBvZ3JhcGh5fGVufDF8MHx8fDE3OTEyMDk3NzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&h=713&q=60",
      width: "1000",
      height: "1250",
      alt: "Bold yellow and blue type printed on a box"
    },
    {
      src: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&h=713&q=60",
      width: "1000",
      height: "1250",
      alt: "Handwritten sticky notes pinned to a corkboard after a research session"
    }
  ],
  faqs: [
    {
      question: "How does a project start?",
      answer: "Send the form on the contact page or email hello@verendal.com with the problem you are trying to solve. If it looks like a fit, we run a scoped discovery so you get a written plan and an estimate before any build commitment."
    },
    {
      question: "Who will I be working with?",
      answer: "Verendal is founder-led. You work directly with the people doing the work, including Ali Hassan, rather than through layers of account management."
    },
    {
      question: "Who owns the code and the accounts?",
      answer: "You do. Repositories, cloud accounts, designs and documentation are created in your name or handed over in full at the end of the engagement."
    },
    {
      question: "Can you work with the systems we already have?",
      answer: "Yes — most engagements involve existing tools. We map what you run today, integrate where it makes sense, and tell you plainly when a replacement is the cheaper path."
    },
    {
      question: "How do you handle security and maintenance?",
      answer: "Version control, code review, least-privilege access and documented releases as standard. After launch we offer monitoring, fixes and maintenance within agreed support boundaries."
    }
  ],
  site: {
    about: {
      title: "About Verendal",
      lead: "Verendal is a software and digital solutions company based in Sialkot, Punjab, Pakistan, working with businesses in the United States, United Kingdom, Europe, Australia and Canada.",
      blocks: [
        {
          h: "Why we exist",
          p: "Most organisations do not need more software — they need the right software, built so it can still be changed in two years. Verendal exists to design, build, automate and improve digital products and technology systems for teams that want a partner accountable for the outcome, not just the output."
        },
        {
          h: "How we are organised",
          p: "Verendal is founder-led. Ali Hassan owns delivery and is involved in the work directly, assembling the right capability for each scoped engagement rather than carrying a large fixed department. That keeps communication short, decisions honest and the plan matched to the problem in front of us."
        },
        {
          h: "What clients can expect",
          p: "A written scope before any build, direct communication with the people doing the work, code and accounts that belong to you, documentation with every handover, and post-launch support with boundaries that are agreed in advance rather than discovered during an incident."
        },
        {
          h: "Where we work",
          p: "Our operating base is Sialkot, Punjab, Pakistan. Our primary markets are the United States, the United Kingdom, Europe, Australia and Canada, and most collaboration runs asynchronously with scheduled calls across time zones."
        }
      ]
    },
    technology: {
      title: "Technology and engineering",
      lead: "How we choose what to build with, by layer and by problem — not by logo wall.",
      blocks: [
        {
          h: "Product and interface",
          p: "Component-driven front-ends built on design tokens so what is designed is what ships. Semantic HTML, accessible interaction and performance budgets are part of the definition of done, not a clean-up phase."
        },
        {
          h: "Application and data",
          p: "Typed application code with clear service boundaries, APIs documented as they are built, and a data model chosen for how the product will actually be queried. We prefer boring, well-understood databases over novelty."
        },
        {
          h: "AI and integrations",
          p: "Model-backed features are wrapped in evaluation, fallbacks and human review. Integrations are treated as contracts: versioned, monitored and designed to fail visibly rather than silently."
        },
        {
          h: "Infrastructure and delivery",
          p: "Infrastructure as code, automated pipelines and small, reversible releases. Environments are reproducible from the repository, so a new machine or a recovery is a procedure rather than an emergency."
        },
        {
          h: "Operations and security",
          p: "Least-privilege access, secrets in environment variables, monitoring with alerts that reach a human, and backups that have been restored at least once. We document support boundaries so responsibility is never ambiguous."
        },
        {
          h: "How we choose",
          p: "Technology is selected to fit the problem, the team who will maintain it and the constraints you actually have. We name only tools Verendal works with competently, and we write down the trade-offs — cost against reliability, speed against lock-in — so decisions stay explainable long after launch."
        }
      ]
    },
    privacy: {
      title: "Privacy policy",
      lead: "What we collect when you contact us, why we collect it, and what we do with it.",
      blocks: [
        {
          h: "What we collect",
          p: "When you send the contact form we receive your name, work email, project type, optional company, phone number and budget, your project context, and your consent record. The newsletter form collects only your email address. We do not collect unnecessary personal data and we do not build file uploads."
        },
        {
          h: "Why we use it",
          p: "To answer your enquiry, assess whether we can help, prepare a proposal if there is a fit, and — only if you opted in — send occasional project updates. We do not sell your information and we do not use it for unrelated marketing."
        },
        {
          h: "Who can see it",
          p: "The contact form sends your enquiry to our team by email. Newsletter requests use your email app and reach us when you send the draft. We keep these messages in our business inbox. Our hosting and email providers process the information needed to deliver them."
        },
        {
          h: "Retention",
          p: "Enquiries we do not proceed with are deleted on request or after a reasonable period; records connected to a project are kept for as long as contract and accounting obligations require."
        },
        {
          h: "Your rights",
          p: "You can ask what we hold about you, request correction or deletion, or withdraw consent at any time by emailing hello@verendal.com. We respond to verified requests without unnecessary friction."
        },
        {
          h: "Cookies and analytics",
          p: "This website does not set advertising cookies. If analytics are added later, this policy will be updated before they are enabled."
        }
      ]
    },
    terms: {
      title: "Terms of use",
      lead: "The conditions for using this website and how we treat the material on it.",
      blocks: [
        {
          h: "Using this site",
          p: "You may browse, share links to and quote from this site for legitimate business purposes. You may not attempt to disrupt it, scrape it at scale, or present its content as your own."
        },
        {
          h: "Content and accuracy",
          p: "We write our own copy and label concepts, prototypes and internal work as such. Case studies are published only with permission and reflect confirmed facts at the time of publication. Nothing on this site is a guarantee of commercial outcomes."
        },
        {
          h: "Intellectual property",
          p: "Unless stated otherwise, the content of this site belongs to Verendal. Client work shown here remains the property of its respective owners and appears with permission. The Verendal logo and identity may not be altered or reused without approval."
        },
        {
          h: "Engagements",
          p: "Website terms do not govern project work. Every engagement is governed by its own proposal and agreement, including scope, fees, responsibilities and change process."
        },
        {
          h: "External links",
          p: "Links to third-party sites are provided for context. We are not responsible for their content, availability or privacy practices."
        },
        {
          h: "Liability and governing law",
          p: "The site is provided as-is without warranties of any kind. To the extent permitted by law, Verendal is not liable for losses arising from reliance on its content. These terms are governed by the laws of Pakistan."
        }
      ]
    }
  }
};

export default CONTENT;
