# Cain Union Finance Module v1: Juke's Profit Centers

Status: v1 operating model for Juke's as the first Bel Air Intel client module.
Owner approval boundary: John Kyburz / Juke's Diner ownership.
Mode: read-only and manual-first. No money movement, no accounting filing, no tax advice, no investment advice.

## Purpose

Cain Union is the finance/control module in the Bel Air Intel client operating system. For Juke's Diner, v1 should make profit-center performance visible without rewriting accounting, payment, payroll, or banking systems.

The first release should:

1. Link existing systems and manually entered summaries.
2. Standardize how sales, costs, approvals, and profit-share pools are reviewed.
3. Support owner decisions about events, food truck/trailer operations, brick & mortar operations, and merch/packaged/other revenue.
4. Preserve approval boundaries: analysis can recommend review, but cannot move money or trigger external financial actions.

## Profit centers

### 1. Events / Catering

Scope:
- Private events, pop-ups, catering drops, ticketed dinners, buyouts, vendor activations, and contracted food service.
- Includes Wheels / trailer bookings when the economics are tied to a specific event.

Primary questions:
- Did the event clear its minimum spend and margin targets?
- Did labor, travel, prep, disposables, and equipment costs justify the booking?
- Should similar events be accepted, repriced, or declined next time?

### 2. Food truck / trailer operations

Scope:
- Standalone truck or trailer operating days, route service, recurring locations, festivals, and mobile vending not booked as a single catering/event P&L.

Primary questions:
- Which routes/locations produce repeatable net profit?
- Which operating days are being subsidized by the restaurant or events?
- Are maintenance, fuel, commissary, storage, and tow/driver labor being captured?

### 3. Brick & mortar

Scope:
- In-store restaurant sales, dine-in, takeout, delivery aggregator revenue, normal shop labor, utilities, rent, kitchen supplies, and baseline overhead.

Primary questions:
- Is the store covering its own labor, COGS, occupancy, and manager overhead?
- Which dayparts and channels carry margin?
- What overhead should be allocated to other profit centers versus retained by the shop?

### 4. Merch / packaged / other

Scope:
- Branded merch, packaged food, sauces, wholesale, collaborations, digital products, sponsorship, licensing, and miscellaneous income.

Primary questions:
- Which non-core products generate incremental cash without distracting the team?
- Which products require inventory, packaging, shipping, spoilage, or compliance tracking?
- What should be treated as experimental versus repeatable revenue?

## Standard fields to track

All profit centers should report the same top-level fields so the dashboard can roll up consistently.

| Field | Definition | Entry mode v1 |
| --- | --- | --- |
| Gross sales | Total customer-facing sales before refunds, discounts, fees, or taxes. | Manual summary or read-only import. |
| Refunds / discounts | Customer refunds, comped items, discounts, and adjustments. | Manual summary or read-only import. |
| Net sales | Gross sales minus refunds and discounts. Taxes collected should not be treated as revenue. | Calculated. |
| Labor | Wages, event labor, prep labor, driver/tow labor, manager labor allocations, payroll taxes/fees when known. | Manual summary. |
| COGS | Food, beverage, packaging, disposables, ingredients, event-specific supplies, and spoilage. | Manual summary. |
| Equipment | Rental, repair, fuel, trailer/truck maintenance, smallwares, permits tied to equipment use, and depreciation placeholders where owner-approved. | Manual summary. |
| Payment fees | Stripe/Square/POS/card fees, delivery marketplace fees, platform fees, chargeback fees. | Read-only import or manual summary. |
| Overhead allocation | Share of rent, utilities, insurance, admin labor, software, storage, commissary, and management support assigned to the profit center. | Manual rule. |
| Net profit | Net sales minus labor, COGS, equipment, payment fees, and overhead allocation. | Calculated. |
| Net profit margin | Net profit divided by net sales. | Calculated. |
| Profit-share pool | Owner-approved amount eligible for staff/partner/operator sharing after required costs and reserves. | Calculated suggestion, manual approval required. |
| Approval thresholds | Dollar or margin thresholds that require John/owner approval before commitments or distributions. | Configured policy. |

## V1 approval thresholds

These thresholds are operating prompts, not automated approvals. Any threshold hit should create a review flag for John or the designated owner/operator.

| Trigger | Default v1 action |
| --- | --- |
| Event expected gross sales under required minimum spend | Owner review before accepting. |
| Event projected net margin under 15% | Owner review before accepting or repricing. |
| Event labor above 30% of net sales | Manager review and staffing note. |
| Event COGS above 35% of net sales | Kitchen/menu review. |
| Equipment/rental/fuel cost above 10% of net sales | Owner review. |
| Any single manual adjustment over $250 | Owner review. |
| Any proposed profit-share pool above $500 | Owner approval before communication or payout planning. |
| Any money movement, refund, payout, transfer, or bank/accounting change | Explicit John approval outside Cain Union v1. |

These numbers are placeholders for operational visibility. They should be tuned after Juke's reviews real monthly data.

## Event P&L template

Use this template for every catering/event/mobile booking that is material enough to review.

```text
Event name:
Event date:
Profit center: Events/Catering or Food truck/trailer operations
Customer / organizer:
Location:
Status: lead / quoted / approved / completed / closed
Owner approval required? yes/no

Revenue
- Contracted minimum spend:
- Expected guest count:
- Expected gross sales:
- Refunds / discounts / comps:
- Net sales:

Direct costs
- Food / beverage COGS:
- Packaging / disposables:
- Event labor:
- Prep labor:
- Driver / tow labor:
- Fuel / mileage / parking:
- Equipment rental / repairs:
- Permits / venue fees:
- Payment / platform fees:
- Other direct costs:

Allocated costs
- Kitchen overhead allocation:
- Management/admin allocation:
- Storage/commissary allocation:
- Insurance/software allocation:

Profit calculation
- Net sales:
- Total direct costs:
- Total allocated costs:
- Net profit:
- Net profit margin:
- Profit-share pool suggestion:
- Profit-share pool approved by owner? yes/no/not applicable

Decision notes
- Margin risks:
- Staffing risks:
- Equipment/logistics risks:
- Strategic value:
- Final decision: accept / reprice / decline / completed / needs review
```

### Event formulas

```text
Net sales = gross sales - refunds - discounts - comps
Total direct costs = labor + COGS + equipment + payment fees + other direct costs
Total allocated costs = overhead allocation
Net profit = net sales - total direct costs - total allocated costs
Net profit margin = net profit / net sales
Profit-share pool suggestion = max(0, net profit - required reserve) * owner-approved share percentage
```

V1 should keep required reserve and share percentage manual until John defines the policy.

## Monthly review rhythm

### Weekly lightweight check

Cadence: 15-30 minutes weekly.

Agenda:
1. Review open leads and upcoming events for minimum spend, staffing, and margin flags.
2. Review completed events/truck days that are missing final sales or cost entries.
3. Confirm any owner approval items before commitments are made.
4. Capture one note per profit center: green / yellow / red and why.

Output:
- Updated manual status feed.
- List of owner decisions needed.
- Follow-up tasks for missing receipts, labor summaries, invoices, or POS exports.

### Monthly finance review

Cadence: 60-90 minutes after month close.

Agenda:
1. Roll up net sales, labor, COGS, equipment, payment fees, overhead allocation, and net profit by profit center.
2. Compare month-over-month trend and note one driver per profit center.
3. Review events completed in the month: best margin, worst margin, most strategic, and one pricing lesson.
4. Review truck/trailer days: best route/location, worst route/location, and maintenance/fuel issues.
5. Review brick & mortar baseline: sales trend, labor %, COGS %, rent/utilities/admin pressure.
6. Review merch/packaged/other: inventory, cash conversion, and distraction risk.
7. Identify profit-share pool candidates, but do not communicate or move money without owner approval.
8. Decide next-month thresholds, minimum spend changes, and data cleanup tasks.

Output:
- Monthly profit-center summary.
- Owner decision list.
- Threshold changes for next month.
- Manual notes for any missing data or estimates.

## Static/shared status feed v1

Cain Union can expose a static JSON feed or markdown summary that Bel Air Intel links to. Anything committed under `public/status` is publicly servable by the Next.js app, so it must be treated as a fake/null example artifact only. Do not place live Juke's gross sales, labor, COGS, fees, net profit, profit-share pools, customer details, bank data, tax documents, payroll data, credentials, or other real finance records in `public/status`.

Real Juke's finance feeds must be implemented only as authenticated, internal-only dashboard/API routes or private storage after owner approval. They must stay outside publicly servable paths and must not be added as static public JSON exports.

Recommended public example feed fields:

```json
{
  "client": "jukes-diner",
  "module": "cain-union-finance",
  "mode": "manual-read-only",
  "visibility": "public-example-only",
  "example_only": true,
  "data_policy": "Public status examples must stay fake, null, and example-only; do not commit real Juke's finance numbers under public/status.",
  "internal_feed_policy": "Real Juke's finance feeds must be authenticated, internal-only, and kept outside publicly servable paths.",
  "period": "YYYY-MM",
  "profit_centers": [
    {
      "id": "events-catering",
      "status": "green|yellow|red|unknown",
      "gross_sales": null,
      "net_sales": null,
      "labor": null,
      "cogs": null,
      "equipment": null,
      "payment_fees": null,
      "overhead_allocation": null,
      "net_profit": null,
      "profit_share_pool": null,
      "approval_items": []
    }
  ],
  "guardrails": [
    "read-only/manual first",
    "no accounting, tax, or investment claims",
    "no money movement"
  ]
}
```

## Guardrails

1. Read-only/manual first. Use exported reports, manually entered summaries, and static feeds before integrating live systems.
2. No accounting claims. Cain Union v1 is an operating dashboard, not accounting software and not the book of record.
3. No tax claims. Do not present tax advice, filing positions, or liability estimates as final.
4. No investment claims. Do not market returns, investment opportunities, securities, or profit guarantees.
5. No money movement. Cain Union v1 cannot initiate charges, refunds, payouts, transfers, payroll, bank changes, or profit-share distributions.
6. Approval boundaries. Owner approval is required before external commitments, customer-facing pricing changes, partner/staff profit-share communications, or any financial action.
7. No secrets or PII in shared feeds. Keep credentials, bank data, tax documents, payroll details, and customer personal data out of repo files and static exports.

## Implementation notes

Suggested barebones repo structure:

```text
docs/jukes-profit-center-finance-module-v1.md
config/jukes-profit-centers.v1.json
public/status/jukes-finance-status.example.json
```

Public-status commit checklist:
- Keep every finance file under `public/status` named `*.example.json`.
- Keep `visibility: "public-example-only"`, `example_only: true`, and the public/internal data policy fields in each finance status example.
- Keep finance metric values in `public/status` fake/null/example-only; never commit numeric live Juke's finance metrics there.
- Use authenticated internal dashboard/API storage for real Juke's finance feeds; do not place real feeds under `public`.
- Run `npm test` before committing changes that touch `public/status`.

Suggested dashboard integrations:
- Bel Air Intel parent dashboard links to Cain Union module status.
- Juke's internal dashboard links to event P&L and monthly review docs.
- Cain Union keeps static example feeds and policy configuration only until John approves deeper integrations.

## Open decisions for John

1. Confirm v1 approval thresholds, especially margin floor, labor %, COGS %, and profit-share approval amount.
2. Decide whether profit-share pool should be calculated by event only, monthly by profit center, or both.
3. Decide which system is the source of truth for gross sales by channel: POS, Stripe, Square, bank deposits, accounting export, or manual manager summary.
4. Decide whether overhead allocation starts as a flat percentage, fixed monthly amount, or owner-reviewed manual entry.
5. Decide who can mark an event P&L as closed and ready for owner review.
