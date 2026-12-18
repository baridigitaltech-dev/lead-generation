import type { FunnelConfig } from "../../lib/types";

export const leadGeneration: FunnelConfig = {
  slug: "lead-generation",
  trackingId: "lead_generation",
  theme: "lead-generation",
  solutionFirst: true,
  name: "Lead Generation",
  services: ["Lead Generation Systems and Funnels"],
  primaryService: "Lead Generation Systems and Funnels",
  seoTitle: "Lead Generation Funnels & CRM Systems | Bari Digital",
  seoDescription:
    "Connect landing pages, lead qualification, CRM and follow-up workflows into a customer acquisition system. Book a strategy call with Bari Digital.",
  hero: {
    eyebrow: "From enquiries to sales opportunities",
    headline: "Stop Letting Potential Customers\nSlip Through the Cracks.",
    lede: "Build a customer acquisition system that connects landing pages, lead capture, qualification, CRM and follow-ups — so more of the interest your business generates has a clear path to a sales conversation.",
    note: "Let's identify where opportunities may be getting lost between your marketing and your sales process.",
    points: ["Conversion-Focused Landing Pages", "Structured Lead Qualification", "Connected Follow-up Systems"],
  },
  problemsTitle: "More Leads Won't Fix a Broken Sales Journey.",
  problemsLede:
    "Generating interest is only the first step. If enquiries are poorly qualified, scattered across different channels or followed up too late, additional marketing may simply create more of the same problems.",
  problems: [
    {
      title: "Traffic Without Action",
      body: "Visitors arrive but have no clear reason to enquire.",
    },
    {
      title: "Low-Quality Enquiries",
      body: "Your sales team spends time speaking with prospects who aren't a suitable fit.",
    },
    {
      title: "Missed Follow-ups",
      body: "Potential opportunities get buried in inboxes, WhatsApp messages or spreadsheets.",
    },
    {
      title: "Disconnected Tools",
      body: "Landing pages, forms and sales systems operate separately.",
    },
    {
      title: "Inconsistent Appointments",
      body: "The process for turning enquiries into booked calls is unclear or entirely manual.",
    },
    {
      title: "Limited Conversion Visibility",
      body: "It's difficult to identify which part of the customer journey needs improvement.",
    },
  ],
  solution: {
    eyebrow: "The system",
    title: "One Connected Journey. From First Click to Sales Conversation.",
    lede: "Bari Digital's proposed acquisition system brings these components together instead of treating each one as an isolated marketing task.",
    journey: ["Attract", "Capture", "Qualify", "Follow Up", "Book", "Measure"],
    points: [
      { title: "Attract", body: "Send relevant visitors to a focused offer." },
      { title: "Capture", body: "Give prospects a clear reason to submit an enquiry." },
      { title: "Qualify", body: "Collect information that helps establish customer fit." },
      { title: "Follow Up", body: "Connect leads to timely, relevant next steps." },
      { title: "Book", body: "Make it easy for suitable prospects to schedule a call." },
      { title: "Measure", body: "Track how enquiries progress through the sales journey." },
    ],
  },
  outcomesTitle: "Give Your Sales Team a Better Starting Point.",
  outcomes: [
    {
      title: "Capture Opportunities More Reliably",
      body: "Organize enquiries into a consistent capture process.",
    },
    {
      title: "Spend More Time on Relevant Prospects",
      body: "Use qualification questions to help identify suitable leads.",
    },
    {
      title: "Reduce Follow-up Gaps",
      body: "Create defined next steps and connected workflows.",
    },
    {
      title: "Make Customer Acquisition Measurable",
      body: "Understand where enquiries originate and how they progress.",
    },
    {
      title: "Build Infrastructure That Supports Growth",
      body: "Create a system that can accommodate future campaigns and business expansion.",
    },
  ],
  packagesTitle: "Customer Acquisition Systems for Every Stage of Growth.",
  packagesLede:
    "Start with a clearer way to capture enquiries, connect that capture to follow-up, or build a system that can hold more than one offer.",
  packageFootnote:
    "Advertising management, advertising spend, lead volume, CRM subscriptions and third-party costs are not included unless explicitly agreed in the final scope.",
  footerNote:
    "We connect landing pages, qualification, and follow-up so an enquiry has a path to a sales conversation. Scope is confirmed in your proposal before work begins.",
  packages: [
    {
      id: "lead-capture",
      category: "01 / Capture",
      name: "Lead Capture System",
      service: "Lead Generation Systems and Funnels",
      description: "Create a focused digital journey that makes it easier for potential customers to enquire.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Lead Capture System.",
      features: [
        "Offer and customer journey planning",
        "Conversion-focused landing page",
        "Lead capture form",
        "Thank-you page",
        "WhatsApp integration",
        "Basic conversion tracking",
        "Mobile optimization",
      ],
    },
    {
      id: "lead-conversion",
      category: "02 / Convert",
      name: "Lead Generation & Conversion System",
      service: "Lead Generation Systems and Funnels",
      recommended: true,
      description: "Connect your landing page, qualification process and follow-ups into a more structured sales journey.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Lead Generation & Conversion System.",
      features: [
        "Customer acquisition funnel",
        "Conversion-focused landing page copy",
        "Landing page design and development",
        "Multi-step lead qualification",
        "CRM pipeline configuration",
        "Automated follow-up workflows",
        "Appointment booking integration",
        "Lead attribution and tracking",
        "Funnel testing",
      ],
    },
    {
      id: "acquisition-infrastructure",
      category: "03 / Scale",
      name: "Complete Acquisition Infrastructure",
      service: "Lead Generation Systems and Funnels",
      description: "Build a more advanced acquisition system for multiple offers, audiences or sales teams.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Complete Acquisition Infrastructure package.",
      features: [
        "Multi-funnel architecture",
        "Dedicated offer landing pages",
        "Advanced lead segmentation",
        "CRM workflow configuration",
        "Lead assignment and routing",
        "Multi-stage follow-up journeys",
        "Sales pipeline reporting",
        "Relevant system integrations",
        "Optimization and support planning",
      ],
    },
  ],
  comparison: {
    title: "What Happens After Someone Clicks Your Ad?",
    eyebrow: "Illustrative workflow",
    note: "This is an illustrative workflow comparison. It is not a verified client result, and it does not show lead volume or revenue.",
    beforeLabel: "Disconnected journey",
    afterLabel: "Connected journey",
    before: ["Ad or referral", "Generic website", "Contact form", "Scattered inbox", "Unclear follow-up"],
    after: ["Relevant traffic", "Focused landing page", "Qualification", "CRM", "Follow-up", "Booked sales conversation"],
  },
  processTitle: "Fix the Customer Journey Before Scaling Traffic.",
  processLede: "A delivery date is written in the proposal, after the journey is agreed. It is not printed here.",
  process: [
    {
      title: "Review Your Current Acquisition Process",
      body: "Understand your offer, customers and existing lead journey.",
    },
    {
      title: "Identify Conversion Gaps",
      body: "Map the steps where enquiries may be losing momentum.",
    },
    {
      title: "Build the Relevant System",
      body: "Connect agreed landing pages, CRM, forms and workflows.",
    },
    {
      title: "Test and Measure",
      body: "Verify submission, routing, booking and conversion tracking.",
    },
  ],
  strategyOffer: {
    title: "Discover Where Your Business May Be Losing Sales Opportunities.",
    body: "Before investing more in customer acquisition, understand whether your existing process is making the most of the interest it already generates.",
    points: [
      "Your current lead sources",
      "Your offer and target customers",
      "Your enquiry-to-sale journey",
      "Qualification and follow-up gaps",
      "Landing page and CRM requirements",
      "The most relevant next steps",
    ],
  },
  faqs: [
    {
      question: "Is this a lead generation agency service?",
      answer:
        "This page is about the system that receives and moves an enquiry: landing pages, forms, qualification, CRM, and follow-up. It does not promise a number of leads. How many people arrive still depends on your offer, your market, and how they find you.",
    },
    {
      question: "Do you manage advertising campaigns?",
      answer:
        "Paid advertising management is not part of these packages. Ad spend and campaign management stay with you, or with a media partner, unless a written proposal says otherwise. This work is the path an enquiry takes after someone arrives.",
    },
    {
      question: "Can you improve my existing funnel?",
      answer:
        "Yes, when the current pages and tools can support the agreed changes. If they cannot, the proposal explains what can stay and what needs to be replaced.",
    },
    {
      question: "Can you integrate my existing CRM?",
      answer:
        "A CRM connection can be part of the scope when the CRM is named in the proposal and access is available. The Lead Capture System does not assume a CRM pipeline. The larger packages include CRM configuration only when it is agreed.",
    },
    {
      question: "Can enquiries be routed through WhatsApp?",
      answer:
        "Yes, when WhatsApp is one of the agreed next steps. The message, the fields you collect, and who receives the enquiry are written into the proposal.",
    },
    {
      question: "How does lead qualification work?",
      answer:
        "The form asks the questions you need in order to tell a suitable enquiry from one that is not. Those questions are agreed with you. This page does not set your sales rules.",
    },
    {
      question: "Will this work for my industry?",
      answer:
        "The structure is a clear offer, a way to enquire, a way to judge fit, and a way to follow up. Whether that fits your business is decided on the strategy call, after we look at how you sell.",
    },
    {
      question: "Can you guarantee leads or sales?",
      answer:
        "No. A clearer path can make an enquiry easier to capture and follow up. Lead volume, lead quality, sales conversations, and demand still depend on the offer, the market, and the people doing the selling.",
    },
    {
      question: "Is ongoing optimization available?",
      answer:
        "Ongoing optimization is a separate agreement. It is not assumed by these packages. A support plan can be included in the proposal when you want one.",
    },
  ],
  proof: [],
  whatsappMessage:
    "Hi Bari Digital, I'd like to discuss building a lead generation funnel and improving my customer acquisition and follow-up process.",
  mockup: {
    variant: "pipeline",
    kicker: "Illustrative workflow",
    title: "From the click to a booked call",
    rows: [
      { label: "Arrive", value: "A focused page" },
      { label: "Enquire", value: "A clear next step" },
      { label: "Continue", value: "Qualification and follow-up" },
    ],
  },
  midCta: {
    title: "Connect the steps before you buy more traffic.",
    body: "Book a strategy call to look at where enquiries are getting lost between the first click and the sales conversation.",
  },
  finalCta: {
    title: "Make Every Enquiry Easier to Capture, Qualify and Follow Up.",
    body: "Let's build a clearer journey between the people interested in your business and the team responsible for converting that interest into customers.",
  },
};
