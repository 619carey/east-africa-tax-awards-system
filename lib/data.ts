import type { AwardCategory } from "./types";

export const awardCategories: AwardCategory[] = [
  {
    id: "in-house-tax-awards",
    title: "In-House Tax Awards",
    image: "/professional-office-building-with-modern-tax-depar.png",
    purpose: `To honor outstanding professionals and teams driving excellence in internal tax functions—where tax is not treated as a compliance afterthought, but as a strategic, ethical, and operational cornerstone of institutional performance.`,
    subtypes: [
      {
        title: "In-House Tax Leader of the Year",
        description:
          "Recognizes a senior tax executive whose leadership has driven organizational tax strategy, embedded compliance into risk management, and cultivated a culture of ethics and accountability.",
        eligibility:
          "Open to heads or lead executives of in-house tax functions in corporate or public institutions active in East Africa.",
      },
      {
        title: "In-House Transfer Pricing Leader of the Year",
        description:
          "For professionals excelling in intercompany pricing strategy, aligning with OECD/EAC standards, and defending audits effectively.",
        eligibility:
          "Nominees must lead or play a key role in transfer pricing initiatives within their organization.",
      },
      {
        title: "In-House Indirect Tax Leader of the Year",
        description:
          "Acknowledges outstanding management of VAT, customs, and excise tax that improves operational efficiency and compliance.",
        eligibility:
          "Professionals responsible for indirect tax portfolios in private or government tax functions.",
      },
      {
        title: "In-House Rising Star of the Year",
        description:
          "Celebrates professionals under 35 demonstrating innovation, technical strength, and strong potential for leadership.",
        eligibility:
          "Open to in-house tax professionals aged 35 or under with at least 3 years' experience.",
      },
      {
        title: "Tax Department of the Year",
        description:
          "Honors a high-performing in-house team showing excellence in compliance, audit readiness, digital transformation, and governance.",
        eligibility:
          "Entire in-house tax departments of East African organizations, judged on team performance metrics.",
      },
    ],
  },
  {
    id: "private-practice-awards",
    title: "Private Practice Awards",
    image: "/modern-law-firm-office-with-tax-professionals-work.png",
    purpose: `To recognize tax professionals and firms delivering exceptional advisory, litigation, and compliance services across East Africa.`,
    subtypes: [
      {
        title: "SME Tax Practice of the Year",
        description:
          "For firms delivering high-quality, accessible tax services tailored to small and medium-sized enterprises.",
        eligibility:
          "Accounting or law firms focused on SME tax services with operations in East Africa.",
      },
      {
        title: "Emerging Tax Practice of the Year",
        description:
          "Recognizes new firms (≤3 years) showing rapid growth, innovation, and client impact.",
        eligibility:
          "Tax practices established within the last three years active in the region.",
      },
      {
        title: "Transfer Pricing Practice of the Year",
        description:
          "For excellence in TP advisory, audit defense, and alignment with OECD and regional frameworks.",
        eligibility:
          "Firms with dedicated transfer pricing teams demonstrating successful client outcomes.",
      },
      {
        title: "Tax Practitioner of the Year",
        description:
          "For a senior advisor shaping tax discourse and practice at national or regional level.",
        eligibility:
          "Individual senior tax advisors with demonstrable influence on policy or practice.",
      },
    ],
  },
  {
    id: "tax-technology-fintech-awards",
    title: "Tax Technology & Fintech Awards",
    image: "/digital-technology-dashboard-with-tax-software-int.png",
    purpose: `To celebrate the platforms, digital tools, and fintech solutions redefining how tax is administered, paid, and monitored in East Africa.`,
    subtypes: [
      {
        title: "Tax Technology Platform of the Year",
        description:
          "Honors a comprehensive digital solution offering full-spectrum tools for tax filing, reconciliation, audit readiness, and reporting across jurisdictions.",
        eligibility:
          "Platforms with live deployments in at least two East African markets.",
      },
      {
        title: "Best SME Tax Tech Solution",
        description:
          "Awarded to a platform simplifying compliance for MSMEs—through tools like automated returns, e-invoicing, turnover tax capture, and user-friendly VAT/PAYE modules.",
        eligibility:
          "Solutions with documented SME user base growth over the last year.",
      },
      {
        title: "Best Enterprise Tax Automation Solution",
        description:
          "Recognizes an advanced ERP, SaaS, or managed service platform delivering seamless statutory compliance across payroll, VAT, withholding, and real-time reporting.",
        eligibility:
          "Enterprise-grade platforms with minimum 10 corporate clients.",
      },
    ],
  },
  {
    id: "tax-policy-advocacy-awards",
    title: "Tax Policy & Advocacy Awards",
    image: "/government-building-with-policy-makers-discussing-.png",
    purpose: `To recognize individuals, institutions, and coalitions driving public interest–led transformation of East Africa's fiscal landscape.`,
    subtypes: [
      {
        title: "Tax Justice Trailblazer Award",
        description:
          "Honors a public interest actor whose advocacy, litigation, or civic mobilization has redefined fairness, transparency, and accountability in taxation.",
        eligibility:
          "NGOs, journalists, or activists with demonstrable impact on tax justice issues.",
      },
      {
        title: "Legislative Leadership in Tax Reform Award",
        description:
          "Recognizes a lawmaker demonstrating technical rigor and civic responsiveness in sponsoring impactful tax legislation.",
        eligibility:
          "Elected officials or parliamentary committees with major tax reform bills in 2024–2025.",
      },
    ],
  },
];
