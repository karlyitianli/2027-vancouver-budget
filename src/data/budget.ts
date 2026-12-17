// All figures come from the City of Vancouver's Proposed 2027 Budget PDF
// (363 pages). Page numbers are the printed page numbers shown in the
// document footer ("N | CITY OF VANCOUVER PROPOSED 2027 BUDGET").
export const PDF_URL =
  "https://syc.vancouver.ca/projects/2027-budget/proposed-budget-2027.pdf";
export const BUDGET_PAGE_URL =
  "https://vancouver.ca/your-government/budgets.aspx";

// The PDF's first 4 pages are covers and section art with no printed page
// number, so printed page N sits on physical PDF page N + 4. #page= anchors
// take physical pages, hence the offset (Karl verified: printed p. 10 is
// PDF page 14).
export const PDF_PAGE_OFFSET = 4;
export const pdfUrlForPage = (page: number) =>
  `${PDF_URL}#page=${page + PDF_PAGE_OFFSET}`;

export type Cite = { label: string; page: string };

export const citeText = (c: Cite) =>
  `${c.label}, ${c.page}`;

const B = "Proposed 2027 Budget, City of Vancouver";
export const P = {
  glance: { label: B, page: "p. 6" } as Cite,
  capital: { label: B, page: "p. 7" } as Cite,
  opHighlights: { label: B, page: "pp. 10-11" } as Cite,
  summary: { label: B, page: "p. 12" } as Cite,
  intro: { label: B, page: "p. 48" } as Cite,
  revenueChart: { label: B, page: "p. 49" } as Cite,
  revenueDetail: { label: B, page: "p. 50" } as Cite,
  eht: { label: B, page: "p. 56" } as Cite,
  ehtUse: { label: B, page: "p. 206" } as Cite,
  licenceFees: { label: B, page: "p. 51" } as Cite,
  exemptions: { label: B, page: "p. 35" } as Cite,
  iml: { label: B, page: "p. 232" } as Cite,
  cac: { label: B, page: "p. 21" } as Cite,
  userFees: { label: B, page: "p. 46" } as Cite,
  library: { label: B, page: "p. 108" } as Cite,
  rentalStrategy: { label: B, page: "p. 154" } as Cite,
  rentalCapital: { label: B, page: "p. 156" } as Cite,
  schools: { label: B, page: "p. 34" } as Cite,
  capProjects: { label: B, page: "p. 68" } as Cite,
  opExpense: { label: B, page: "p. 54" } as Cite,
  downloading: { label: B, page: "p. 27" } as Cite,
  grantNote: { label: B, page: "p. 36" } as Cite,
  cmMsg: { label: B, page: "p. 2" } as Cite,
  council: { label: B, page: "p. 18" } as Cite,
  balanced: { label: B, page: "p. 20" } as Cite,
  taxImpact: { label: B, page: "p. 64" } as Cite,
  taxUtilityImpact: { label: B, page: "p. 65" } as Cite,
  infraDeficit: { label: B, page: "p. 71" } as Cite,
  glossary: { label: B, page: "p. 357" } as Cite,
  taxRate: { label: B, page: "p. 34" } as Cite,
  capChildcare: { label: B, page: "p. 70" } as Cite,
  capAmenities: { label: B, page: "p. 112" } as Cite,
  capRenewal: { label: B, page: "p. 123" } as Cite,
  cacDetail: { label: B, page: "p. 305" } as Cite,
  policeAcademy: { label: B, page: "p. 285" } as Cite,
  policeDistrict: { label: B, page: "p. 286" } as Cite,
  policeFacilities: { label: B, page: "p. 150" } as Cite,
};

export const totals = {
  operating: { label: "Operating budget", display: "$2.57B", amount: 2571 },
  capital: { label: "Capital budget", display: "$933M", amount: 933 },
};

export type RevenueSource = { label: string; pct: number; amount: number };
// p. 49 donut percentages; amounts from the p. 12 summary table ($ millions)
export const revenueSources: RevenueSource[] = [
  { label: "Property tax", pct: 56, amount: 1447 },
  { label: "Utility fees", pct: 21, amount: 546 },
  { label: "Licence & development fees", pct: 6, amount: 149 },
  { label: "Parking", pct: 4, amount: 102 },
  { label: "Program fees", pct: 4, amount: 94 },
  { label: "Cost recoveries, grants & donations", pct: 2, amount: 60 },
  { label: "Investment income", pct: 2, amount: 51 },
  { label: "Other revenue", pct: 2, amount: 45 },
  { label: "Government transfers", pct: 2, amount: 43 },
  { label: "By-law fines", pct: 1, amount: 33 },
];

export type ServiceSpend = { label: string; amount: number };
// 2027 Proposed Budget expenditures & transfers by service area, p. 12
export const serviceSpend2027: ServiceSpend[] = [
  { label: "Police Services", amount: 559 },
  { label: "Sewer Utility", amount: 305 },
  { label: "Debt & transfers to capital fund", amount: 234 },
  { label: "Fire & Rescue Services", amount: 233 },
  { label: "Parks & Recreation", amount: 203 },
  { label: "Water Utility", amount: 173 },
  { label: "Engineering", amount: 154 },
  { label: "Solid Waste Utility", amount: 130 },
  { label: "General Government", amount: 129 },
  { label: "Library", amount: 72 },
  { label: "Technology Services", amount: 61 },
  { label: "Development, Buildings & Licensing", amount: 55 },
  { label: "Arts, Culture & Community Services", amount: 46 },
  { label: "Civic Theatres", amount: 17 },
  { label: "Neighbourhood Energy Utility", amount: 10 },
];

export type WaterfallStep = {
  label: string;
  value: number;
  kind: "start" | "down" | "up" | "total";
};
// p. 11: how the proposed 10.5% property tax increase is built up
export const taxSteps: WaterfallStep[] = [
  { label: "Cost pressures", value: 7.8, kind: "start" },
  { label: "Revenue increases", value: -1.3, kind: "down" },
  { label: "Savings & efficiencies", value: -1.0, kind: "down" },
  { label: "Prior Council direction", value: 1.0, kind: "up" },
  { label: "Net for existing services", value: 6.5, kind: "total" },
  { label: "New Council priorities", value: 2.0, kind: "up" },
  { label: "Subtotal", value: 8.5, kind: "total" },
  { label: "Infrastructure levy", value: 2.0, kind: "up" },
  { label: "Total increase", value: 10.5, kind: "total" },
];

export const police = { y2026: 527, y2027: 559, change: 33, pct: 6 };

export const capital = {
  annual2027: 933,
  newMultiYear: 783,
  plan4yr: 3.5, // $ billions
  planPct2027: 22,
  continuing: 1.3, // $ billions previously approved, delivered 2027+
};

export type Question = {
  id: string;
  num: number;
  group: string;
  groupLabel: string;
  title: string;
  blurb: string;
  variant:
    | "overview"
    | "process"
    | "donut"
    | "rates"
    | "services"
    | "police"
    | "capital"
    | "waterfall"
    | "new"
    | "facts"
    | "checks";
  body: string[];
  rows?: QuestionRow[];
  checks?: string[];
  cites: Cite[];
};

export type QuestionRow = {
  label: string;
  value: string;
  note?: string;
  emphasis?: boolean;
};

export const GROUPS = [
  { id: "basics", label: "Basics" },
  { id: "in", label: "Where the money comes from" },
  { id: "out", label: "Where the money goes" },
  { id: "change", label: "What's changing" },
  { id: "h-owner", label: "For homeowners" },
  { id: "renter", label: "For renters" },
  { id: "biz", label: "For small business" },
  { id: "watcher", label: "For journalists & city watchers" },
  { id: "parent", label: "For parents & schools" },
  { id: "student", label: "For students" },
] as const;

export const questions: Question[] = [
  {
    id: "q1",
    num: 1,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "What is the Vancouver budget?",
    blurb: "The $2.57B operating budget and the $933M capital budget",
    variant: "overview",
    body: [
      "The Proposed 2027 Budget has two parts. The operating budget pays for the services the City runs every day, from police and fire to parks, libraries and recycling pickup. The capital budget pays for building and renewing physical things, like water pipes, roads, bridges and community centres.",
    ],
    cites: [P.opHighlights, P.capital],
  },
  {
    id: "q2",
    num: 2,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "Who decides the budget?",
    blurb: "Staff propose. Council votes Jan 12, 2027",
    variant: "process",
    body: [
      "City staff draft the budget and present it to Council and the public. Council then debates and votes on it. The proposed budget is subject to Council consideration and approval, so nothing here is final until Council passes it.",
    ],
    cites: [P.intro],
  },
  {
    id: "q-staff",
    num: 3,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "Who are the members of the city staff?",
    blurb: "City Manager Donny van Dyk; departments led by General Managers",
    variant: "facts",
    body: [
      "The budget doesn't include a staff directory. What it shows is the structure: the City Manager leads the organization, and each department is run by a General Manager who reports to the City Manager. The document names the City Manager, Donny van Dyk, in his message at the front of the budget.",
    ],
    rows: [
      { label: "City Manager", value: "Donny van Dyk", note: "named in his budget message" },
      { label: "Departments", value: "Led by General Managers", note: "reporting to the City Manager" },
    ],
    cites: [P.cmMsg, P.glossary],
  },
  {
    id: "q-council",
    num: 4,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "How do I find my city council representative?",
    blurb: "No wards: the Mayor and 10 councillors represent everyone",
    variant: "facts",
    body: [
      "Vancouver's council is elected at large, so there are no ward representatives to look up: the Mayor and all ten councillors represent every resident. The budget lists the 2026-2030 council: Mayor Pete Fry, and councillors Bridget Burns, Camil Dumont, Mike Klassen, Chloe Leslie, Lucy Maloney, Sean Orr, Annette Reilly, Devyani Singh, Stephanie Smith and Solomon Yi-Kieran. Contact details for each are on vancouver.ca.",
    ],
    rows: [
      { label: "Mayor", value: "Pete Fry", note: "2026-2030 term" },
      { label: "Councillors", value: "10, elected at large", note: "represent all residents" },
    ],
    cites: [P.council],
  },
  {
    id: "q-rate",
    num: 5,
    group: "basics",
    groupLabel: "THE BASICS",
    title: "What is the property tax rate?",
    blurb: "Levy divided by assessed value, set per class; about 0.21% for homes",
    variant: "facts",
    body: [
      "The 10.5% you hear about is the increase, not the rate. The rate itself is set fresh every year: Council divides the total tax levy it wants to collect by the total assessed value of each property class from BC Assessment. Because the levy is what Council decides, rising property values don't raise more revenue; they just lower the rate. The budget doesn't print the rate as a number, but its own dollar example implies one: the median single-family home ($2,092,000 assessed) pays $4,466 in City property taxes, an effective City rate of about 0.21% (business property works out to about 0.78%). Your bill also includes school, TransLink and other regional levies the City collects but doesn't set.",
    ],
    rows: [
      { label: "How the rate is set", value: "Levy divided by assessed value", note: "per property class, each year" },
      { label: "Median single-family home", value: "About 0.21%", note: "$4,466 on $2,092,000 assessed (computed from p. 64)" },
      { label: "Median business property", value: "About 0.78%", note: "$9,163 on $1,177,000 assessed (computed from p. 64)" },
    ],
    cites: [P.taxRate, P.taxImpact],
  },
  {
    id: "q3",
    num: 6,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "What are the primary sources of the budget?",
    blurb: "Property tax 56%, utility fees 21%",
    variant: "donut",
    body: [
      "Property tax is by far the largest source of the City's revenue, and it is projected to increase by $114 million in 2027, reflecting the proposed tax increase and new construction. Utility fees are the second-largest source, covering the full cost of water, sewer and waste services.",
    ],
    cites: [P.revenueChart, P.revenueDetail],
  },
  {
    id: "q4",
    num: 7,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much are property taxes going up?",
    blurb: "10.5%: 8.5% + a 2.0% infrastructure levy",
    variant: "rates",
    body: [
      "The proposed property tax increase is 10.5%. Of that, 8.5% maintains existing City services, addresses operating cost pressures and advances Council priorities, and a 2.0% Infrastructure Levy funds renewal of the City's aging infrastructure. That 10.5% is the change to the rate, not the rate itself; the budget's approach to setting the rate is in the 'What is the property tax rate?' answer.",
    ],
    cites: [P.glance, P.opHighlights],
  },
  {
    id: "q5",
    num: 8,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much are utility fees going up?",
    blurb: "Water 3.3%, sewer 6.0%, solid waste 5.1%: combined 4.9%",
    variant: "rates",
    body: [
      "Utility fees rise 4.9% combined in 2027, following 4.2% in 2026. Utility fees are set to recover the full cost of running the utilities, and this year's increases are driven mainly by higher reserve contributions for future landfill closure and Metro Vancouver sewer levy increases, plus a 41% jump in water capital investment for pipe replacement. For the median single-family home, utility fees rise $125 to $2,665 a year (water $896, sewer $1,312, solid waste $457).",
    ],
    cites: [P.glance, P.revenueDetail, P.taxUtilityImpact],
  },
  {
    id: "q6",
    num: 9,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much more will the average homeowner pay?",
    blurb: "Median single-family home: +8.3% combined",
    variant: "rates",
    body: [
      "For the median single-family home, the combined increase in municipal property tax and utility fees is 8.3% in 2027. The property tax portion rises 10.5% while utility fees rise 4.9%, which is why the combined figure lands lower than the tax increase alone. In dollars, the combined bill for the median single-family home goes from $6,582 to $7,131, up $549 a year.",
    ],
    cites: [P.glance, P.taxUtilityImpact],
  },
  {
    id: "q7",
    num: 10,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "What is the budget going towards?",
    blurb: "Police $559M is the largest single service line",
    variant: "services",
    body: [
      "The operating budget is spent across every City service area. Police Services is the largest single line, followed by the Sewer Utility, debt and transfers to the capital fund, and Fire & Rescue. The chart shows the 2027 proposed spending by service area, largest first.",
    ],
    cites: [P.summary],
  },
  {
    id: "q8",
    num: 11,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "How much is the police budget?",
    blurb: "$527M in 2026 to $559M in 2027, up 6%",
    variant: "police",
    body: [
      "Police Services is proposed at $559 million for 2027, up $33 million (6%) from the 2026 restated budget of $527 million. That is about 22% of the $2.57B operating budget. The document doesn't itemize the $33M increase; the VPD section names what 2027 money is directed at: the in-house Police Training Academy at 351 Abbott Street (opened September 2026, first class of 40 recruits, saving taxpayers $1.6 million in 2027 by replacing Justice Institute training), a dedicated District 5 patrol of 88 officers covering the Downtown Eastside, Gastown and Chinatown, and $5 million for police facility renovations in the Civic Facilities portfolio.",
    ],
    cites: [P.summary, P.policeAcademy, P.policeDistrict, P.policeFacilities],
  },
  {
    id: "q9",
    num: 12,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "What is the capital budget going towards?",
    blurb: "$933M in 2027 inside a $3.5B four-year plan",
    variant: "capital",
    body: [
      "The 2027 capital budget advances about 22% of the 2027-2030 Capital Plan, a $3.5 billion four-year program approved by Council in July 2026. About $1.3 billion of previously approved projects also continue into 2027 and beyond, including the Vancouver Aquatic Centre renewal, Firehalls No. 8 and 9, and the Cambie Bridge rehabilitation.",
    ],
    cites: [P.capital],
  },
  {
    id: "q-deficit",
    num: 13,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "Does the city have a budget deficit?",
    blurb: "No operating deficit; a $500M annual infrastructure deficit",
    variant: "facts",
    body: [
      "No. Unlike federal and provincial governments, the City is required by legislation to balance its annual operating budget, and the proposed 2027 budget is balanced. What the city does carry is an infrastructure deficit: an estimated $500 million a year of renewal work left unfunded by past capital plans, with 72% of recreation facilities in poor or very poor condition. The new 2% infrastructure levy shortens the timeline for closing that renewal gap from roughly 40 years to 20.",
    ],
    rows: [
      { label: "Operating budget", value: "Balanced", note: "required by legislation" },
      { label: "Annual infrastructure deficit", value: "$500M", note: "renewal work left unfunded" },
      { label: "Levy effect", value: "40 to 20 years", note: "timeline to close the renewal gap" },
    ],
    cites: [P.balanced, P.infraDeficit],
  },
  {
    id: "q10",
    num: 14,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "Why is the budget bigger than last year's?",
    blurb: "Cost pressures 7.8%, offset by revenue and savings",
    variant: "waterfall",
    body: [
      "Keeping the same services next year costs 7.8% more, driven by contractually obligated wage increases, higher employee health and benefit costs, and rising facility, fleet, equipment and utility costs. Revenue increases and internal savings offset some of that, prior Council commitments add back 1.0%, and Council's new priorities and the infrastructure levy bring the total proposed increase to 10.5%.",
    ],
    cites: [P.opHighlights],
  },
  {
    id: "q11",
    num: 15,
    group: "change",
    groupLabel: "WHAT'S CHANGING",
    title: "What's new in the 2027 budget?",
    blurb: "A 2.0% infrastructure levy and new Council priorities",
    variant: "new",
    body: [
      "Beyond keeping existing services running, the 2027 budget adds funding in a few specific places.",
    ],
    cites: [P.glance, P.opHighlights, P.capital],
  },
  {
    id: "h-eht",
    num: 16,
    group: "h-owner",
    groupLabel: "FOR HOMEOWNERS",
    title: "What's happening to the Empty Homes Tax?",
    blurb: "Forecast down $25M; net revenue funds affordable housing",
    variant: "facts",
    body: [
      "The Empty Homes Tax is forecast to collect $25 million less in 2027, matching a lower anticipated vacancy rate. The decrease is fully offset by transfers to the Empty Homes Tax reserve, and every dollar of net revenue the program raises still goes to affordable housing initiatives.",
    ],

    rows: [
      { label: "Forecast change for 2027", value: "-$25M", note: "lower anticipated vacancy rate" },
      { label: "Where net revenue goes", value: "Affordable housing", emphasis: true },
    ],

    cites: [P.eht, P.ehtUse],

  },
  {
    id: "h-levy",
    num: 17,
    group: "h-owner",
    groupLabel: "FOR HOMEOWNERS",
    title: "What is the Infrastructure Levy?",
    blurb: "2.0% set aside to renew aging infrastructure",
    variant: "facts",
    body: [
      "On top of the 8.5% that keeps existing services running, the budget adds a 2.0% Infrastructure Levy dedicated to renewing aging infrastructure. A visible example: water capital investment jumps 41% in 2027, mostly for water pipe replacement.",
    ],

    rows: [
      { label: "Levy", value: "2.0%", note: "separate from the 8.5% service increase" },
      { label: "Water capital investment", value: "+41%", note: "mostly pipe replacement" },
    ],

    cites: [P.opHighlights, P.glance],

  },
  {
    id: "h-grant",
    num: 18,
    group: "h-owner",
    groupLabel: "FOR HOMEOWNERS",
    title: "Do I still qualify for the homeowner grant?",
    blurb: "Threshold shifts the tax split; $2.1M median home qualified in 2026",
    variant: "facts",
    body: [
      "The annual homeowner grant threshold can change how taxes and fees are distributed for a median single-family home. In 2026, a median single-family home assessed at $2.1 million could qualify for the grant. Check the current threshold before assuming you qualify.",
    ],

    rows: [
      { label: "Median single-family assessment that qualified in 2026", value: "$2.1M" },
    ],

    cites: [P.grantNote],

  },
  {
    id: "h-total",
    num: 19,
    group: "h-owner",
    groupLabel: "FOR HOMEOWNERS",
    title: "How much property tax does the City collect?",
    blurb: "$1,447M in 2027, 56% of operating revenue",
    variant: "facts",
    body: [
      "Property tax is the City's largest revenue source by far: $1,447 million is projected for 2027, 56% of operating revenue. That is up $114 million from 2026, a combination of the proposed tax increase and new construction adding taxable properties.",
    ],

    rows: [
      { label: "2027 property tax revenue", value: "$1,447M", note: "56% of operating revenue" },
      { label: "Increase vs 2026", value: "+$114M", note: "tax increase plus new construction" },
    ],

    cites: [P.revenueChart, P.summary],

  },
  {
    id: "h-renew",
    num: 20,
    group: "h-owner",
    groupLabel: "FOR HOMEOWNERS",
    title: "What's being renewed or built?",
    blurb: "Aquatic Centre, firehalls, Cambie Bridge, seniors centres, childcare",
    variant: "checks",
    body: [
      "The 2027 capital budget of $933M advances about 22% of the four-year plan, and $1.3B of previously approved projects continue alongside it. Named projects include:",
    ],

    checks: [
      "Childcare at Marpole-Oakridge Community Centre (167 East 36th Ave) and Little Mountain Neighbourhood House",
      "Childcare at Urban Native Youth Centre and Downtown South Firehall No. 8",
      "Oakridge Civic Centre: 70,000 sq ft of new community centre, seniors centre, childcare and library space (2027)",
      "Roundhouse Community Centre HVAC and roofing renewal",
      "Sunset Seniors Centre addition (11,000 sq ft) and Marpole Community Centre expansion (34,000 to 42,000 sq ft), both completed in 2026",
      "New seniors centre on West Broadway and seven daycares (350 spaces) secured through developer contributions",
    ],

    cites: [P.capital, P.capProjects, P.capChildcare, P.capAmenities, P.capRenewal, P.cacDetail],

  },
  {
    id: "r-renters",
    num: 21,
    group: "renter",
    groupLabel: "FOR RENTERS",
    title: "What does the budget do for renters?",
    blurb: "City for renters direction; ~$50M purpose-built rental over 10 years",
    variant: "facts",
    body: [
      "The budget's housing direction is explicit about renters: become a city for renters that provides more secure rental housing, with equitable treatment of renters and homeowners. The capital plan carries roughly $50 million for purpose-built rental units over ten years.",
    ],

    rows: [
      { label: "Purpose-built rental capital", value: "~$50M", note: "over 10 years" },
      { label: "Stated direction", value: "A city for renters", note: "more secure rental housing" },
    ],

    cites: [P.rentalStrategy, P.rentalCapital],

  },
  {
    id: "r-eht",
    num: 22,
    group: "renter",
    groupLabel: "FOR RENTERS",
    title: "Does the Empty Homes Tax help renters?",
    blurb: "All net revenue goes to affordable housing",
    variant: "facts",
    body: [
      "Yes, by design: all net revenue from the Empty Homes Tax is allocated to affordable housing initiatives. For 2027 the tax is forecast to collect $25 million less because the anticipated vacancy rate is lower, and that decrease is offset by transfers to the Empty Homes Tax reserve.",
    ],

    rows: [
      { label: "Use of net revenue", value: "Affordable housing", emphasis: true },
      { label: "2027 forecast change", value: "-$25M" },
    ],

    cites: [P.ehtUse, P.eht],

  },
  {
    id: "r-services",
    num: 23,
    group: "renter",
    groupLabel: "FOR RENTERS",
    title: "What City services can renters use?",
    blurb: "Libraries, parks and recreation are the big three",
    variant: "checks",
    body: [
      "Renters do not get a utility bill or a property tax bill, so most of what the City offers you comes through shared services:",
    ],

    checks: [
      "20 branch libraries plus the Central Library downtown",
      "Parks and Recreation: $203M in 2027",
      "Recreation fees that recover only a portion of facility costs",
    ],

    cites: [P.library, P.summary, P.userFees],

  },
  {
    id: "r-fees",
    num: 24,
    group: "renter",
    groupLabel: "FOR RENTERS",
    title: "Are fees going up for renters?",
    blurb: "Most user fees +5.0%; recreation fees stay competitive",
    variant: "facts",
    body: [
      "Most user fees rise 5.0% in 2027. Recreation facility fees, such as fitness centres, swimming pools and ice rinks, are typically set to recover only a portion of delivery costs and are kept competitive.",
    ],

    rows: [
      { label: "Most user fees", value: "+5.0%" },
      { label: "Recreation fees", value: "Portion of cost", note: "set to stay competitive" },
    ],

    cites: [P.glance, P.userFees],

  },
  {
    id: "r-tax",
    num: 25,
    group: "renter",
    groupLabel: "FOR RENTERS",
    title: "Do renters pay property tax?",
    blurb: "Bills go to owners; the City's direction calls for equitable treatment",
    variant: "facts",
    body: [
      "Property tax bills go to property owners, not to tenants directly, though rents can reflect a building's costs. The City's stated housing direction is equitable treatment of renters and homeowners, alongside more secure rental housing.",
    ],

    rows: [
      { label: "Stated housing direction", value: "Equitable treatment", note: "for renters and homeowners" },
    ],

    cites: [P.rentalStrategy],

  },
  {
    id: "b-licences",
    num: 26,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "Are licence and permit fees changing?",
    blurb: "Licence fees unchanged; permit fees +3.5%",
    variant: "facts",
    body: [
      "Licence fees remain unchanged in 2027 while permit fees increase by 3.5%. This lands as the City works on reducing regulatory barriers and improving service delivery for businesses.",
    ],

    rows: [
      { label: "Business licence fees", value: "Unchanged" },
      { label: "Permit fees", value: "+3.5%", emphasis: true },
    ],

    cites: [P.licenceFees],

  },
  {
    id: "b-licdev",
    num: 27,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "How much does the City collect in licence & development fees?",
    blurb: "$149M in 2027, up $4M (2%)",
    variant: "facts",
    body: [
      "Licence and development fees are projected at $149 million for 2027, a $4 million (2%) increase over 2026. That is about 6% of operating revenue.",
    ],

    rows: [
      { label: "2027 licence & development fees", value: "$149M", note: "+$4M (2%)" },
    ],

    cites: [P.summary],

  },
  {
    id: "b-parking",
    num: 28,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "What's changing for parking?",
    blurb: "+$6M to $102M; St. Paul's Hospital area expansion",
    variant: "facts",
    body: [
      "Parking revenue rises $6 million (6%) to $102 million. The increase reflects expansion of on-street parking for the St. Paul's Hospital area.",
    ],

    rows: [
      { label: "2027 parking revenue", value: "$102M", note: "+$6M (6%)" },
      { label: "Driver", value: "St. Paul's area", note: "expanded on-street parking" },
    ],

    cites: [P.licenceFees, P.summary],

  },
  {
    id: "b-iml",
    num: 29,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "What changed for the inter-municipal business licence?",
    blurb: "Expanded; fewer cost burdens across municipalities",
    variant: "facts",
    body: [
      "The City expanded the inter-municipal business licence, extending opportunities and reducing administrative and cost burdens for eligible businesses that operate across participating municipalities.",
    ],

    rows: [
      { label: "Inter-municipal licence", value: "Expanded" },
    ],

    cites: [P.iml],

  },
  {
    id: "b-exempt",
    num: 30,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "What does the City give up in exemptions and grants?",
    blurb: "About $160M in 2025",
    variant: "facts",
    body: [
      "In 2025 the City contributed approximately $160 million in property tax exemptions and grants to healthcare and educational institutions, as well as charitable and not-for-profit organizations, including those providing social, housing and other services.",
    ],

    rows: [
      { label: "Exemptions & grants, 2025", value: "~$160M", note: "healthcare, education, charities" },
    ],

    cites: [P.exemptions],

  },
  {
    id: "b-cac",
    num: 31,
    group: "biz",
    groupLabel: "FOR SMALL BUSINESS",
    title: "How do developer contributions fund amenities?",
    blurb: "CACs: voluntary contributions when rezoning is granted",
    variant: "facts",
    body: [
      "Community Amenity Contributions are voluntary public benefit contributions offered by property owners when Council grants development rights through rezoning. They can fund amenities that development levies cannot, such as new or expanded recreation facilities, libraries, and cultural and social facilities.",
    ],

    rows: [
      { label: "Amenities CACs can fund", value: "Rec, libraries, culture", note: "wherever levies do not apply" },
    ],

    cites: [P.cac],

  },
  {
    id: "w-numbers",
    num: 32,
    group: "watcher",
    groupLabel: "FOR JOURNALISTS & CITY WATCHERS",
    title: "What are the headline numbers?",
    blurb: "$2.571B operating (+7%), $933M capital, 10.5% tax",
    variant: "facts",
    body: [
      "The proposed 2027 operating budget is $2.571 billion, up $171 million (7%) from 2026. The capital budget is $933 million. The property tax increase is 10.5%, made up of 8.5% for services and a 2.0% Infrastructure Levy.",
    ],

    rows: [
      { label: "Operating budget", value: "$2.571B", note: "+$171M (7%)" },
      { label: "Capital budget", value: "$933M", note: "annual" },
      { label: "Property tax increase", value: "10.5%", note: "8.5% + 2.0% levy" },
      { label: "Four-year capital plan", value: "$3.5B" },
    ],

    cites: [P.summary, P.glance, P.capital],

  },
  {
    id: "w-revenue",
    num: 33,
    group: "watcher",
    groupLabel: "FOR JOURNALISTS & CITY WATCHERS",
    title: "Which revenue lines changed most?",
    blurb: "Investment income +27%; Empty Homes Tax -$25M",
    variant: "facts",
    body: [
      "Investment income posts the largest percentage jump, $40 million to $51 million (+27%). The Empty Homes Tax falls $25 million on a lower anticipated vacancy rate, parking grows 6%, and program revenue dips 4%.",
    ],

    rows: [
      { label: "Investment income", value: "+27%", note: "$40M to $51M" },
      { label: "Empty Homes Tax", value: "-$25M", note: "lower anticipated vacancy" },
      { label: "Parking revenue", value: "+6%", note: "$97M to $102M" },
      { label: "Program revenue", value: "-4%", note: "$99M to $94M" },
    ],

    cites: [P.summary, P.eht],

  },
  {
    id: "w-services",
    num: 34,
    group: "watcher",
    groupLabel: "FOR JOURNALISTS & CITY WATCHERS",
    title: "Which service lines are growing fastest?",
    blurb: "Police +6%, parks +6%, library +4%",
    variant: "facts",
    body: [
      "Police Services grows $33 million (6%) to $559 million, the largest dollar increase among service lines. Parks and Recreation adds $12 million (6%) to $203 million, and the Library grows 4% to $72 million.",
    ],

    rows: [
      { label: "Police Services", value: "$559M", note: "+$33M (6%)" },
      { label: "Parks & Recreation", value: "$203M", note: "+$12M (6%)" },
      { label: "Library", value: "$72M", note: "+$3M (4%)" },
    ],

    cites: [P.summary],

  },
  {
    id: "w-downloading",
    num: 35,
    group: "watcher",
    groupLabel: "FOR JOURNALISTS & CITY WATCHERS",
    title: "What costs does the City absorb from other governments?",
    blurb: "Housing, childcare and mental health supports",
    variant: "facts",
    body: [
      "The City's funding model relies heavily on property taxes, and it contributes to services such as affordable housing, childcare and mental health supports where federal and provincial governments have traditionally played a role. The City seeks funding partnerships with other levels of government, TransLink, foundations and philanthropists to support those areas.",
    ],

    rows: [
      { label: "Shared-cost areas", value: "Housing, childcare, mental health" },
    ],

    cites: [P.downloading],

  },
  {
    id: "w-next",
    num: 36,
    group: "watcher",
    groupLabel: "FOR JOURNALISTS & CITY WATCHERS",
    title: "What happens next?",
    blurb: "Council votes January 12, 2027",
    variant: "facts",
    body: [
      "Council was slated to vote on December 15, 2026, but councillors voted that day to defer the budget decision to January 12, 2027, so nothing here is final until then. The full 363-page document is public, and the City's annual budget page carries the official materials.",
    ],

    rows: [
      { label: "Council decision date", value: "Jan 12, 2027 (deferred from Dec 15)" },
    ],

    cites: [P.intro],

  },
  {
    id: "p-schools",
    num: 37,
    group: "parent",
    groupLabel: "FOR PARENTS & SCHOOLS",
    title: "Does the City fund schools?",
    blurb: "No; the province does. The City collects the provincial school tax",
    variant: "facts",
    body: [
      "Schools are funded by the provincial government, not the City. The City does collect the provincial school tax on property tax bills, including the additional school tax on homes valued above $3 million. What the City does fund around your child's day: parks, playgrounds, libraries and recreation.",
    ],

    rows: [
      { label: "School funding", value: "Provincial", note: "City collects the provincial school tax" },
      { label: "Additional school tax", value: "Homes above $3M" },
    ],

    cites: [P.schools],

  },
  {
    id: "p-childcare",
    num: 38,
    group: "parent",
    groupLabel: "FOR PARENTS & SCHOOLS",
    title: "What's in the budget for childcare?",
    blurb: "New childcare facilities in the capital plan",
    variant: "facts",
    body: [
      "The capital plan funds new childcare facilities, including childcare at the Marpole-Oakridge Community Centre. Operating impacts of new childcare facilities are also factored into the operating budget.",
    ],

    rows: [
      { label: "Named project", value: "Marpole-Oakridge CC", note: "childcare at the community centre" },
    ],

    cites: [P.capProjects, P.opExpense],

  },
  {
    id: "p-parks",
    num: 39,
    group: "parent",
    groupLabel: "FOR PARENTS & SCHOOLS",
    title: "What's happening with parks and recreation?",
    blurb: "$203M, up $12M (6%)",
    variant: "facts",
    body: [
      "Parks and Recreation is proposed at $203 million for 2027, up $12 million (6%). The capital side adds upgrades to community and seniors centres; the Sunset Community Centre's seniors centre addition was delivered in 2026, and Sunset Seniors Centre plus Marpole-Oakridge Community Centre appear in the current project list.",
    ],

    rows: [
      { label: "2027 budget", value: "$203M", note: "+$12M (6%)" },
    ],

    cites: [P.summary, P.capProjects],

  },
  {
    id: "p-library",
    num: 40,
    group: "parent",
    groupLabel: "FOR PARENTS & SCHOOLS",
    title: "What's happening with the library?",
    blurb: "$72M, up 4%; 20 branches plus Central Library",
    variant: "facts",
    body: [
      "The Library is proposed at $72 million for 2027, up $3 million (4%). Vancouver Public Library services the city through a network of 20 branch libraries and the Central Library downtown.",
    ],

    rows: [
      { label: "2027 budget", value: "$72M", note: "+$3M (4%)" },
      { label: "Network", value: "21 locations", note: "20 branches + Central Library" },
    ],

    cites: [P.summary, P.library],

  },
  {
    id: "p-fees",
    num: 41,
    group: "parent",
    groupLabel: "FOR PARENTS & SCHOOLS",
    title: "Are program fees going up for families?",
    blurb: "Most user fees +5.0%; rec fees recover a portion of costs",
    variant: "facts",
    body: [
      "Most user fees rise 5.0% in 2027. Fees at recreation facilities such as fitness centres, swimming pools and ice rinks are typically set to recover only a portion of the cost of delivering the service, and the City works to keep them competitive.",
    ],

    rows: [
      { label: "Most user fees", value: "+5.0%" },
      { label: "Rec facility fees", value: "Portion of cost", note: "kept competitive" },
    ],

    cites: [P.glance, P.userFees],

  },
  {
    id: "s-schools",
    num: 42,
    group: "student",
    groupLabel: "FOR STUDENTS",
    title: "Does the City fund your school?",
    blurb: "No; the province does. The City runs what's around it",
    variant: "facts",
    body: [
      "Your school is funded by the provincial government. The City's money goes to what surrounds your school day: libraries, parks, recreation centres, and services like water, waste collection and street maintenance.",
    ],

    rows: [
      { label: "School funding", value: "Provincial" },
      { label: "City-run services", value: "Libraries, parks, rec" },
    ],

    cites: [P.schools],

  },
  {
    id: "s-free",
    num: 43,
    group: "student",
    groupLabel: "FOR STUDENTS",
    title: "What can you use for cheap or free?",
    blurb: "Libraries, rec fees that only cover part of costs, parks",
    variant: "checks",
    body: [
      "A library card gets you the whole network, recreation fees are deliberately set below cost, and parks are free:",
    ],

    checks: [
      "20 branch libraries plus the Central Library downtown",
      "Rec fees recover only a portion of facility costs",
      "Parks & Recreation: $203M of City spending behind the parks you use",
    ],

    cites: [P.library, P.userFees, P.summary],

  },
  {
    id: "s-building",
    num: 44,
    group: "student",
    groupLabel: "FOR STUDENTS",
    title: "What is the City building for the future?",
    blurb: "$933M this year inside a $3.5B four-year plan",
    variant: "facts",
    body: [
      "The 2027 capital budget is $933 million, about 22% of the $3.5 billion 2027-2030 plan. Big renewals underway include the Vancouver Aquatic Centre, Firehalls No. 8 and 9 and the Cambie Bridge.",
    ],

    rows: [
      { label: "2027 capital budget", value: "$933M" },
      { label: "Four-year plan", value: "$3.5B", note: "2027-2030" },
    ],

    cites: [P.capital],

  },
  {
    id: "s-say",
    num: 45,
    group: "student",
    groupLabel: "FOR STUDENTS",
    title: "How can you have a say?",
    blurb: "Council votes Jan 12; the document is public",
    variant: "facts",
    body: [
      "Council votes on the proposed budget on January 12, 2027 (deferred from December 15 at the Dec 15 meeting), and council meetings are public. The full 363-page budget document and the City's annual budget page are online, so you can read the same numbers everyone else argues about.",
    ],

    rows: [
      { label: "Council decision date", value: "Jan 12, 2027 (deferred from Dec 15)" },
    ],

    cites: [P.intro],

  },
  {
    id: "s-biggest",
    num: 46,
    group: "student",
    groupLabel: "FOR STUDENTS",
    title: "What's the City's single biggest expense?",
    blurb: "Police at $559M, then sewer and fire",
    variant: "facts",
    body: [
      "Police Services is the largest single line at $559 million, up $33 million (6%). The Sewer Utility follows at $305 million and Fire & Rescue at $233 million.",
    ],

    rows: [
      { label: "Police Services", value: "$559M", note: "+$33M (6%)" },
      { label: "Sewer Utility", value: "$305M" },
      { label: "Fire & Rescue", value: "$233M" },
    ],

    cites: [P.summary],

  },
];

export const whatIsNew = [
  "2.0% Infrastructure Levy to fund renewal of aging infrastructure",
  "2.0% property tax set aside to advance new Council priorities",
  "Water Utility capital investment up 41%, mostly water pipe replacement",
  "Solid waste rates up 5.1% to build reserves for future landfill closure",
  "Most user fees up 5.0%",
];
