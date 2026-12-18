import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { funnels } from "./funnels";
import { services } from "./options";
import { developedWebsites } from "./work";

const pricePattern = /[$€£₹]|\b(?:INR|USD|Rs\.?)\b|most popular|\d+\s*%|\b\d+\s*(?:day|days|week|weeks|month|months)\b/i;

describe("funnel configuration", () => {
  it("publishes the landing pages", () => {
    assert.equal(funnels.length, 8);
    assert.deepEqual(
      funnels.map((funnel) => funnel.slug),
      [
        "website-growth",
        "product-launch",
        "web-development",
        "ui-ux-design",
        "app-development",
        "custom-systems",
        "lead-generation",
        "content-growth",
      ],
    );
  });

  it("keeps the website growth funnel on the approved brief", () => {
    const funnel = funnels.find((item) => item.slug === "website-growth");
    assert.ok(funnel);
    assert.equal(funnel.trackingId, "website_growth");
    assert.equal(funnel.theme, "website-growth");
    assert.equal(funnel.problems.length, 6);
    assert.equal(funnel.outcomes.length, 4);
    assert.equal(funnel.solution.journey?.length, 5);
    assert.equal(funnel.comparison?.before.length, 5);
    assert.equal(funnel.faqs.length, 9);
    assert.equal(
      funnel.whatsappMessage,
      "Hi Bari Digital, I'd like to discuss improving my business website. Can we explore the available website packages?",
    );
    assert.equal(funnel.seoTitle, "Website Development & Redesign for Businesses | Bari Digital");
    assert.equal(funnel.packages.filter((item) => item.recommended).length, 1);
    assert.equal(funnel.proof.length, 0);
    assert.equal(developedWebsites.length, 6);
    assert.deepEqual(
      developedWebsites.map((site) => site.href),
      [
        "https://lifethroughlens.pages.dev/",
        "https://littlegalaxies-play.pages.dev/",
        "https://redjarvis.pages.dev/",
        "https://homefix-seven-ashen.vercel.app/",
        "https://www.kinglandwaffle.com/",
        "https://crimsonjarvis.pages.dev/",
      ],
    );
  });

  it("keeps the product launch funnel on the approved brief", () => {
    const funnel = funnels.find((item) => item.slug === "product-launch");
    assert.ok(funnel);
    assert.equal(funnel.trackingId, "product_launch");
    assert.equal(funnel.theme, "product-launch");
    assert.equal(funnel.problems.length, 6);
    assert.equal(funnel.outcomes.length, 4);
    assert.equal(funnel.solution.journey?.length, 6);
    assert.equal(funnel.showcase?.items.length, 6);
    assert.equal(funnel.comparison, undefined);
    assert.equal(funnel.process.length, 5);
    assert.equal(funnel.faqs.length, 9);
    assert.equal(
      funnel.whatsappMessage,
      "Hi Bari Digital, I have a digital product or application idea and would like to discuss its design and development.",
    );
    assert.equal(funnel.seoTitle, "App, MVP & Software Development for Startups | Bari Digital");
    assert.equal(funnel.packages[1]?.name, "MVP Development");
    assert.deepEqual(
      funnel.packages.map((item) => item.whatsappMessage),
      [
        "Hello Bari Digital, I would like to talk about the Product Blueprint & UI/UX package.",
        "Hello Bari Digital, I would like to talk about the MVP Development package.",
        "Hello Bari Digital, I would like to talk about the Custom Product Development package.",
      ],
    );
    assert.equal(funnel.packages.filter((item) => item.recommended).length, 1);
    assert.equal(funnel.proof.length, 0);
    assert.equal(funnel.services.includes("Web Development"), false);
  });

  it("keeps the lead generation funnel on the approved brief", () => {
    const funnel = funnels.find((item) => item.slug === "lead-generation");
    assert.ok(funnel);
    assert.equal(funnel.trackingId, "lead_generation");
    assert.equal(funnel.theme, "lead-generation");
    assert.equal(funnel.solutionFirst, true);
    assert.equal(funnel.problems.length, 6);
    assert.equal(funnel.solution.journey?.length, 6);
    assert.equal(funnel.solution.points.length, 6);
    assert.equal(funnel.outcomes.length, 5);
    assert.equal(funnel.comparison?.before.length, 5);
    assert.equal(funnel.comparison?.after.length, 6);
    assert.equal(funnel.process.length, 4);
    assert.equal(funnel.faqs.length, 9);
    assert.equal(
      funnel.whatsappMessage,
      "Hi Bari Digital, I'd like to discuss building a lead generation funnel and improving my customer acquisition and follow-up process.",
    );
    assert.equal(funnel.seoTitle, "Lead Generation Funnels & CRM Systems | Bari Digital");
    assert.equal(funnel.packages[1]?.name, "Lead Generation & Conversion System");
    assert.equal(funnel.packages.filter((item) => item.recommended).length, 1);
    assert.equal(funnel.proof.length, 0);
  });

  it("covers every catalog service and gives each page three packages", () => {
    const covered = new Set(funnels.flatMap((funnel) => funnel.services));
    for (const service of services) assert.equal(covered.has(service), true);
    for (const funnel of funnels) {
      assert.equal(funnel.packages.length, 3);
      assert.equal(funnel.packages.filter((item) => item.recommended).length, 1);
      assert.equal(funnel.packages[1]?.recommended, true);
      assert.equal(funnel.proof.length, 0);
      assert.ok(funnel.seoTitle.length > 20);
      assert.ok(funnel.seoDescription.length > 40);
      assert.ok(funnel.whatsappMessage.includes("Bari Digital"));
      for (const item of funnel.packages) {
        assert.equal(services.includes(item.service as (typeof services)[number]), true);
        const text = `${item.name} ${item.description} ${item.features.join(" ")}`;
        assert.equal(pricePattern.test(text), false, `${funnel.slug}/${item.id} contains a pricing or timeline claim`);
      }
    }
  });
});

describe("conversion events", () => {
  it("does not record a successful lead from the thank-you page", () => {
    const source = readFileSync(new URL("../app/thank-you/page.tsx", import.meta.url), "utf8");
    assert.equal(source.includes("lead_submitted"), false);
    assert.equal(source.includes("booking_confirmed"), false);
  });
});
