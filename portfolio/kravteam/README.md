# KravTeam — From membership to club operations

**Product case study · Club management · UX, functional design and software quality**

KravTeam is a dedicated management application for a Krav Maga club. The original single-club product is used by a real club. It covers member tracking, club planning and administrative workflows, including invoices. I wanted to make the everyday work of running a club easier to navigate in one place.

## 01 · The operational journey

![Illustrative workflow with fictional members, training sessions and invoices](workflow.svg)

The challenge is not just creating a member form. It is connecting the club’s daily work with its administrative needs:

- **Membership:** a clear record of who belongs to the club.
- **Planning:** organise classes and make the schedule accessible.
- **Billing:** follow membership contributions and invoices alongside operational activity.

The visual above illustrates the workflow using entirely invented records, dates and amounts. It is not a production screenshot or a record of real activity.

## 02 · Product decisions

I focused on practical workflows, a consistent interface, mobile-friendly navigation and iterative refinement from user feedback. The original product uses React and TypeScript, with Supabase for its backend and tools for offline support and testing. My role combines product conception, functional decisions, UX, review and AI-assisted implementation.

This project matters to me because the product has real users. A new feature is not finished simply because its screen looks good: it also needs to fit the club's routine and remain understandable when something goes wrong.

## 03 · A multi-club direction

![Illustration of guided onboarding and two distinct in-memory demonstration profiles](multiclub.svg)

I also explored a separate **multi-club onboarding prototype**: six guided configuration steps for club identity, visual branding, organisation, contributions, team and review. It includes a live preview, light/dark themes and a first-steps guide.

**What has been verified:** 12 Node tests passed for the standalone prototype. A manual desktop-browser run exercised all six steps, required-field validation, the live preview, theme changes, and switching between two fictional club profiles with separate in-memory progress.

**What remains:** the prototype does not connect to a backend or the live club. Creating an actual multi-tenant product requires club-scoped membership and roles, database and storage access controls, partitioned offline caches, correctly scoped background jobs, and explicit cross-club access tests. Those server-side isolation tests have not been performed. No mobile-device validation or real payment integration is claimed for this prototype.

## 04 · Scope and confidentiality

The original club application remains private, and the prototype is separate from it. This case study contains only purpose-built illustrations and fictional examples; it contains no real member, club, health or payment records, no access to the production app, and no private repository link. I have not included estimated business metrics without supporting evidence.

[Back to my GitHub profile](../../README.md)
