import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Fazero International" },
      {
        name: "description",
        content: "Explore Employer of Record, payroll, and CRM support from Fazero International.",
      },
      { property: "og:title", content: "Services | Fazero International" },
      {
        property: "og:description",
        content: "Explore Employer of Record, payroll, and CRM support from Fazero International.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const offerings = [
  {
    id: "eor",
    title: "Employer of Record",
    short: "Hire in a new market with a partner by your side.",
    icon: BriefcaseBusiness,
    eyebrow: "EMPLOYMENT, MADE CLEAR",
    intro:
      "Grow your team internationally with employment administration and local coordination shaped around your needs.",
    features: [
      "Employment administration support",
      "Onboarding and employee documentation coordination",
      "Ongoing people and HR support",
      "A clear point of contact for your team",
    ],
  },
  {
    id: "payroll",
    title: "Payroll Services",
    short: "Keep people paid and your processes in rhythm.",
    icon: CircleDollarSign,
    eyebrow: "PAYROLL, WITHOUT THE GUESSWORK",
    intro:
      "Bring payroll processing and people records into a steady monthly routine, with clear communication along the way.",
    features: [
      "Payroll processing coordination",
      "Employee pay and record administration",
      "Deductions and contribution coordination",
      "Monthly payroll reporting support",
    ],
  },
  {
    id: "crm",
    title: "CRM Services",
    short: "Make your customer workflows easier to use.",
    icon: Layers3,
    eyebrow: "SYSTEMS THAT WORK FOR PEOPLE",
    intro:
      "Set up and improve CRM workflows so teams can organize information, follow through, and work with more clarity.",
    features: [
      "CRM setup and configuration support",
      "Workflow and data organization",
      "Team onboarding and practical training",
      "Ongoing improvements and support",
    ],
  },
] as const;

const regions = [
  {
    name: "United States",
    label: "AMERICAS",
    detail: "Employment, payroll, and people operations support for teams growing in the US.",
  },
  {
    name: "Australia",
    label: "ASIA-PACIFIC",
    detail: "A connected way to coordinate hiring and payroll as your Australia team takes shape.",
  },
  {
    name: "Europe",
    label: "EUROPE",
    detail: "A clear partner for coordinating people operations across European markets.",
  },
];

function ServicesPage() {
  const [activeId, setActiveId] = useState<(typeof offerings)[number]["id"]>("eor");
  const activeOffer = offerings.find((item) => item.id === activeId);

  return (
    <main>
      <section className="page-hero section-wrap">
        <div className="page-hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> What we do
          </p>
          <h1>
            One partner.
            <br />
            <em>Three ways forward.</em>
          </h1>
          <p className="hero-lede">
            Employment, payroll, and CRM support that makes it easier to focus on the people behind
            your growth.
          </p>
          <Link to="/" hash="contact" className="button button-dark">
            Let’s plan your next step <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="page-hero-aside">
          <div className="aside-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <div>
              <Sparkles size={29} />
            </div>
          </div>
          <p className="caption-label">CONNECTED BY DESIGN</p>
          <p>
            From the first employment conversation to the everyday systems, our services work better
            together.
          </p>
        </div>
      </section>

      <section className="section section-wrap service-detail-section">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">Support that meets you where you are</p>
            <h2>
              Choose your focus.
              <br />
              <em>We’ll help with the details.</em>
            </h2>
          </div>
          <p className="section-intro">
            Explore each service to see the kind of practical support we can shape around your team.
          </p>
        </div>
        <div className="service-explorer">
          <div className="service-tab-list" role="tablist" aria-label="Fazero services">
            {offerings.map((offer, index) => {
              const Icon = offer.icon;
              const active = activeId === offer.id;
              return (
                <button
                  key={offer.id}
                  id={`service-tab-${offer.id}`}
                  className={`service-tab${active ? " is-active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="service-tab-panel"
                  onClick={() => setActiveId(offer.id)}
                >
                  <span className="service-tab-number">0{index + 1}</span>
                  <span className="service-tab-icon">
                    <Icon size={18} />
                  </span>
                  <span className="service-tab-text">
                    <strong>{offer.title}</strong>
                    <small>{offer.short}</small>
                  </span>
                  <ArrowUpRight className="service-tab-arrow" size={17} />
                </button>
              );
            })}
          </div>
          {activeOffer && (
            <article
              id="service-tab-panel"
              className="service-detail-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${activeOffer.id}`}
            >
              <div className="detail-panel-top">
                <span className="caption-label">{activeOffer.eyebrow}</span>
                <span className="detail-panel-icon">
                  <activeOffer.icon size={20} />
                </span>
              </div>
              <h3>{activeOffer.title}</h3>
              <p className="detail-panel-intro">{activeOffer.intro}</p>
              <div className="feature-list">
                {activeOffer.features.map((feature) => (
                  <div className="feature-row" key={feature}>
                    <span>
                      <Check size={13} />
                    </span>
                    {feature}
                  </div>
                ))}
              </div>
              <Link to="/" hash="contact" className="text-link">
                Talk through this service <ArrowRight size={16} />
              </Link>
            </article>
          )}
        </div>
      </section>

      <section className="service-regions-section">
        <div className="container">
          <div className="section-heading section-heading-split">
            <div>
              <p className="eyebrow eyebrow-light">Support that travels with your plans</p>
              <h2>
                Three regions.
                <br />
                <em>One connected approach.</em>
              </h2>
            </div>
            <p className="section-intro section-intro-light">
              Every market is different. We begin by learning what your people need, then help bring
              the right operations together.
            </p>
          </div>
          <div className="region-card-grid">
            {regions.map((region, index) => (
              <article className="region-card" key={region.name}>
                <div className="region-card-top">
                  <span>0{index + 1}</span>
                  <span className="region-card-globe">
                    <span />
                  </span>
                </div>
                <p className="caption-label">{region.label}</p>
                <h3>{region.name}</h3>
                <p>{region.detail}</p>
                <span className="region-card-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta section-wrap">
        <div className="closing-cta-mark">
          <Sparkles size={22} />
        </div>
        <div>
          <p className="eyebrow">Make your next move with confidence</p>
          <h2>
            Let’s make global growth
            <br />
            <em>feel more manageable.</em>
          </h2>
        </div>
        <Link to="/" hash="contact" className="button button-dark">
          Start a conversation <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
