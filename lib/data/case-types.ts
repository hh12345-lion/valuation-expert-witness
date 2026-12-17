import type { DetailPageItem } from "./types";

export const caseTypes: DetailPageItem[] = [
  {
    slug: "shareholder-disputes-business-valuation",
    title: "Shareholder & Partnership Dispute Valuation Expert Witness UK",
    shortTitle: "Shareholder Disputes",
    // Retargeted 2026-12-17 to shareholder and partnership dispute searches. Previously:
    // title: "Shareholder Dispute Valuation Expert Witness UK",
    // metaTitle: "Shareholder Dispute Valuation Expert Witness UK | S994 Fair Value",
    metaTitle: "Shareholder & Partnership Dispute Valuation Expert Witness",
    metaDescription:
      "Business valuation expert witnesses for UK shareholder disputes under Companies Act 2006 s994. Fair value, minority discount, and joint expert meetings.",
    paragraphs: [
      // Previously: "...Courts typically order valuation at fair value, which usually means minority discounts are disapplied and the petitioner's shares are valued as a proportionate share of the whole company."
      "Shareholder dispute valuation expert witnesses provide independent opinions on the value of shares in unfair prejudice petitions under Companies Act 2006 s994. Where a buyout is ordered, the court decides the basis of valuation. In quasi-partnership companies the petitioner's shares are often valued as a proportionate share of the whole company without a minority discount; in other cases a discount may be applied, so the expert should show the effect of each basis.",
      "Partnership and LLP disputes raise similar questions with different rules. On a partner's departure or a dissolution, the partnership or LLP agreement usually sets the basis of value, the valuation date and whether goodwill is paid for; where it is silent, the Partnership Act 1890 applies, including section 42, which can entitle an outgoing partner to a share of post-departure profits or interest at 5% a year. LLP members may also bring unfair prejudice petitions unless all members have agreed in writing to exclude that right.",
      "Business valuation methodology in S994 proceedings requires careful attention to the fair value standard. The valuation expert must address whether a minority discount is appropriate on the specific facts, justify the chosen valuation methodology (maintainable earnings, DCF, or NAV), and prepare for joint expert meetings where both parties' valuation experts seek to narrow areas of disagreement.",
      "In Inspired Education Online Ltd v Crombie [2025] EWHC 1236 (Ch), the judge found that the claimant's valuation expert's evidence was fatally undermined by instructions not consistent with commonly used definitions of market value, a lack of rigour in approach to evidence, and a somewhat partial approach. This is a strong warning to solicitors about the quality of instructions and expert independence required in valuation disputes.",
    ],
    faqs: [
      {
        question: "What is a shareholder dispute valuation?",
        answer:
          "An independent valuation of shares in a private company where shareholders disagree about value, usually in an unfair prejudice petition, a buyout under the articles or a negotiated exit. The key issues are typically the basis of value, the valuation date and whether a minority discount applies.",
      },
      {
        question: "How are businesses valued in partnership disputes?",
        answer:
          "Usually on the basis set by the partnership or LLP agreement, which may provide for capital and current accounts only or for a share of the firm's value including goodwill. Where the agreement is silent, the Partnership Act 1890 applies and the basis and date of valuation may themselves be in dispute.",
      },
      {
        question: "What is the fair value standard in S994 shareholder disputes?",
        answer:
          // Previously said courts "typically" disapply minority discounts in all s994 cases.
          "There is no single statutory definition. Where the court orders a buyout, it decides the basis of valuation to give a fair result. In quasi-partnership companies the shares are often valued pro rata without a minority discount; in other cases a discount may apply. The valuation expert should address the alternatives on the specific facts.",
      },
      {
        question: "What warning did the 2025 SPA case give about valuation expert evidence?",
        answer:
          "In Inspired Education Online Ltd v Crombie [2025] EWHC 1236 (Ch), the judge found that the claimant's valuation expert's evidence was fatally undermined by instructions not consistent with commonly used definitions of market value, a lack of rigour in approach to evidence, and a somewhat partial approach. This is a strong warning to solicitors about the quality of instructions and expert independence required in valuation disputes.",
      },
    ],
    relatedAssetTypes: [
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Goodwill & Intangibles", href: "/asset-types/goodwill-intangible-assets" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
    ],
  },
  {
    slug: "divorce-matrimonial-valuation",
    title: "Matrimonial Valuation Expert Witness UK: Divorce & Financial Remedy",
    shortTitle: "Divorce & Matrimonial",
    // Retargeted 2026-12-17 to "matrimonial valuation". Previously:
    // title: "Divorce & Matrimonial Valuation Expert Witness UK",
    // metaTitle: "Divorce & Matrimonial Valuation Expert Witness UK",
    metaTitle: "Matrimonial Valuation Expert Witness UK | Divorce Valuations",
    metaDescription:
      "Valuation expert witnesses for UK divorce and financial remedy proceedings. Business, property, and multi-asset matrimonial valuation.",
    paragraphs: [
      "Divorce and matrimonial valuation expert witnesses provide independent opinions on the value of matrimonial assets for financial remedy proceedings under the Family Procedure Rules. Complex financial remedy cases frequently require multiple valuation experts: a forensic accountant for business interests and a RICS surveyor for property are the most common combination.",
      // Previously said the relevant date is "typically the date of the FDR hearing or final hearing".
      "Courts often direct a single joint expert for each asset class separately. Property in financial remedy proceedings is valued at open market value, normally as close as practicable to the hearing at which the court will rely on it, and valuations may need updating if the market moves. RICS Red Book standards apply and the expert must comply with FPR Part 25.",
      "A matrimonial valuation usually starts with the values each party gives in Form E. Where those are disputed or uncertain, the court may give permission for expert evidence under FPR Part 25, which only allows expert evidence that is necessary to resolve the proceedings. The most common subjects are the family home and other property, shares in a family or owner-managed company, partnership interests, and pensions, which are usually addressed by a pension on divorce expert rather than a valuer.",
      "Personal goodwill is a critical issue in matrimonial business valuations. The expert must distinguish between personal goodwill (attached to the individual spouse, not transferable) and business goodwill (transferable to a buyer, has market value). Multi-asset matrimonial cases involving business interests, property, art, and chattels may require three or more valuation experts across different disciplines.",
    ],
    faqs: [
      {
        question:
          "How many valuation expert witnesses are needed in complex divorce proceedings?",
        answer:
          "In complex financial remedy cases, more than one valuation expert may be needed. A forensic accountant for business interests and a RICS surveyor for property are the most common combination. Courts often direct a single joint expert for each asset class separately.",
      },
      {
        question: "What is a matrimonial valuation?",
        answer:
          "An independent valuation of an asset for divorce or financial remedy proceedings, such as the family home, a business interest or shares, prepared under Part 25 of the Family Procedure Rules. It is usually given by a single joint expert instructed by both parties.",
      },
      {
        question: "How is property valued for divorce?",
        answer:
          "By a RICS valuer, usually instructed jointly, at open market value close to the hearing, in a report that complies with FPR Part 25 and the RICS Red Book. Either party can put written questions to the expert to clarify the report.",
      },
      {
        question: "What is the matrimonial valuation standard for property?",
        answer:
          "Property in financial remedy proceedings is valued at open market value, normally as close as practicable to the hearing at which the court relies on it. RICS Red Book standards apply and the expert must comply with FPR Part 25.",
      },
    ],
    relatedAssetTypes: [
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Art & Chattels", href: "/asset-types/art-antiques-chattels" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
      { label: "Property & Land Valuation", href: "/services#property-land-valuation" },
    ],
  },
  {
    slug: "compulsory-purchase-valuation",
    title: "Compulsory Purchase Valuation Expert Witness UK",
    shortTitle: "Compulsory Purchase",
    metaTitle: "Compulsory Purchase Valuation Expert Witness UK | CPO Compensation",
    metaDescription:
      "Valuation expert witnesses for UK compulsory purchase proceedings. Open market value, disturbance compensation, and Upper Tribunal evidence.",
    paragraphs: [
      "Compulsory purchase valuation expert witnesses provide independent opinions on the compensation payable when land and property are acquired compulsorily by public authorities. RICS surveyors provide property valuation evidence; forensic accountants address disturbance compensation and business goodwill loss.",
      "In CPO proceedings, land is valued at its open market value: the price it would achieve between a willing seller and willing buyer absent the scheme. Disturbance compensation covers losses arising from relocation, including loss of goodwill, relocation costs, and temporary loss of profits.",
      "The Upper Tribunal (Lands Chamber) is the specialist tribunal for disputed compensation in compulsory purchase proceedings. It hears expert evidence from RICS valuers and forensic accountants on both property value and disturbance compensation. Betterment deductions may apply where the scheme increases the value of retained land.",
    ],
    faqs: [
      {
        question: "How is land valued for compulsory purchase?",
        answer:
          "In CPO proceedings, land is valued at its open market value: the price it would achieve between a willing seller and willing buyer absent the scheme. RICS surveyors provide property valuation evidence; forensic accountants address disturbance compensation and business goodwill loss.",
      },
      {
        question: "What is the Upper Tribunal (Lands Chamber)?",
        answer:
          "The Upper Tribunal (Lands Chamber) is the specialist tribunal for disputed compensation in compulsory purchase proceedings. It hears expert evidence from RICS valuers and forensic accountants on both property value and disturbance compensation.",
      },
    ],
    relatedAssetTypes: [
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Plant & Machinery", href: "/asset-types/plant-machinery-valuation" },
    ],
    relatedServices: [
      { label: "Property & Land Valuation", href: "/services#property-land-valuation" },
    ],
  },
  {
    slug: "professional-negligence-valuation",
    title: "Valuation Professional Negligence Expert Witness UK",
    shortTitle: "Professional Negligence",
    metaTitle: "Valuation Professional Negligence Expert Witness UK",
    metaDescription:
      "Valuation expert witnesses for UK professional negligence claims against surveyors and accountants. SAAMCo, but-for valuation, and standard of care.",
    paragraphs: [
      "Valuation professional negligence expert witnesses provide independent opinions on whether a valuer (RICS surveyor, chartered accountant, or specialist valuer) fell below the standard of care expected of a reasonably competent professional, and quantify the loss caused by the negligent valuation.",
      "RICS valuers must comply with the RICS Red Book (Valuation Global Standards) and exercise the skill and care of a reasonably competent RICS registered valuer. An independent expert assesses whether the methodology, comparable selection, and conclusions of the defendant valuer fell below this standard.",
      "Loss is quantified as the difference between the price paid based on the negligent valuation and the price that would have been paid based on a correct valuation. For property, this is often framed as the SAAMCo cap: the difference between the valuation given and the correct valuation at the relevant date.",
    ],
    faqs: [
      {
        question: "How is loss quantified in a negligent valuation claim?",
        answer:
          "The loss is the difference between the price paid based on the negligent valuation and the price that would have been paid based on a correct valuation. For property, this is often framed as the SAAMCo cap: the difference between the valuation given and the correct valuation at the relevant date.",
      },
      {
        question: "What standard of care applies to RICS valuers?",
        answer:
          "RICS valuers must comply with the RICS Red Book (Valuation Global Standards) and exercise the skill and care of a reasonably competent RICS registered valuer. An independent expert assesses whether the methodology, comparable selection, and conclusions of the defendant valuer fell below this standard.",
      },
    ],
    relatedAssetTypes: [
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
    ],
    relatedServices: [
      { label: "Property & Land Valuation", href: "/services#property-land-valuation" },
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
    ],
  },
  {
    slug: "ip-infringement-valuation",
    title: "IP Infringement Valuation Expert Witness UK",
    shortTitle: "IP Infringement",
    metaTitle: "IP Infringement Valuation Expert Witness UK",
    metaDescription:
      "IP valuation expert witnesses for UK infringement proceedings. Lost profits, reasonable royalty, account of profits, and brand value erosion.",
    paragraphs: [
      "IP infringement valuation expert witnesses provide independent opinions on the quantum of damages in patent, trade mark, and copyright infringement proceedings. The claimant must elect between compensatory damages (lost profits or reasonable royalty) and account of profits.",
      "A reasonable royalty is the rate a willing licensor and willing licensee would have agreed at the time infringement began, assessed using comparable licences, the value of the patented technology to the infringer, and the hypothetical negotiation framework. The valuation expert calculates both compensatory damages and account of profits to inform the election.",
      "Brand value erosion may be quantified where infringement has damaged the claimant's brand reputation. Patent infringement quantum disputes frequently turn on the appropriate royalty rate, the period of infringement, and whether lost profits or reasonable royalty produces the higher recovery.",
    ],
    faqs: [
      {
        question: "What is account of profits in IP infringement cases?",
        answer:
          "An account of profits requires the infringer to disgorge profits made from the infringement. The claimant must elect between compensatory damages and account of profits. The valuation expert calculates both to inform the election.",
      },
      {
        question: "How is a reasonable royalty calculated in patent litigation?",
        answer:
          "The reasonable royalty is the rate a willing licensor and willing licensee would have agreed at the time infringement began, assessed using comparable licences, the value of the patented technology to the infringer, and the hypothetical negotiation framework.",
      },
    ],
    relatedAssetTypes: [
      { label: "Intellectual Property", href: "/asset-types/intellectual-property-valuation" },
      { label: "Goodwill & Intangibles", href: "/asset-types/goodwill-intangible-assets" },
    ],
    relatedServices: [
      { label: "Intellectual Property Valuation", href: "/services#intellectual-property-valuation" },
    ],
  },
  {
    slug: "probate-estate-disputes",
    title: "Probate & Estate Valuation Expert Witness UK",
    shortTitle: "Probate & Estate",
    metaTitle: "Probate & Estate Valuation Expert Witness UK",
    metaDescription:
      "Valuation expert witnesses for UK probate and estate disputes. Contested IHT valuations, Inheritance Act claims, and multi-asset estates.",
    paragraphs: [
      "Probate and estate valuation expert witnesses provide independent opinions on the value of estate assets for contested probate proceedings, HMRC IHT challenges, Inheritance Act 1975 claims, and testamentary capacity cases where asset values are disputed.",
      "Contested estate matters may require multiple valuation experts: RICS surveyors for property; forensic accountants for business interests; and specialist valuers for art, antiques, jewellery, and other personal property. HMRC's Shares and Assets Valuation (SAV) team routinely challenges valuations submitted on IHT returns.",
      "HMRC's SAV team reviews valuations submitted on IHT returns, challenging both business and share valuations and specialist asset values. Independent expert evidence produces counter-valuations for negotiation or First-tier Tribunal proceedings.",
    ],
    faqs: [
      {
        question: "What assets in an estate require valuation expert witnesses?",
        answer:
          "Contested estate matters may require multiple valuation experts: RICS surveyors for property; forensic accountants for business interests; and specialist valuers for art, antiques, jewellery, and other personal property. HMRC's SAV team routinely challenges valuations submitted on IHT returns.",
      },
      {
        question: "How does HMRC challenge estate valuations?",
        answer:
          "HMRC's Shares and Assets Valuation (SAV) team reviews valuations submitted on IHT returns, challenging both business and share valuations and specialist asset values. Independent expert evidence produces counter-valuations for negotiation or FTT proceedings.",
      },
    ],
    relatedAssetTypes: [
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Art & Chattels", href: "/asset-types/art-antiques-chattels" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
      { label: "Art, Antiques & Chattels", href: "/services#art-antiques-chattels" },
    ],
  },
  {
    slug: "lease-renewal-rent-review",
    title: "Lease Renewal & Rent Review Valuation Expert Witness UK",
    shortTitle: "Lease Renewal",
    metaTitle: "Lease Renewal & Rent Review Valuation Expert Witness UK",
    metaDescription:
      "RICS valuation expert witnesses for UK lease renewal and rent review proceedings under the Landlord and Tenant Act 1954.",
    paragraphs: [
      "Lease renewal and rent review valuation expert witnesses provide independent opinions on open market rent for contested lease renewals under the Landlord and Tenant Act 1954 and rent review arbitrations. RICS expert witnesses apply comparable letting evidence and adjust for the specific terms of the new lease.",
      "Rent in opposed or unopposed lease renewals under the Landlord and Tenant Act 1954 is determined at the open market rent for the premises, assessed by RICS expert witnesses applying comparable letting evidence and adjusting for the specific terms of the new lease.",
      "PACT (Professional Arbitration on Court Terms) is an alternative to court proceedings for LTA 1954 lease renewal, using a RICS arbitrator or independent expert to determine the terms of the new lease. Valuation expert evidence is prepared in the same way as for court proceedings.",
    ],
    faqs: [
      {
        question: "How is rent determined in a contested LTA 1954 renewal?",
        answer:
          "Rent in opposed or unopposed lease renewals under the Landlord and Tenant Act 1954 is determined at the open market rent for the premises, assessed by RICS expert witnesses applying comparable letting evidence and adjusting for the specific terms of the new lease.",
      },
      {
        question: "What is PACT and when is it used?",
        answer:
          "PACT (Professional Arbitration on Court Terms) is an alternative to court proceedings for LTA 1954 lease renewal, using a RICS arbitrator or independent expert to determine the terms of the new lease. Valuation expert evidence is prepared in the same way as for court proceedings.",
      },
    ],
    relatedAssetTypes: [
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
    ],
    relatedServices: [
      { label: "Property & Land Valuation", href: "/services#property-land-valuation" },
    ],
  },
  {
    slug: "insurance-valuation-disputes",
    title: "Insurance Valuation Disputes Expert Witness UK",
    shortTitle: "Insurance Disputes",
    metaTitle: "Insurance Valuation Disputes Expert Witness UK",
    metaDescription:
      "Valuation expert witnesses for UK insurance claims disputes. Reinstatement vs market value, underinsurance, and business interruption.",
    paragraphs: [
      "Insurance valuation dispute expert witnesses provide independent opinions on the value of property, plant, and equipment for disputed insurance claims. Disputes frequently turn on whether reinstatement (replacement cost) or market value basis applies under the policy terms.",
      "Reinstatement insurance pays for the cost of replacing the damaged asset with a new equivalent. Market value insurance pays the market price of the asset at the time of loss, typically lower for older assets. Where the insurer disputes the value of property damaged or destroyed, or where underinsurance average provisions are triggered, a valuation expert witness is essential.",
      "Business interruption claims may include an asset valuation element where the insured's business assets are integral to calculating the indemnity period loss. Plant and equipment underinsurance disputes require specialist plant and machinery valuers.",
    ],
    faqs: [
      {
        question:
          "What is the difference between reinstatement and market value for insurance purposes?",
        answer:
          "Reinstatement (or replacement cost) insurance pays for the cost of replacing the damaged asset with a new equivalent. Market value insurance pays the market price of the asset at the time of loss, typically lower for older assets. Disputed insurance claims frequently turn on which basis applies and the correct valuation under that basis.",
      },
      {
        question: "When is a valuation expert witness needed in an insurance claim?",
        answer:
          "Where the insurer disputes the value of property damaged or destroyed; where underinsurance average provisions are triggered; where the insured alleges the asset was overvalued in the policy (leading to excessive premiums); or where business interruption includes an asset valuation element.",
      },
    ],
    relatedAssetTypes: [
      { label: "Plant & Machinery", href: "/asset-types/plant-machinery-valuation" },
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Specialist Assets", href: "/asset-types/specialist-assets" },
    ],
    relatedServices: [
      { label: "Plant & Machinery Valuation", href: "/services#plant-machinery-valuation" },
    ],
  },
  {
    slug: "tax-valuation-disputes",
    title: "HMRC Share Valuation & Tax Valuation Disputes Expert Witness UK",
    shortTitle: "Tax Valuation",
    // Retargeted 2026-12-17 to "HMRC share valuation". Previously:
    // title: "Tax Valuation Disputes Expert Witness UK",
    // metaTitle: "Tax Valuation Disputes Expert Witness UK | HMRC SAV",
    metaTitle: "HMRC Share Valuation Disputes | Tax Valuation Expert Witness",
    metaDescription:
      "Valuation expert witnesses for UK tax disputes. IHT, CGT, SDLT, ERS, and HMRC Shares and Assets Valuation challenges.",
    paragraphs: [
      "Tax valuation dispute expert witnesses provide independent opinions on asset values challenged by HMRC across IHT, CGT, SDLT, employment related securities, and corporation tax proceedings. Different assets require different expert disciplines: forensic accountants for business and share valuations; RICS surveyors for property; specialist valuers for art and chattels.",
      "HMRC's Shares and Assets Valuation (SAV) team applies their own valuation methodology, which may produce different results from the taxpayer's expert. SAV typically applies earnings-based or asset-based approaches and challenges assumptions around maintainable earnings, sector multiples, and minority discounts.",
      "Most HMRC share valuation disputes are settled in negotiation with SAV. Those that are not go to the First-tier Tribunal (Tax Chamber), where expert valuation evidence is tested in the usual way. Disputes about the value of land for inheritance tax go instead to the Upper Tribunal (Lands Chamber). For capital gains tax, taxpayers can ask HMRC to check a valuation before filing using form CG34, which can avoid a later dispute.",
      "Business property relief disputes require valuation of both the business and the property assets within it. SDLT disputes turn on property transaction values, mixed use classification, and multiple dwellings relief. ERS disputes require share values at grant, vesting, and exercise dates.",
    ],
    faqs: [
      {
        question: "What happens if HMRC disputes a share valuation?",
        answer:
          "HMRC's Shares and Assets Valuation team reviews the valuation and may propose a different figure. Most differences are negotiated; if not, the taxpayer can appeal to the First-tier Tribunal (Tax Chamber), where both sides may rely on expert valuation evidence.",
      },
      {
        question: "Does HMRC accept minority discounts?",
        answer:
          "Market value for tax is the value of the actual holding, so HMRC generally accepts that a minority holding is worth less per share than a controlling one. The size of the discount is often the main point in dispute and depends on the holding's size, rights and dividend history.",
      },
      {
        question: "Which taxes require valuation expert evidence?",
        answer:
          "IHT (estate and business property values); CGT (disposal value of shares and property); SDLT (property transaction values, mixed use, MDR); ERS (share values at grant, vesting, and exercise); and corporation tax (goodwill on incorporation, business combinations). Different assets require different expert disciplines.",
      },
      {
        question: "How does HMRC's SAV team challenge business valuations?",
        answer:
          "HMRC's Shares and Assets Valuation team applies their own valuation methodology, which may produce different results from the taxpayer's expert. SAV typically applies earnings-based or asset-based approaches and challenges assumptions around maintainable earnings, sector multiples, and minority discounts.",
      },
    ],
    relatedAssetTypes: [
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
      { label: "Goodwill & Intangibles", href: "/asset-types/goodwill-intangible-assets" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
    ],
  },
  {
    // Added 2026-12-17 from Search Console queries.
    slug: "single-joint-expert-valuation",
    title: "Single Joint Expert Valuation UK",
    shortTitle: "Single Joint Expert",
    metaTitle: "Single Joint Expert Valuation UK | CPR 35.7 & FPR 25",
    metaDescription:
      "How single joint expert valuations work in UK civil and family proceedings: when the court directs one, joint instructions, fees, written questions and challenging the report.",
    paragraphs: [
      "A single joint expert (SJE) is one expert instructed by both parties to give evidence on an issue, instead of each side appointing its own. In valuation disputes an SJE is common where the asset is relatively straightforward or the sums involved do not justify two experts, and it is the usual starting point in financial remedy proceedings.",
      "In civil proceedings, CPR 35.7 allows the court to direct that evidence on an issue be given by a single joint expert, and CPR 35.8 sets out how the parties instruct them. Unless the court orders otherwise, the instructing parties are jointly and severally liable for the expert's fees. In family proceedings, FPR Part 25 and its Practice Direction make a single joint expert the norm where expert evidence is needed.",
      "The parties should agree the letter of instruction, including the asset, the basis of value, the valuation date and the documents provided. Where they cannot agree, each may give separate instructions, copied to the other party. The expert must treat both parties even-handedly and should not have private discussions with either.",
      "Either party can put written questions to the expert to clarify the report, normally within 28 days of receiving it under CPR 35.6. A party who remains dissatisfied may apply for permission to rely on their own expert, but the court will need good reasons, and the request should be made promptly.",
    ],
    faqs: [
      {
        question: "What is a single joint expert valuation?",
        answer:
          "A valuation prepared by one independent expert instructed jointly by both parties, under CPR 35.7 in civil cases or FPR Part 25 in family cases. The expert's duty is to the court, and both parties receive the same report.",
      },
      {
        question: "Who pays for a single joint expert?",
        answer:
          "Usually the parties share the fees, as agreed or directed by the court. In civil proceedings, unless the court orders otherwise, the instructing parties are jointly and severally liable for them. The court can later decide who ultimately bears the cost.",
      },
      {
        question: "Can I challenge a single joint expert's valuation?",
        answer:
          "Yes. You can put written questions to clarify the report and, if real concerns remain, apply for permission to rely on your own expert. The court considers whether that is reasonable and proportionate in the circumstances.",
      },
      {
        question: "When will the court order a single joint expert?",
        answer:
          "Where an issue needs expert evidence but two experts would be disproportionate, or where the asset is not seriously in dispute. In family proceedings it is the usual approach. Where values are genuinely contested and significant, the court may allow each party its own expert.",
      },
    ],
    relatedAssetTypes: [
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Property & Land", href: "/asset-types/property-land-valuation" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
      { label: "Property & Land Valuation", href: "/services#property-land-valuation" },
    ],
  },
  {
    slug: "international-arbitration-valuation",
    title: "International Arbitration Valuation Expert Witness UK",
    shortTitle: "International Arbitration",
    metaTitle: "International Arbitration Valuation Expert Witness UK",
    metaDescription:
      "Valuation expert witnesses for UK-seated international arbitration. ICC, LCIA, ICSID, DCF, fair market value, and hot-tubbing.",
    paragraphs: [
      "International arbitration valuation expert witnesses provide independent opinions on asset values in ICC, LCIA, ICSID, and other international arbitration proceedings seated in or involving UK parties. Investment treaty arbitration commonly applies fair market value for expropriation claims and DCF for operating businesses with established cash flow history.",
      "The IBA Rules on Evidence govern expert evidence in international arbitration, typically with each party's valuation expert examined concurrently (hot-tubbing). Hot-tubbing places both parties' valuation experts before the tribunal simultaneously, with the tribunal directly comparing their methodologies and probing areas of disagreement in real time.",
      "The Chorzow Factory standard requires full reparation for expropriation, typically measured as fair market value of the expropriated asset. Valuation experts must be thoroughly prepared for hot-tubbing format in international proceedings and able to defend their methodology under direct tribunal questioning.",
    ],
    faqs: [
      {
        question: "What valuation methods are used in ICSID investment treaty arbitration?",
        answer:
          "In investment treaty arbitration, the most common valuation methods are fair market value (for expropriation claims, applying the Chorzow Factory full reparation standard) and DCF (for operating businesses with established cash flow history). The IBA Rules on Evidence govern expert evidence, typically with each party's valuation expert examined concurrently (hot-tubbing).",
      },
      {
        question:
          "How does hot-tubbing work for valuation experts in international arbitration?",
        answer:
          "Hot-tubbing places both parties' valuation experts before the tribunal simultaneously. They give evidence concurrently, with the tribunal directly comparing their methodologies and probing areas of disagreement in real time. Valuation experts must be thoroughly prepared for this format in international proceedings.",
      },
    ],
    relatedAssetTypes: [
      { label: "Business & Share Valuation", href: "/asset-types/business-share-valuation" },
      { label: "Financial Instruments", href: "/asset-types/financial-instruments-securities" },
    ],
    relatedServices: [
      { label: "Business & Share Valuation", href: "/services#business-share-valuation" },
      { label: "Financial Instruments & Securities", href: "/services#financial-instruments-securities" },
    ],
  },
];

export function getCaseType(slug: string): DetailPageItem | undefined {
  return caseTypes.find((c) => c.slug === slug);
}
