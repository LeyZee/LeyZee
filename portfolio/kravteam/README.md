# KravTeam — From membership to club operations

**Product design · Functional quality · Local-first software · AI-assisted development**

A Krav Maga club needs more than a member directory. KravTeam brings training, attendance, membership, communications and finances into one operational product, with separate experiences for the committee and members.

| **At a glance** | |
| :--- | :--- |
| **Product status** | Single-club application used by a real Krav Maga club |
| **My contribution** | Product direction, business rules, UX, technical review, AI-assisted implementation and testing |
| **Technical stack** | React · TypeScript · Vite · Dexie · Supabase · PostgreSQL |
| **Quality tooling** | Vitest · Playwright · TypeScript checks · SQL migration replay |

[**Try the interactive public demo**](https://kravteam-portfolio-demo.impera-agenc-0373.chatgpt.site) · [Reproducible QA sample](../qa-sample/) 

> The standalone, browser-only demo lets visitors explore fictional members, belt grades, attendance and a simulated CHF invoice flow. It is a simplified demonstration, not the production app, and it does not retain data or connect to a real bank.

[Product](#01--the-operational-journey) · [Design](#02--my-contribution-and-product-decisions) · [Architecture](#03--the-technical-architecture) · [Quality](#04--quality-in-practice) · [Multi-club](#05--a-multi-club-direction)

> **About the visuals:** screenshots 01–04 are browser-rendered previews of selected original KravTeam components, assembled in an isolated local fixture. They use fictional data and neutral branding, not the connected production application. Screenshot 07 is a separate, interactive onboarding prototype.

---

## 01 · The operational journey

### A single view for the club committee

![Dashboard preview using original KravTeam components, synthetic indicators and member rows](assets/01-committee-dashboard.png)

*Figure 01 · Committee dashboard: membership, cash collected, amounts outstanding, attendance and upcoming sessions.*

The product covers four connected areas:

- **Members and families:** registration, member files, progression, family relationships and document management.
- **Training:** recurring sessions, venues, responses, waiting lists, attendance and statistics.
- **Finances:** contributions, Swiss QR invoices, bank reconciliation with preview, credit notes and cash reporting.
- **Club operations:** inventory, sales, conversations, teams, media and notifications.

The committee needs to see what demands attention first. A member, by contrast, should be able to find the next session, understand their progression and check their own account without navigating administrative tools.

### A member's training history

![Member grade-history preview showing the actual belt icon geometry, avatar ring and separate coaching diploma category](assets/02-member-grade-history.png)

*Figure 02 · Committee member file: belt history, dates and coaching diplomas.*

A belt and a coaching diploma are different achievements. The interface represents them separately, with the same colour and iconography throughout the application.

### The member experience on mobile

<p align="center">
  <img src="assets/03-member-grade-journey-mobile.png" width="390" alt="The original BeltJourney component in light mode, showing earned belts, the current grade, subdued future grades and coaching diplomas">
</p>

*Figure 03 · Member journey: completed grades, current belt, future goals and declared qualifications.*

---

## 02 · My contribution and product decisions

I translate operational needs into business rules, functional requirements and user-facing workflows, then work through implementation and validation with AI assistance.

Three decisions shaped KravTeam:

1. **Different interfaces for different roles.** Committee members need administrative detail and actionable exceptions; members need a simpler mobile experience.
2. **Reviewable financial workflows.** Recorded invoices, payments and outstanding amounts remain distinct. Imports are previewed and corrections traceable.
3. **A design system adapted to real use.** Shared components, visible sync states and mobile-friendly interactions reduce unnecessary complexity.

![Original KravTeam design components demonstrated in dark and light modes with matching palette, belts and controls](assets/04-design-system.png)

*Figure 04 · Actual design-system tokens and components rendered side by side.*

The visual system uses graphite and warm-white surfaces, a restrained red action accent, green status cues, Geist typography and a 4 px spacing scale. The original belt icons, avatar rings, grade badges and journey component are reused in the previews, alongside the application's cards, tabs, navigation, tables, KPIs and charts.

---

## 03 · The technical architecture

![Simplified local-first architecture with a client data layer, incremental synchronisation and server-side access policies](assets/05-local-first-architecture.svg)

*Figure 05 · Conceptual architecture of the current single-club product.*

**Local-first client.** IndexedDB through Dexie provides local access to data. Incremental synchronisation reconciles pending changes with the back end. Progressive web app tooling supports installation and offline workflows.

**Server-side authorisation.** Supabase and PostgreSQL provide persistence and row-level policies. UI-level visibility is not an access-control boundary.

**Testable rules.** Separating business logic from presentation enables targeted checks of attendance, invoice calculations, reconciliation and synchronisation.

The trade-off is deliberate: local responsiveness and offline capabilities require careful handling of conflicts, stale permissions and queued writes.

---

## 04 · Quality in practice

![Three actual merged changes described through problem, decision and verification](assets/06-quality-evidence.svg)

*Figure 06 · Examples drawn from merged changes and regression tests in the private repository.*

- **Reliability:** a Unicode character could be split in a message preview, leaving a conversation update pending even after the message synced. The fix preserves valid boundaries and repairs older queued previews without resending messages.
- **Mobile UX:** users needed an obvious way to dismiss the notification panel. The redesign supports explicit dismissal, a gesture, outside click and Escape.
- **Accounting:** annual-close preparation separates cash from receivables, preserves reviewable drafts and supports an integrity-checked export. It does not certify statutory accounts.

**Verification approach:** domain and service tests with Vitest; browser scenarios with Playwright; TypeScript and Vite build checks; migration replay against a fresh database.

December 2026 pull requests document a local run of 2,500 tests with one conditional skip and targeted browser scenarios. These are reported local results, not independently rerun figures or evidence of green hosted CI. The original repository is private.

---

## 05 · A multi-club direction

![Capture of the local multiclub onboarding prototype at step 3 organisation, with a fictional club logo and live preview](assets/07-multiclub-onboarding-prototype.png)

*Figure 07 · Interactive prototype: six guided steps, configurable club branding and a live preview.*

The next goal is to support independent clubs without coupling their branding, data or permissions. This is a separate development effort, not a feature deployed in the single-club application.

| **Stage** | **Evidence / status** |
| :--- | :--- |
| Guided onboarding | 12 Node tests passed; desktop-browser run covered all six steps, validation, themes and switching between two fictional profiles. No production connection. |
| Data foundation | Isolated PostgreSQL tests with synthetic identities covered cross-club access rejection, role boundaries, membership revocation and idempotent club creation. Seven JavaScript tenant-context and cache-key tests passed. |
| Remaining integration | Actual Supabase Auth/API, Storage and Realtime isolation, partitioned offline caches, background jobs, full application and device tests. |

The prototype and database foundation are separate. Neither proves that the complete multiclub application or production tenant isolation has been delivered.

---

## 06 · What this project demonstrates

- **Product ownership:** organise the software around real users and workflows.
- **Functional quality:** turn defects and business rules into expected behaviour and regression checks.
- **Technical judgement:** reason about synchronisation, authorisation, migrations and integration boundaries.
- **Delivery:** use AI-assisted development, review and validation to iterate on feedback.

The application is used by a real club. I do not claim measured time savings, revenue improvements or security certification without evidence.

**Confidentiality:** no real client records, club logo, credentials, private endpoints, source code or private repository links appear in this case study. The diagrams are simplified illustrations; amounts, identities and schedules in the screenshots are fictional.

[Back to my GitHub profile](../../README.md)
