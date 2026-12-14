// All figures come from the City of Vancouver's Proposed 2027 Budget PDF
// (363 pages). Page numbers are the printed page numbers shown in the
// document footer ("N | CITY OF VANCOUVER PROPOSED 2027 BUDGET").
export const PDF_URL =
  "https://syc.vancouver.ca/projects/2027-budget/proposed-budget-2027.pdf";
export const BUDGET_PAGE_URL =
  "https://vancouver.ca/home/property-development/annual-budget.aspx";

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
    | "new";
  body: string[];
  cites: Cite[];
};

export const GROUPS = [
  { id: "basics", label: "Basics" },
  { id: "in", label: "Where the money comes from" },
  { id: "out", label: "Where the money goes" },
  { id: "change", label: "What's changing" },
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
    blurb: "Staff propose. Council votes Dec 15, 2026",
    variant: "process",
    body: [
      "City staff draft the budget and present it to Council and the public. Council then debates and votes on it. The proposed budget is subject to Council consideration and approval, so nothing here is final until Council passes it.",
    ],
    cites: [P.intro],
  },
  {
    id: "q3",
    num: 3,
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
    num: 4,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much are property taxes going up?",
    blurb: "10.5%: 8.5% + a 2.0% infrastructure levy",
    variant: "rates",
    body: [
      "The proposed property tax increase is 10.5%. Of that, 8.5% maintains existing City services, addresses operating cost pressures and advances Council priorities, and a 2.0% Infrastructure Levy funds renewal of the City's aging infrastructure.",
    ],
    cites: [P.glance, P.opHighlights],
  },
  {
    id: "q5",
    num: 5,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much are utility fees going up?",
    blurb: "Water 3.3%, sewer 6.0%, solid waste 5.1%: combined 4.9%",
    variant: "rates",
    body: [
      "Utility fees rise 4.9% combined in 2027, following 4.2% in 2026. Utility fees are set to recover the full cost of running the utilities, and this year's increases are driven mainly by higher reserve contributions for future landfill closure and Metro Vancouver sewer levy increases, plus a 41% jump in water capital investment for pipe replacement.",
    ],
    cites: [P.glance, P.revenueDetail],
  },
  {
    id: "q6",
    num: 6,
    group: "in",
    groupLabel: "WHERE THE MONEY COMES FROM",
    title: "How much more will the average homeowner pay?",
    blurb: "Median single-family home: +8.3% combined",
    variant: "rates",
    body: [
      "For the median single-family home, the combined increase in municipal property tax and utility fees is 8.3% in 2027. The property tax portion rises 10.5% while utility fees rise 4.9%, which is why the combined figure lands lower than the tax increase alone.",
    ],
    cites: [P.glance],
  },
  {
    id: "q7",
    num: 7,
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
    num: 8,
    group: "out",
    groupLabel: "WHERE THE MONEY GOES",
    title: "How much is the police budget?",
    blurb: "$527M in 2026 to $559M in 2027, up 6%",
    variant: "police",
    body: [
      "Police Services is proposed at $559 million for 2027, up $33 million (6%) from the 2026 restated budget of $527 million.",
    ],
    cites: [P.summary],
  },
  {
    id: "q9",
    num: 9,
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
    id: "q10",
    num: 10,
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
    num: 11,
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
];

export const whatIsNew = [
  "2.0% Infrastructure Levy to fund renewal of aging infrastructure",
  "2.0% property tax set aside to advance new Council priorities",
  "Water Utility capital investment up 41%, mostly water pipe replacement",
  "Solid waste rates up 5.1% to build reserves for future landfill closure",
  "Most user fees up 5.0%",
];
