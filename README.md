<p align="center">
  <img src="assets/profile-banner.svg" width="100%" alt="Charles Altman — Technical product builder. Software QA, web applications and AI automation.">
</p>

<p align="center">
  <a href="#selected-work"><img src="assets/view-projects.svg" width="180" alt="View projects"></a>
  <a href="#open-source-contributions"><img src="assets/open-source.svg" width="180" alt="Open-source contributions"></a>
  <a href="#background-and-focus"><img src="assets/background.svg" width="180" alt="Career background and focus"></a>
  <a href="mailto:charles.altm@gmail.com"><img src="assets/contact.svg" width="180" alt="Send Charles an email"></a>
</p>

## Hello, I'm Charles.

I build tools around real problems. I especially enjoy taking a complex workflow and making it intuitive enough for someone else to use, whether that's a business process or a tool for game modding.

My background is in **software quality, technical product development and AI-assisted automation**. After studying software development and working in QA at Solware Auto, I moved into entrepreneurship, building digital products and learning how to turn user feedback into practical improvements.

**Open to roles in Switzerland and remote teams:** software QA & testing, technical product development and AI automation.

**Start here:** [Try KravTeam demo](https://kravteam-portfolio-demo.impera-agenc-0373.chatgpt.site) · [Reproducible QA sample](https://github.com/LeyZee/LeyZee/tree/main/portfolio/qa-sample) · [Live websites](#websites-and-digital-experiences) · [Merged open-source work](#open-source-contributions).

---

## Selected work

[Product applications](#product-applications) · [Websites and digital experiences](#websites-and-digital-experiences) · [Open-source contributions](#open-source-contributions)

<a id="product-applications"></a>

**Product applications and tools**

### [KravTeam — product case study](https://github.com/LeyZee/LeyZee/tree/main/portfolio/kravteam)

**Real-world software for a Krav Maga club: membership, grading, planning and Swiss invoicing**

<a href="https://github.com/LeyZee/LeyZee/tree/main/portfolio/kravteam"><img src="portfolio/kravteam/assets/02-member-grade-history.png" width="100%" alt="Browser-rendered KravTeam grade-history preview using original components and fictional data"></a>

The original single-club application is used by a Krav Maga club. The case study presents its local-first architecture, product decisions, three real quality improvements and a separate experimental multiclub direction. All visuals use fictional data. The original repository remains private.

- **Technical environment:** React, TypeScript, Supabase/PostgreSQL, Dexie and Workbox.
- **Quality focus:** offline workflows, messaging reliability, responsive interfaces and financial consistency.
- **Evidence:** original-component previews, documented product decisions and concrete regression fixes. The multi-club architecture is experimental, not a production claim.

<p><a href="https://kravteam-portfolio-demo.impera-agenc-0373.chatgpt.site"><img src="assets/try-kravteam.svg" width="180" alt="Try the interactive KravTeam demo"></a></p>

[Read the case study](https://github.com/LeyZee/LeyZee/tree/main/portfolio/kravteam) · [Open the public demo](https://kravteam-portfolio-demo.impera-agenc-0373.chatgpt.site). No account needed; this standalone interactive demonstration uses entirely fictional data and is not connected to the original club.

### [Club billing — reproducible QA sample](https://github.com/LeyZee/LeyZee/tree/main/portfolio/qa-sample)

**Independent synthetic exercise · 22 passing local tests · JavaScript / Node.js**

A compact, AI-assisted reference model for bank reconciliation: exact reference and amount matching, duplicate imports, ambiguous matches requiring review, refunds, cancellation, and club-scoped identifiers. The test matrix connects business rules to positive and negative assertions. No production data or bank connection.

[Read the sample and run its tests](https://github.com/LeyZee/LeyZee/tree/main/portfolio/qa-sample) · [View acceptance tests](https://github.com/LeyZee/LeyZee/blob/main/portfolio/qa-sample/tests/billing.test.mjs)

### [The Cartographer](https://github.com/LeyZee/the-cartographer)

**Open-source 3D campaign map editor for Total War: WARHAMMER III**

<a href="https://github.com/LeyZee/the-cartographer"><img src="https://raw.githubusercontent.com/LeyZee/the-cartographer/main/images/window.jpg" width="100%" alt="The Cartographer editor showing a three-dimensional terrain map and editing tools"></a>

A visual editor for shaping terrain, placing settlements and checking map constraints. I wanted to make campaign-map creation more accessible and less repetitive.

- **Technical environment:** JavaScript, WebGL2, Node.js, MCP.
- **My contribution:** product concept and direction, workflow design, testing and AI-assisted development.
- **Evidence:** documented MCP interface, a public Windows trial release and automated tests. The full playable-map export pipeline is still in development. A successful public Windows installer workflow also exercised installation, updates, failure/removal and GUI smoke checks.

[Explore the project website](https://leyzee.github.io/the-cartographer/) · [Source code](https://github.com/LeyZee/the-cartographer) · [MCP documentation](https://github.com/LeyZee/the-cartographer/blob/main/docs/REFERENCE.md) · [Successful Windows QA workflow](https://github.com/LeyZee/the-cartographer/actions/runs/51940007232)

### [IMPERA](https://github.com/LeyZee/impera)

**Agency management and AI-assisted conversation workflows**

<a href="https://github.com/LeyZee/impera#les-écrans"><img src="https://raw.githubusercontent.com/LeyZee/impera/main/docs/readme/ecrans/dashboard-jour.webp" width="100%" alt="IMPERA dashboard with example revenue, analytics and operational tasks; fictional data"></a>

<sub>Illustrated with the project's existing demonstration dashboard; all figures and records are fictional.</sub>

A modular application connecting operational workflows with an AI-assisted conversation engine and a supervision dashboard.

- **Technical environment:** TypeScript, React, Fastify and PostgreSQL.
- **My contribution:** product direction, functional decisions, workflow design and review, with AI-assisted implementation.

[Architecture and documentation](https://github.com/LeyZee/impera#sous-le-capot) · [Source code](https://github.com/LeyZee/impera)

### Clairière — financial reconciliation prototype

**Financial workflows · reproducible imports · traceability**

<img src="assets/projects/clairiere-demo.png" width="100%" alt="Clairière fictional demonstration showing sales, fees, a refund, a reconciled bank credit and no duplicate records on re-import">

A prototype that reconciles individual sales, fees, refunds and grouped bank credits. Its versioned example detects missing or contradictory evidence and tests duplicate imports. The screenshot shows the existing fictional demonstration, not actual financial accounts. Private repository; not statutory accounting software.

---

## Websites and digital experiences

### [Messalina Studio](https://messalina.studio/)

**Service business platform · public website · customer and learning journeys**

<a href="https://messalina.studio/"><img src="assets/projects/messalina-studio-public.webp" width="100%" alt="Live Messalina Studio homepage with a warm editorial visual identity and two clear service paths"></a>

Created for a studio offering shibari education and private sessions. The project combines a responsive public website with a private CRM and learning area, including booking, payments, course content, video sessions and replay access.

- **Technical environment:** Next.js, React, TypeScript, Tailwind CSS, PostgreSQL/Drizzle, Stripe and LiveKit.
- **My contribution:** product and business workflow design, user experience and AI-assisted implementation.
- **Public evidence:** the live website. The CRM, source code and student records remain private.

<p><a href="https://messalina.studio/"><img src="assets/visit-website.svg" width="180" alt="Visit Messalina Studio"></a></p>

### [The Lady's Realm — Bretonia.dev](https://bretonia.dev/)

**Editorial web design · interactive maps · bilingual community documentation**

<a href="https://bretonia.dev/"><img src="assets/projects/bretonia-public.webp" width="100%" alt="Live Bretonia.dev homepage with parchment-style campaign map, navigation and editorial typography"></a>

The public companion site for an independent Total War: WARHAMMER III fan project. Its visual identity draws on historical maps; it connects regional maps, a lore library, progress updates, modding guides and a structured community feedback journey.

- **My contribution:** visual direction, information architecture, product concept and AI-assisted development.
- **Public evidence:** an English/French live website and an open project repository. The campaign mod is still in development and is not yet downloadable.

<p><a href="https://bretonia.dev/"><img src="assets/visit-website.svg" width="180" alt="Visit Bretonia.dev"></a></p>

[Open the project repository](https://github.com/LeyZee/the-ladys-realm)

<sub>Website previews captured from the public pages on 27 December 2026 (Paris time). No private customer interfaces are included.</sub>

---

## Open-source contributions

I enjoy collaborating on tools that others use, especially investigating defects, reproducing edge cases and making changes easier to review.

**[CampaignMapToolkit · PR #11](https://github.com/TW-Campaign-Map-Modding-Team/CampaignMapToolkit/pull/11)** · Merged September 2026  
Investigated a file-format parsing defect affecting two campaign maps. The accepted change preserves existing data and adds round-trip regression tests. Two maintainers approved the pull request.

**[Warscape Community Editor · PR #167](https://github.com/MrJox/warscape_community_editor/pull/167)** · Merged December 2026  
Added support for editing and saving Warhammer III environment and lighting files. The contribution documents compatibility checks, round-trip tests and the limitations of the initial implementation.

Both contributions were developed with AI assistance and reviewed upstream.

---

## Background and focus

**2021–2023 · Solware Auto — Software QA apprenticeship**  
Functional specifications, acceptance and integration testing, reproduction and reporting of anomalies.

**2023 · BTS SIO (SLAM) — AFIP Lyon**  
Software development and information systems.

**2022–2026 · Entrepreneurial projects**  
Web design, web applications, client workflows, product direction and AI-assisted tooling.

### What I care about

- **Product:** clear requirements, useful interfaces and feedback from real users.
- **Quality:** reproducible bugs, regression testing and transparent limitations.
- **Technology:** web applications, APIs, model context protocol (MCP) and automation.
- **Collaboration:** clear documentation, reviewable changes and honest ownership.

I use AI tools as part of my development workflow. I care about being able to explain what a system does, why a decision was made and how the result was checked.

---

<p align="center">
  <strong>Open to opportunities in Switzerland and remote teams</strong><br>
  Software QA · Technical product · AI automation<br>
  <a href="mailto:charles.altm@gmail.com">charles.altm@gmail.com</a>
</p>
