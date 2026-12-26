# KravTeam — From membership to club operations

**Product case study · Software quality · User experience · AI-assisted development**

> A real club, one operational product, two user experiences. Make the work of running a club easier without making the software harder to use.

| **Product** | **My role** | **Technical environment** |
| :--- | :--- | :--- |
| Single-club CRM and member-facing application, used by a Krav Maga club | Product direction, functional design, UX, review and AI-assisted implementation | React, TypeScript, Vite, Supabase, PostgreSQL, Dexie, Vitest and Playwright |

**[The operational journey](#01--the-operational-journey)** · **[Architecture](#03--the-technical-architecture)** · **[Quality in practice](#04--quality-in-practice)** · **[Multi-club direction](#05--a-multi-club-direction)**

---

## 01 · The operational journey

### Committee dashboard

![Browser-rendered demonstration dashboard with real KravTeam UI components, fictional KPIs and members](dashboard.png)

*Component preview captured in Chromium. Uses the original cards, navigation, charts, belt icons, status chips and martial-arts team emblems; all numbers and identities are synthetic.*

A sports club is not just a member directory. It must coordinate training, attendance, communication, people and finances while serving different audiences.

The original product was built to bring these workflows together:

- **Membership and families:** member registration, history, family relationships, document management, CSV import and Excel exports.
- **Planning and attendance:** recurring sessions, multiple venues, RSVPs and waiting lists, cancellations, attendance tracking and statistics.
- **Financial administration:** contributions, Swiss QR invoices, bank-statement reconciliation with a preview before applying changes, credit notes and cash reporting.
- **Operations:** inventory, stock movements and sales, internal conversations, team channels, media library and notifications.

A member should be able to find the next session or check their account without navigating the committee's administrative tools. Staff should be able to act on exceptions rather than search through several disconnected screens.

### A member's training history

![Browser-rendered member grade history using original belt icons, badges and avatar ring](member-grades.png)

Grades and coaching diplomas are deliberately distinct. The committee can review the chronological history; the member can see what they have earned and what comes next.

### The member experience on mobile

<p align="center"><img src="member-mobile.png" width="390" alt="Light-theme preview of the original BeltJourney component, with seven belt grades, coaching diplomas and a fictional member"></p>

*These three browser captures render selected original React components and design-system styles in a local demonstration harness, with fictional data and a neutral demo brand. They are not captures from the connected production application. No database, account, or club member data was used.*

## 02 · My contribution and product decisions

My role is to translate real needs into functional behaviour and an interface that makes sense for the person using it. I combine product definition, UX and business-rule decisions with AI-assisted development, technical review, testing and iteration.

Three principles shaped this project:

1. **Start with the user journey.** Separate administration from the member experience; prioritise relevant tasks based on the user's role and context.
2. **Make financial operations reviewable.** Distinguish recorded invoices, actual payments and outstanding amounts. Preview imports, preserve corrections and avoid treating unknown amounts as zero.
3. **Design for the club's routine.** Mobile-friendly controls, offline-capable interactions, clear notifications and visible sync states are essential in a training environment.

The product is used by a real club. I don't claim quantified time savings or revenue outcomes without measured evidence.

### A consistent interface for a martial arts club

![KravTeam design system showing actual light and dark palette and example interface controls](design-system.svg)

The system gives the club a distinctive visual identity: graphite and warm white surfaces, a restrained red brand accent, and separate green status cues. The interface has a shared spacing and radius scale, Geist typography, accessible focus treatments and dark/light variants. The same components support the committee's information-rich desktop view and a more focused mobile member experience.

The previews render the actual BeltIcon, BeltRing, BeltBadge and BeltJourney components, including the original belt drawing geometry, rank colours and distinct diploma treatment. The Card, Sidebar, TopNav, Tabs, Avatar, KPI, Table, status chips and chart components are also reused directly. The display composition uses synthetic fixture data, preserving the typography, 4px spacing scale and light/dark tokens while keeping the actual club identity private.

---

## 03 · The technical architecture

![Conceptual architecture showing the two interfaces, local data, server-side access policies and test coverage](architecture.svg)

KravTeam's application architecture follows a local-first approach. IndexedDB (Dexie) provides local access to data; an incremental synchronisation mechanism reconciles changes with the backend. The application includes progressive web app support and service-worker tooling.

The backend uses Supabase and PostgreSQL. Row-level access policies help enforce role-dependent visibility and actions. The current product remains **single-club**; server-side authorisation must be redesigned and tested before reuse by independent clubs.

The architecture deliberately separates business logic from the graphical interface. This makes rules such as attendance, reconciliation and invoice calculation testable without relying exclusively on browser interactions.

**Key trade-off:** local-first software is responsive and can support offline workflows, but synchronisation, stale permissions, conflicts and pending writes require deliberate design and regression coverage.

## 04 · Quality in practice

![Three examples of reliability, mobile UX and accounting improvements from merged changes](quality.svg)

These three examples are derived from actual merged changes and test files in the private repository. They show how product development and quality assurance intersect.

### Reliability — a message was sent, but an update remained stuck

A preview could cut through a Unicode surrogate pair, leaving a conversation update in the queue even when the message itself had synchronised.

The change preserves valid character boundaries and repairs older queued previews without resending message content. Regression tests cover the preview after deletion and the recovery of an existing pending update. This was a concrete example of identifying the failing state, reproducing it, defining the expected behaviour and checking that unrelated fields remained intact.

### Mobile UX — users needed an obvious exit

A notification panel could be difficult to dismiss on a mobile device. The interaction was redesigned around explicit dismissal, a gesture, outside click and keyboard escape, with small-screen and desktop checks documented in the corresponding merged changes.

A detail as small as supporting a clear return path can matter more to users than adding another feature.

### Accounting — distinguish cash from outstanding amounts

Annual-close preparation introduced reviewable drafts, separate cash and receivable calculations, correction traceability and an integrity-checked export. Tests in the repository cover missing values, payment at a year boundary, draft resumption and preservation of an audit trail. This is a workflow for preparing and reviewing accounts, not a claim that statutory accounts are automatically certified.

### Verification approach

- **Vitest:** domain and service-level checks for billing, attendance, messaging and synchronisation.
- **Playwright:** browser journeys across screen sizes and browser engines; mobile interactions and UI regressions.
- **TypeScript and Vite:** type checks and production builds.
- **SQL migration replay:** rebuild an empty database to test migration consistency.

The repository's December 2026 pull requests document local validation, including a reported run of 2,500 tests with one conditional skip and targeted browser scenarios. These are recorded local results, not independently rerun figures or a claim of green hosted CI. The original repository and test records are private.

---

## 05 · A multi-club direction

![Browser capture of the independent onboarding prototype at step 2, with fictional club branding](onboarding-prototype.png)

*Actual capture of the separate local prototype at the visual-identity step; not an implemented production multiclub screen.*

The next ambition is to make the product usable by independent clubs without coupling their data or branding. A separate onboarding prototype explores six guided configuration steps: identity, branding, organisation, contributions, team and review, with a live preview, light/dark themes and a first-steps guide.

**Prototype validation:** 12 Node tests passed. A manual desktop-browser run exercised validation, all six steps, theme changes and switching between two entirely fictional club profiles. No real mobile-device or backend connection was tested in that prototype.

**Separate database foundation:** a new minimal PostgreSQL foundation was tested in an isolated in-memory PostgreSQL engine with synthetic identities. Positive and negative checks covered role-based access, rejection of cross-club references and writes, membership revocation, idempotent club creation and the prevention of self-promotion. Seven JavaScript tests passed for tenant-context and cache-key contracts.

**What remains:** integration into a separate private codebase, actual Supabase Auth and API verification, storage and realtime policies, partitioned offline caches and background jobs, full application testing and mobile validation. A working database foundation is not a complete multi-tenant product or proof of deployed tenant isolation.

## 06 · What this project demonstrates

- **Product ownership:** identify needs, organise the product around users and prioritise targeted improvements.
- **Functional quality:** convert tricky business rules and reported defects into expected behaviour and regression checks.
- **Technical judgement:** evaluate local-first architecture, data authorisation, integration boundaries and migration risks.
- **Delivery:** document scope, validate changes against representative workflows, work with AI-assisted development and iterate on real feedback.

KravTeam is especially meaningful to me because it has real users. The goal is not simply to build attractive screens. It is to make a product useful, understandable and reliable in practice.

---

**Confidentiality:** the original application remains private. All screens in this case study are local browser-rendered component or prototype previews using fictional data, and the diagrams are simplified summaries. Public images contain only generic reusable UI elements from the original component library; no actual club logo, client records, source code, private endpoints, credentials or private repository links are included. Results are not presented as audited financial reports or security certifications.

[Back to my GitHub profile](../../README.md)
