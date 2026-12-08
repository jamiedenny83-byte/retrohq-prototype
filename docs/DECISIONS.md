# RetroHQ decision record

## 2026-10-23 — Production reads and evidence-gated sourcing

User explicitly authorises finishing/uploading the isolated production read and resale-opportunity work. This supersedes the historical Sandbox-only scope in AGENTS/older issues; no listing writes, automatic purchases, main merge, branch rename or new Codespace. Production has separate settings/RuName/callback/cache/token store while EBAY_ENV may stay sandbox. Existing physical stock must be explicitly linked; remote listings never imply zero-cost acquisitions. Production returns retain their duplicate ledger. Manual sync now; server/shared storage and unattended multi-channel selling remain later work.

Top10 is a per-category ranking of reviewed real offers, not an invented or guaranteed bargain feed. Exact platform/condition/completeness and direct CeX cash quote are required along with every landed cost and fresh availability confirmation. Use a configurable lower cash-profit threshold for reseller trades. When production Browse lacks credentials/access, show the real limitation and allow manual eBay offer research; do not treat Sandbox data or unverified Vinted access as live opportunities.

## 2026-10-13 — buying and inventory first; clearer screens
- User clarified that eBay and crosslisting remain central development priorities. Establish daily use of the core system, then build marketplace selling on that same inventory; do not interpret the core-first sequence as deprioritising marketplace integration.
- User wants RetroHQ usable for buying and physical stock management now; eBay remains important but optional and must not block that workflow. Prioritise acquisition, valuation, locations, processing, inventory accuracy and recoverable records before more marketplace breadth.
- User found the sales screen cluttered and scenario buttons confusing. Show only the chosen scenario's order, preserve accumulated progress, explain fictional items and expected outcomes, and put technical evidence and return controls behind expandable details.
- The current product is still a single-browser prototype. Backup export exists; restore UI and shared durable storage remain gaps before reliance as a sole operational stock system. Do not imply a full operational acceptance test has passed.

## 2026-10-13 — offline acceptance first
- User approved isolated demo mode for 8.4 to stop Sandbox website errors blocking RetroHQ development. Use the same normalized order model and reconciliation engine as the preserved eBay integration.
- Keep fictional inventory in separate storage, label every demo screen, block provider requests and make returning to the original workspace explicit. Reset/export must target only the current workspace.
- Pause Sandbox checkout troubleshooting. Connectivity and zero-order retrieval are verified by user reports; no paid order has completed. Revisit that small integration acceptance test later; do not claim simulated acceptance proves eBay end-to-end readiness.
- This changes the earlier strict sequencing gate: useful app development/testing may proceed using offline acceptance while the real paid-order check remains outstanding. Further milestones still need their implementation scope scheduled.

## 2026-10-11 — confirmed roadmap
- 8.4: automatic capture of eBay sale details, inventory matching, prices, available fee evidence, stock updates and fulfilment review. Read-only Sandbox seller calls; explicit review before stock changes. Sources: issues #50 and #51, confirmed by the user in the development chat.
- 8.5: complete item history, stock ageing, processing priorities, bulk-buy profitability and inventory accuracy.
- 8.6+: reassess read-only listing visibility and other marketplace integrations.
- Listing creation/publishing/crosslisting is parked. RetroHQ must work with orders from listings created by any tool, using Fulfillment order SKU/listing identity rather than relying on Inventory API coverage.
- CeX prerequisite is satisfied by the user's successful Silent Hill 2 PS2 test. Preserve game identity, UK retail/cash/voucher evidence and hardware matching.
- Keep the existing Codespace and port 8006 to preserve the working eBay callback origin. A branch change does not require creating another Codespace.
- Requested branch name: `current`, only if safe. Defer rename while its effect on the existing checkout is unverified: `retrohq-test-8.3` is the head of draft PR #47, which GitHub closes on head-branch rename. Do not perform a destructive rename merely to change the display name.
- Durable continuity belongs in the repository: handover, decisions, work log and milestone acceptance notes. Summarise chats; never publish secrets or private transcripts.

## Evidence and limitations
- The referenced chats expose recent user messages but assistant replies resolve only to content-reference placeholders. They are not a recoverable source of the complete earlier plan.
- GitHub issues #50/#51 contain the actual staged plan and take precedence over guesses about unavailable notes.
- No running Codespace checkout, uncommitted changes or live secrets have been inspected from this local development session.

## 2026-10-13 — crosslisting adopted as a product direction
- Following the Nifty review, the user explicitly wants crosslisting included in RetroHQ's future selling capabilities. This supersedes the earlier decision to park crosslisting indefinitely; it does not expand the current read-only 8.4 trial.
- Target experience: one physical stock record, reusable photos/details, marketplace-specific listing previews and prices, linked external listing IDs, sale detection and removal of remaining listings with visible failures and retry/review actions. Shop sales must also trigger the same stock reconciliation.
- Recommended sequence: finish paid-order 8.4 acceptance; deliver 8.5 inventory/history/accuracy foundations; scope crosslisting for 8.6+ starting with eBay and one suitable additional UK marketplace. Exact channels, release numbering and implementation schedule remain to be established.
- Before unattended publishing/delisting: persistent shared server storage, tested backups/restoration, background workers, idempotent jobs, audit history and recovery from partial marketplace failures. Cross-market removal has latency and cannot guarantee zero simultaneous sales.
- Evaluate supported marketplace APIs and any documented third-party integration before choosing build versus service integration. No Nifty API/partnership or ability to embed its service has been verified. User intent is crosslisting capability, not authorisation to subscribe to Nifty.
- Preserve CeX, existing Codespace and OAuth configuration. Any future listing-write permissions require a deliberate, separately tested connection change.
- Research basis: [Nifty product overview](https://nifty.ai/), [order analytics](https://docs.nifty.ai/analytics/orders), [inventory filters](https://docs.nifty.ai/inventory-management/search-sort-and-filter). Public documentation review, not a hands-on reliability comparison. Nifty is ahead in multi-market selling automation; RetroHQ's differentiators are specialist acquisition valuation and physical stock processing. Do not claim overall superiority.

## 2026-10-13 — Photo identification and barcode repair
User confirmed recognition of their own item photo is a core original requirement, and selected preparing OpenAI integration without an existing API key. Implemented optional private server-side Responses integration, confirmation before catalogue search, and barcode validation/resolved identity propagation. Preserve acquisition cost/location and existing CeX/Seller configuration. Setup and acceptance limits: PHOTO_BARCODE.md. Real photo acceptance requires the user's private API key; do not claim live recognition tested.

## 2026-10-13 — Connected reseller journey
User clarified the product purpose: replace repeated Lens identification, eBay research, inventory entry and listing/stock administration with one connected record. Explicitly authorised building/uploading the photo → buying decision → inventory segment now. Retain a compressed reference photo, confirmed identity, valuation evidence and acquisition cost snapshot. Keep unknown costs unknown and estimates distinct from actual sale profit. Listing/crosslisting remains an important next extension, not implemented by this acquisition change.

## 2026-10-13 — Fast everyday photo search
User requested one/two-action capture and explicitly removed the administrator PIN from everyday photo identification. Photo search opens native capture/file selection in the original click gesture and submits automatically after decoding/resizing. Result review stays explicit; no automatic purchase/stock changes. Existing private Codespace access is the access boundary for this trial, and the port must remain private. Seller PIN, OAuth, callback and secrets remain unchanged. Do not deploy publicly without normal user authentication. Physical phone/browser camera behaviour still needs user acceptance.

## 2026-10-13 — User trial refinements
User reports successful real photo identification after adding API credit. Requested removal of repeated high-confidence description confirmation, default boxed games, sale-price/channel-fee defaults, basket sales with discount/credit, and separate sold inventory. Implemented high-confidence automatic market lookup but retained ambiguous catalogue confirmation; image confidence is not exact catalogue proof. Game box default remains explicitly overridable. Checkout is one atomic saved state including transaction, item allocation and credit deduction; credit is tender, not discount. Live inventory excludes sold lifecycle states and sale records; sold records are preserved. Shared phone/laptop persistence and marketplace publishing remain separate future work.

## 2026-10-13 — Editable inventory and preparation boundaries
User requested purchase/value editing and fewer processing stages with no manual progression into Sold. Implemented available-item editor (purchase/current value/location/notes), historical before snapshots and timeline; current manual value does not rewrite acquisition evidence or listing prices. Preparation is Acquired → Preparing → Ready to list, with legacy Needs states grouped under Preparing. Processing cannot create/reverse sales or manage Listed; checkout/import controls sale state and Sales owns local dispatch/returns.

## 2026-10-13 — Sale defaults and preparation handoff
User clarified sale default must be current RetroHQ market value with override; this supersedes listed-price defaults. Preparation still stops at Ready to list, but provides explicit listing/sale handoff. Recording an existing eBay listing does not publish. Sold remains controlled by checkout/import.

## 2026-10-15 — Clear workspace and quick actions
User requests fewer clicks, more obvious value editing and a lighter, easier-to-read desktop. Use two item tabs with secondary information expandable; retain purchase evidence, buying snapshot and timeline. Global quick actions; contextual sale selection. Light default with dark option. ResellerAI research informs a proposed unified review step; no listing-write integration is implied or enabled.

## 2026-10-20 — CeX catalogue title normalisation
User reports multiple identified games fail UK valuation. Distinguish PriceCharting identity confirmation from CeX UK price confirmation in UI. Normalise conservative catalogue typography across titles, while retaining platform, meaningful title words and explicit CeX edition confirmation. Do not invent UK value or convert US reference prices.

## 2026-10-22 — Operations and acquisition
User authorises previously deferred Flipwise-inspired operations, one-screen acquisition and reduced confirmations. One clear exact game/platform match may auto-load CeX; no edition ambiguity is bypassed. Listings remain local records/recommendations. Unknown costs and return histories are excluded from confirmed profitability. On 2026-10-22 user authorises read-only production eBay listing/order integration and opportunity research; keep it isolated from Sandbox. No marketplace writes or automated purchases requested.


## 2026-10-26 — Appearance first
User approved the design benchmarks and requested separate stages: desktop aesthetic refresh and review, then usability/workflow improvements, then phone testing. First pass changes typography, spacing, surfaces, purple accent, forms, tables and light/dark consistency through visual-refresh.css. Navigation, record model and provider logic stay intact. Stock desk detail previews, new acquisition flow and shared device storage are later work; phone acceptance is deferred. Pre-refresh rollback: retrohq-rollback-before-visual-refresh at 71d45d35a6b627033cdda64abd438c899c5479d0.


## 2026-10-26 — Three distinct themes
User found light cards/navigation hard to separate and requested clearer light SaaS styling, a different sidebar for purple/dark and an optional graphic Retro theme with Easter eggs. Implemented Light (blue-grey workspace, white bordered cards, navy sidebar), Dark (plum surfaces, teal sidebar), Retro (cream, plum, sunset stripes and original SVG landscape/cartridge mascot). Explicit labelled theme selector remembers the existing theme preference. Easter egg is confined to Retro and never reads or changes stock. Research references: Cuphead official site, SquachWatch official emulator, Zoho CRM navigation and HubSpot navigation, Google Material foundations; use original artwork rather than third-party assets. Workflow and phone work remain separate. Rollback before this pass: retrohq-rollback-before-three-themes at aa79e66c77f10c1b18d46064ce09fdcef15bfbbf.


## 2026-10-26 — Immersive Retro appearance
User likes the three themes and requests a more extreme Retro theme across the main workspace. Added a scoped retro-world.css and original retro-workspace.svg: large sunset/racing hero, plum illustrated page header, curved sunset stripes around the work panels, multicolour metric cards, stronger printed panel shadows and teal table headings. All selectors target Retro; Light/Dark and data/provider logic are unchanged. Prior checkpoint d8f0dbfa579528c3adc1eb8c486a903c8833cbe3 preserved at retrohq-rollback-before-retro-world. Workflow and real-phone work remain separate.


## 2026-10-26 — Live resale discovery before seller acceptance
User requests resale to populate independently of previous records; next priorities are real eBay integration testing, then streamlining. Add bounded live Browse starter searches on entering Resale opportunities, up to six deduplicated GBP fixed-price candidates per category, with explicit check times and missing-cost labels. No stock/watchlist prerequisite and no polling. Candidates require exact CeX/completeness/cost review before existing Top10 cash-profit eligibility. Browse market credentials remain separate from seller-account consent. Demo blocks calls; access errors preserve prior session candidates without fabricating deals. Rollback at a93e906 via retrohq-rollback-before-resale-discovery. Earlier unpublished setup-guide wording remains local.


## 2026-10-28 — Shared inventory and production sales
User authorises eBay-only listings to create inventory and paid eBay orders to enter the normal Sales/receipts/fulfilment/reporting workflows. Inventory remains the shared physical-unit record. Initial historical sales are separate from current available quantity. Exact listing/variation matching, order-line idempotency, explicit owned-stock matching, missing-cost labels and retained return/change review prevent fabricated cost basis or destructive stock inference. First migration protects a browser recovery copy. No eBay writes, new OAuth permissions, shared device storage or billing introduced.

Optional future product architecture: Inventory core, Sales and Market Insights modules, marketplace connectors such as eBay within Sales. User prioritises their own complete system now; paid access/account boundaries remain a future deliberate implementation.

Validation: 69 Node tests pass; Python 67 run, 66 pass and one Windows POSIX skip; focused production 8 pass after timestamp regression assertion. Controlled browser checks pass initial/history counts, six views, cost entry and confirmed profit, shared linked-unit sale, transaction history, repeat/reload idempotency, provider failure retention, pre-import recovery and failed recovery-write retention. Actual account acceptance remains next. See UNIFIED_INVENTORY_TRIAL.md. Rollback retrohq-rollback-before-unified-inventory at f8c5084335b4be7c36e298acd4213c4fe4ff0eb6. Existing unuploaded guide edits remain separate.


## 2026-10-29 — Initial import and daily stock review
User requests new-user stock initialisation followed by daily workflows, duplicate prevention for identical physical copies, complete available eBay listing information, listing price as the imported market estimate and configured marketplace fee defaults. Add saved first-import decisions, exact owned-unit links, explicitly confirmed new/remainder quantities, separate historical sales and a resumable daily review for new/unmatched stock. Preview does not change items; confirmation protects a browser recovery copy. Existing linked paid sales continue through normal inventory/Sales/receipts. Quantities and acquisition evidence are retained; titles never merge stock automatically.

Imported eBay stock uses its GBP listing price as an editable asking-price market estimate, preserving manual overrides and owned valuations. Apply business eBay fee defaults as unconfirmed selling-cost estimates; keep purchase/preparation costs separate. Bounded cached read-only GetItem enrichment preserves available description, condition/category, brand, specifics/variation attributes, barcodes/product references, photos and shipping/return terms, with pending detail disclosure. Exclude buyer/seller contact data and active description HTML. Manual in-store checkout keeps editable price and percentage/fixed fees using configured defaults.

Future write-enabled connection should reduce quantity for units sold locally and end a listing only when none remain, with duplicate/retry protection and visible success. This is a recorded requirement, not implemented or newly permissioned. Preserve current OAuth, CeX, draft branch/base and private Codespace. Optional product modules remain future direction; no billing/accounts/shared storage introduced.

Validation: 82 Node tests pass. Python71 run,70 pass and one Windows POSIX skip; metadata-specific4 pass after final shipping-field addition. Controlled browser acceptance passes preview immutability, persisted decisions, three same-title units staying three, owned cost preservation, recovery copy, daily matched sale, gated new stock, imported value/details/photos/default fees, manual in-store price and percentage, deferred quantity warning and repeat sync. Rollback retrohq-rollback-before-stock-onboarding at bad37a1df954fab084d543e2ca68d7280589d500. Real account acceptance remains next; no live stock import performed by the agent.


## 2026-10-29 — Inline import, duplicate silo and one Sales page
User reports repeated manual eBay syncs, blank values, repeated imported listing rows, popup-heavy decisions, stock not appearing until a separate confirmation, and duplicate Sales/Sold inventory navigation. Replace the main decision flow with inline suggestions, unit selection and per-row atomic Link/Add/Later actions; accepted units appear immediately in Inventory. A single user fetch automatically drains missing detail-only batches with progress/cancel and no repeated listing/order retrieval. Backend detail requests remain PIN/same-origin protected and scoped to the snapshot's own listing/variation identities. Preserve all OAuth settings and read-only scope.

Fill unknown linked market values from the GBP listing price, preserving real manual/CeX overrides; fill missing listing metadata and show values/fee estimates directly on each import row. Already linked records refresh in place inside an expandable silo, not as new-import decisions. Conflicting repeated source listing+SKU rows create no new units. Excess untouched import placeholders and explicitly unselected linked units during overlap review are held outside all available-stock/sale/preparation checks, retaining records, costs and history. A confirmed genuinely separate physical unit can be released unlisted. Genuine multiple-copy quantities are grouped in Inventory with per-unit history underneath.

Unify Sales and Sold inventory into one Sales page with search, receipts, fulfilment, actual-cost controls and legacy sold records. Keep legacy navigation as an alias; no sale deletion. Add optional current-stock CSV onboarding with mapped fields/preview, GBP validation, quantity limits, SHA-256 repeat-file protection and identity duplicate review. This is not a verified SumUp/Goodtill adapter or sales-history importer; user has no EPOS currently. Preserve customer-module optional direction without introducing billing/accounts/shared device storage.

Validation:96 Node tests pass. Python76 run,75 pass and one Windows POSIX skip. Controlled browser acceptance passes one snapshot plus automatic detail batches, no decision popups, suggested exact-unit links, immediate inventory/value visibility, duplicate source silo, quantity groups/search, daily paid sale, unified Sales/legacy link, optional CSV stock import, recovery copy, reload and all themes. No real operator inventory was read or imported by the agent. See INLINE_IMPORT_TRIAL.md. Verified rollback retrohq-rollback-before-inline-import at65ba9672e47e8b1864aa364f581f16226b6c2f25. Earlier unpublished local guide edits remain separate.


## 2026-10-30 — Paid eBay sales and separate history import
User likes the inline inventory workflow but reports eBay sold orders missing from Sales. Verified the official Fulfillment schema: no cancellation is NONE_REQUESTED, previously rejected by Python normalization and both sales eligibility engines. Accept this documented value alongside existing compatible states; continue rejecting pending payment, actual cancellations/refunds and unsupported currency. Preserve all OAuth configuration and read-only scope.

The primary inline inventory fetch now imports eligible paid orders directly to Sales and normal receipts. Historical/unmatched sales create sold-only records with unknown costs and do not consume present-day available stock. New exact-linked sales retain the owned unit's costs. Backfilled older orders cannot explain a current quantity decline unless a previously observed unpaid order actually becomes paid. Existing sale deduplication, explicit stock matching, return review and receipt allocation remain in place.

Sales gains a protected direct order reader with 30/90/365/730-day creation-date ranges and no listing-detail fetch. Truncated history is not committed; repeat imports use the production order/line ledger. Add visible payment/change exceptions, All saved sales totals and an automatic pre-sales recovery copy. Dispatched records stay in Sales but leave the pick/pack queue. The regular inventory read retains its 30-day modified-order range. No aesthetic redesign, account/module billing or eBay write operations.

Validation: 101 Node tests pass; Python80 run,79 pass,one Windows POSIX skip. Controlled browser sales checks pass direct import, real cancellation-state eligibility, unchanged available stock for historical orders, one receipt, unpaid exceptions, repeat/reload deduplication, recovery copy and failed-read preservation. Existing inline inventory browser acceptance passes all scenarios and themes. See EBAY_SALES_TRIAL.md. Real-account sales acceptance remains pending operator testing. Exact rollback retrohq-rollback-before-sales-history preserved locally and remotely at9c0f3bed0cf9c9af9399e93081e017bb363ab7a5. Earlier unuploaded local operational guide edits remain separate.


## 2026-10-30 — Visible sale values and default fee association
User confirms live eBay sales arrive but reports missing value information and uncertainty over processing costs. The Sales page reused the inventory table: its blank Market field represented unknown stock valuation, not missing sale revenue. Replace this with a sales-specific table showing actual item revenue, buyer postage, known reference value separately, marketplace fee amount and percentage, purchase cost, preparation cost, confirmed net profit, lifecycle and direct cost review. Keep the search results and sample sales table consistent. Unknown preparation/purchase costs remain unknown; no sale price is relabelled as a market valuation.

Show business-default fee estimates explicitly before actual-cost confirmation. Read-only resync backfills missing estimates on existing production sales even when the listing is no longer active, and refreshes unconfirmed estimates from current defaults. Recorded actual/manual fees and confirmed costs remain intact. Cost review prefills the calculated GBP fee rather than showing an unexplained percentage or coercing a missing fee to zero. Acquisition/preparation remains separate from marketplace processing fees; no invented expenses or confirmed profit.

Validation:104 Node tests pass, including fee calculation, zero/missing defaults, old-record backfill, recorded-fee preservation and unchanged unknown purchase/preparation costs. Controlled browser checks pass visible sold value/fee/percentage, direct cost review with fee prefilled and preparation blank, search, repeat imports, receipts, reload, recovery and failed-read preservation. Existing inline inventory acceptance passes all scenarios/themes. Python code and endpoints unchanged; full regression CI runs on upload. User already confirmed real sales arrival; new value/fee screen still needs live operator acceptance. Exact rollback retrohq-rollback-before-sales-values preserved locally and remotely atedcf0b81bcf5aee22ed66942c0ad0a199df8cc84. Existing private operational guide edits remain separate.


## 2026-10-30 — Production Sales cleanup and actionable identification
User confirms sales values, inventory matching and ease of use, asks whether eBay shipment changes update dispatch and requests removing Sandbox from normal Sales. Verified existing production reconciliation changes an imported paid order from Sold/Packaged to Dispatched on the next import when eBay reports FULFILLED; the pick/pack queue then excludes it. No live background polling is promised. Remove the Sandbox orders panel from the normal Sales page while preserving isolated offline practice and Sandbox OAuth/settings.

User also reports Identify item opens Processing with no identification action. Add a dedicated existing-item identification dialog and route the dashboard task directly to it. Search the existing market connector, select catalogue candidates, check the physical item and explicitly confirm. Manual confirmation supports items without catalogue matches. Clear only the identification flag; preserve physical record ID, listing/SKU, costs, sale, valuation and history. Capture previous identity fields and confirmation provenance. Unchecked/incomplete confirmation cannot save. Reject unsafe fields and stale catalogue provenance; editing fields invalidates pending selection. Identification never adds stock or requires another acquisition. Add a direct identification control on item details, keep value tasks actionable, suppress irrelevant identification priorities for already dispatched/completed sales and separate task label/title visually.

Validation:107 Node tests pass. Controlled browser checks pass unshipped-to-FULFILLED transition with one receipt and no extra inventory, queue removal and absent Sandbox on normal Sales. Identity browser acceptance passes dashboard routing, cancellation/unchecked guards, catalogue selection, same-record confirmation, retained costs/listing, task removal and reload. Offline sales practice still renders. Python endpoints/scopes/CeX logic untouched; full CI follows upload. Operator has confirmed real sales/inventory/value acceptance; physical eBay shipment and new identity-screen acceptance remain pending. Exact rollback retrohq-rollback-before-sales-cleanup preserved locally and remotely at76260f745135b178cb408b843d882da2a9fc0751. Prior local operational guide edits remain separate.


## 2026-10-30 — Working sales periods and current stock-platform counts
User reports dashboard date buttons do not change figures, and a corrected game still appears to be a console in stock health. Root cause: dashboard computed selected-period sales but displayed lifetime revenue, while controls sat above current-stock metrics. Separate current inventory from Sales performance, show selected-period revenue/unit counts, and use the same date rule for normal Sales totals, sold rows, search and receipts. Shipping queue remains all outstanding orders. Inclusive 1/7/30-day ranges exclude invalid/future dates, use the UK current date and retain an explicit All saved sales option. No historical stock snapshots are fabricated from current inventory.

Platform tiles combine games and hardware but previously showed only a combined count. Now show current-category game/console breakdowns, prefer the current item platform over older identity metadata, normalise common aliases (including Game Boy colour/color and SNES), and recalculate from available stock every render. Sold/held stock is excluded. Tile navigation opens exact matching games/consoles with an explicit persistent clear-platform control, rather than broad title matching that could include toys/accessories. Stored identity/source metadata is not rewritten by reporting.

Validation:109 Node tests pass, including inclusive boundaries, month/year/leap-day cases, invalid/future dates, category correction, current-platform precedence and sold/held exclusions. Controlled browser acceptance verifies Today/7/30/All totals and counts, stable current stock, console-to-game correction reflected immediately and after reload, exact tile inventory/clear filter, and matching Sales rows/receipts/search periods. No Python/provider/OAuth/CeX changes; full regression CI follows upload. Exact rollback retrohq-rollback-before-period-filter preserved locally and remotely at104d678f54dddc94ffdb4e66d11580c114fa1b51. Prior private operational guide edits remain separate. Operator live acceptance of dashboard corrections remains next.


## 2026-10-31 — Redundant GitHub branch cleanup
User authorised cleaning accumulated backup branches. Audited44 remote heads, current worktree, default branch, open PR47 (test8.3→test8.2) and PR15 (milestone2→main), branch protection and exact ancestry. Before deletion, created and verified a self-contained Git bundle plus original branch-name/SHA map and private local-edits patches. Removed33 redundant ancestor-only branch refs through GitHub UI; retained11, including main, current test8.3, PR bases/heads, latest rollback-before-period-filter and all unique unmerged work. Fresh ls-remote confirmed the exact retained names/SHAs, current HEAD stayedc47bcc5a3d88b2452a5bf7772fc007e3fe46d3b7, both PRs unchanged, staged/working edits preserved. Recovery audit is in the task outputs/branch-cleanup-2026-10-31 folder. No app commit/deployment/Codespace change or runtime tests needed. Future routine rollback should use exact local refs/verified bundles rather than accumulating remote backup branches per edit; retain a recent useful remote fallback and real feature/milestone branches. Do not overwrite historical rollback refs.

## 2026-11-03 — Compact imports and dated HQ Market

User confirms the previous import works and requests collapsible listing information, consistent right-aligned confirmation and real market intelligence. Uploaded f8a30930576ccf03f89b80ba5c3621edf7c0ba4f on retrohq-test-8.3, exact tested tree d5af2a7343cb34442baaef1efcebe4823220d984 verified by fetch. Existing Codespace/private port, CeX, seller OAuth and draft PR47/base retained. Earlier unpublished guide/pointer edits excluded; local staged changes preserved. Local rollback retrohq-local-before-market-insights-20261103 at c47bcc5; no redundant remote rollback branch.

Listing descriptions/photos/specifics are closed by default. One rightmost Confirm item links selected physical units or adds explicitly described new units; remainder/duplicates/Later controls retain existing semantics. HQ Market stores real dated PriceCharting USD and eBay GBP fixed-price keyword-sample readings, with ten starter searches, up to30 tracked items, exact catalogue choice, annual-volume Top10, measured rising/falling, research-only positive-momentum/volume screen and history charts/tables. Snapshots are daily-deduplicated, backed up and source/identity/completeness separated. No historical API data, sold-price evidence, FX conversion or predicted returns invented. No baseline means Building history; old readings/provider errors retained without qualified mover ranking. This is an internal business trial, not licensed market-data redistribution.

Validation:115 Node tests pass;86 Python run,85 pass/one POSIX-only Windows skip. Controlled Edge acceptance passes collapsed details, aligned confirmation, immediate inventory, fixture-history rankings, reload, failed-refresh retention, phone width and demo isolation. Real market credentials were not used locally; live Codespace provider/subscription acceptance remains next. See docs/MARKET_INSIGHTS_TRIAL.md. CI runs41650259133/41650244900 pending at initial upload; append completion after checks. User should pull/restart the existing server and refresh.

## 2026-11-03 — MW3 UK valuation and capture repair

User reproduces missing UK valuation with Call of Duty MW3 Xbox and either catalogue choice; requests working photo/barcode search. Confirmed selected PriceCharting title/platform was not reliably replacing the abbreviated/unknown search intent used by CeX. Fixed effective catalogue intent, retained separate old/new releases, explicitly handled Xbox Smart Delivery and additional software platforms, removed hardware colour inference from game titles and retained resolved barcode identity on grade refresh. Added exact CeX EAN fallback when PriceCharting has no UPC, including a verified shared Smart Delivery identity. Shorthand MW3 with an explicit console no longer rejects the full catalogue title. Live CeX reads verified older Xbox360 record5030917096846 and newer record5030917299780; no user inventory or private credentials accessed.

Added Scan barcode to Acquire/Value and Quick Entry: live rear-camera attempt, barcode photo and typed-digit fallback, local pinned ZXing0.2.1 with checksum/licences, strict GTIN validation, stale-input clearing and automatic market lookup. Photo preparation now compresses adaptively with a browser image-decoding fallback. Camera stops on close/switch; photo still uses existing OpenAI API/no PIN. No Seller OAuth/key/Codespace changes.

Uploaded dbee9599ce36fdfcf560d2a465b46db2cdb19370 on retrohq-test-8.3; exact tested tree cdc4b9dc54056d7cbdf74f5a0195523f41744fdc verified by fetch.117 Node tests pass;93 Python run,92 pass/one Windows POSIX skip; seven focused search tests pass after final changes. Edge controlled-provider acceptance passes both MW3 choices/UK values, actual EAN fixture decoding with shipped ZXing, invalid-code rejection, denied-camera fallback, automatic compressed photo handoff and phone width. Live OpenAI recognition/physical camera focus and permissions require the user's device trial; not claimed as verified. Local rollback retrohq-local-before-search-repair-20261103 at f8a3093 retained, no extra remote backup branch. Previous staged guide and local pointer/continuity edits preserved and excluded. See docs/SEARCH_REPAIR_TRIAL.md. Pull/restart same private-port8006 Codespace, then refresh. CI41667257159/41667245123 checked separately.

## 2026-11-03 — Market application authentication and current HQ data

User confirms production seller import fetches recent listings, while acquisition eBay evidence shows application-token401 and HQ displays empty cards. Resolved separate market credentials path: explicit complete EBAY_MARKET pair remains first; otherwise reuse complete EBAY_LIVE production application keys, before legacy environment-dependent keys. Incomplete overrides/production pairs cannot silently fall back. Rotated secrets invalidate the private application-token cache;401 names the selected setting pair/environment without revealing values or upstream body. No seller OAuth/token-store/RuName/scope/consent changes. Real seller acceptance is user-confirmed; live Browse entitlement/authentication remains to be retried after update.

HQ now has current prices/annual volume/date/sample count table, provider coverage and prominent market errors, with phone-readable stacked rows. Unique exact full-title/platform PriceCharting records can resolve automatically (PAL preferred for unspecified-region research); ambiguous editions/platforms/regions retain explicit choice and existing chosen IDs remain intact. Safe automatic ID adoption records provenance. Old status metadata triggers one upgrade recheck. Rising/falling/investment momentum still requires actual older readings, not synthesized history.

Uploaded9f323a0258896f6b526d21bfc00fc2be19dbdf98 on retrohq-test-8.3, exact tested tree6fe709ed039c0315670dc6832381ad0bd6fff2f4 verified by fetch.119 Node tests pass;101 Python run,100 pass/one Windows POSIX skip. Credential tests reproduced four old failures before repair; all five now pass. Controlled Edge checks pass first current reference/volume, exact-match adoption, deliberate ambiguous selection,401/coverage notice, missing source distinct from baseline, recovered GBP readings, reload/daily dedup, phone layout and unchanged inventory. No live credentials read by agent. See docs/MARKET_ACCESS_TRIAL.md. Local rollback retrohq-local-before-market-access-20261103 atdbee959 retained; existing draft PR47/base/Codespace/private port retained; prior staged guides/local pointers preserved and excluded. GitHub CI completion follows.

## 2026-11-03 — Independent wider market and toy identity

User wants HQ Market to report wider best sellers/valuable items independently of tracked items, then reports WowWee Homersapien/Homer Simpson toy cannot be found through Inventory Identify. Confirmed old dialog consumed only PriceCharting catalogue results. Added eBay UK search/detail reference path for toys and other categories, with suggested model/MPN, manufacturer and valid GTIN from Browse aspects. Games retain selectable catalogue search. Physical confirmation remains mandatory; edits invalidate selected provenance. Same stock ID, purchase/preparation costs, valuation, sale/order, owned SKU/listing and quantity remain; source listing is separate identity provenance. No new stock or toy valuation is inferred from asking prices.

HQ Market now defaults to category-wide overview, with My tracked items separate and existing history preserved; new watchlists are empty until explicit tracking. Official eBay UK BEST_SELLING products and high category asking prices use separate app-token caches (base versus buy.marketing). Buy Marketing entitlement/category coverage can be unavailable; errors/old source times remain explicit, no fabricated rankings. No seller OAuth scopes/consent/callback/RuName/token file change. Optional local PriceCharting licensed price-guide CSV ranks all supplied eligible game/console/accessory records by decimal-USD reference values and annual units, with coverage counts, group/grade filters and medians. Raw CSV stays local; compact guide rankings/category snapshots are backed up. Normal 20-result searches/owned stock are never presented as the whole market. No simulated historical/global movement or investment returns.

Uploaded5bd5a283d0989d40d8f144407b6a4349d2426e55 on retrohq-test-8.3; exact tested tree16a713c61bf8ddddbcbb5899783ce35bed1515b2 verified by fetch.123 Node tests pass;107 Python run,106 pass/one Windows POSIX skip. Six focused overview tests pass; controlled Edge checks pass empty-watchlist overview, real parser guide-wide ranking/opt-in tracking, no inventory mutation, failed-source retention, reload, toy model/brand with same costs/values/owned link, unchecked guard, retained game catalogue, watchlist regression and phone width. Provider data in browser tests is controlled; no actual credentials/private guide accessed. Operator must verify Buy Marketing approval, CSV entitlement and physical toy match. Local rollback retrohq-local-before-overview-and-toys-20261103 at9f323a0 retained; earlier staged operational guides/local pointer/continuity changes excluded and preserved. See docs/WIDER_MARKET_AND_TOYS_TRIAL.md. Pull/restart same Codespace/private port8006, then refresh. GitHub CI result follows.


## 2026-11-03 — Safe eBay links and transparent identification searches

Validate exact eBay HTTPS hosts and item identities, then canonicalise listing links and retain variations. Tracking syntax and .com links must not hide legitimate results. Distinguish provider zero results from excluded malformed records. Permit one labelled broader toy query after a genuine zero, never after authentication errors or filtered results. Suggestions require selection and physical confirmation; preserve owned stock, costs, valuation and seller links. Shipped in 44e48f8 on retrohq-test-8.3; private live acceptance pending.


## 2026-11-05 — Market evidence and manager corrections

Category listing summaries use a bounded default-order UK sample with the median and middle half, separate from eBay's best-sellers feed. Inventory presents an independent HQ value and the owned eBay asking price as separate figures. Category changes require identity review. Active comparison results remain references. Applying a CeX benchmark requires explicit confirmation in the item workflow.

Manager controls use a short-lived server session and a shared workspace password. Trade-account detail and balance corrections require a reason and append a signed credit delta to the existing browser ledger. Trade-in stock and any credit are saved in the same workspace write.


## 2026-11-05 — Inventory identification layout

Use the acquisition search pattern for existing items. Offer one search field, photo/barcode capture, compact selectable matches, grouped identity details and persistent save actions. Use the games catalogue by default for known game categories and recognised console titles, and let the operator change source. Require explicit physical confirmation before writing identity changes.


## 2026-11-05 — Rank the catalogue and show the evidence

HQ Market shows distinct products with traceable source links. Use category-specific PriceCharting rankings for price and volume, like-for-like dated guide comparisons for measured movement, and eBay listings for current asks. Keep asking-price distribution secondary. Show source dates and distinguish confirmed market news from what to monitor for resale impact.


## 2026-11-05 — Recoverable stock removal and price review

Manager deletion is a recoverable stock removal with a dated reason. Preserve the physical record and history and pause additions for its linked listing variation until restored. Dashboard alerts compare recorded asking prices with independent, usable HQ values for listed stock and direct the operator to review the item.


## 2026-11-05 — Resale calculations follow the route

Separate purchase source, sale destination, source evidence and all costs. CeX cash is the CeX exit, CeX retail is the CeX purchase, and eBay or in-store exits need an evidenced sale estimate. Keep ranking thresholds separate from calculated results. Multicart and reproduction wording is excluded from rankings pending separate identity research.


## 2026-11-05 — Customer activity and payment are separate

Capture full optional contact/address details on an account with a required name. Associate sales and trade-ins with a customer independently of any credit movement. Show purchases, returns and trade-ins alongside a separate store-credit balance and ledger. Keep the current browser workspace and backup storage model.


## 2026-11-05 — One valuation workflow and import confirmation

Use one acquisition/value workflow for new and existing stock. Existing stock saves preserve historical costs and links. eBay specifics may prefill research, and the operator explicitly confirms physical identity. Allow one save for confirmed identity and value or identity alone when price evidence is missing. Keep CeX exact edition and platform checks.

## 2026-11-05 — CeX release checks and in-store till

Exercise a representative set of catalogue shapes in automated checks. Cover platform aliases, misleading nearby titles/platforms, barcode variants, completeness and provider failure. Add each confirmed catalogue mismatch as a reproducible case. A small pre-release live sample should check whether CeX is responding and whether known titles still resolve. Confirm the physical variant before using an ambiguous result. Keep the existing research links and manual UK value option when evidence is missing.

EPOS records one basket per in-store transaction. Use an explicit in-store listing price if available and fall back to the independent HQ value. Let staff confirm cash or card after payment and persist the exact amount due in GBP pence alongside the transaction. Any future card-terminal integration must reconcile the provider payment result against that basket and amount before stock is completed.

## 2026-11-10 — Keep item identity, stock links and price evidence separate

Identify existing item updates the current stock record using checked product information. Linking an imported listing to a physical stock unit is a separate action. eBay active asks should remain visible when catalogue identification or a CeX valuation is pending. Preserve the requirement for a confirmed CeX variant before assigning a benchmark to a dated search with unverified edition.

## 2026-11-10 — Price checks for existing stock

Use Check price from the dashboard, inventory rows and item workspace. Prioritise missing or stale independent prices, including eBay imports that only have an asking price. A price check saves the valuation on the same stock record. Confirm a provider variant when prices differ by edition or contents. Product-detail correction remains available under item editing and is separate from routine price checks. Stock linking stays in the eBay import review.

## 2026-11-10 — Listing condition text in catalogue queries

When boxed or unboxed trails an explicit platform or its format marker, treat it as listing metadata for title matching. Keep the original search text and the separate condition and variant controls. Preserve meaningful title words, platform and edition checks.

## 2026-11-10 — Explicit eBay asking price choice

In Check price, let staff copy a specific live GBP eBay asking price into the proposed value and save it explicitly. Store the chosen source separately from the owned listing and label the result as an asking price. Exclude it from below-market warnings that imply an independent benchmark. Keep the CeX variant choice for provider retail values.

## 2026-11-10 — HQ meters and store margins

Keep the HQ score on its existing 0–100 scale using margin and estimated selling speed. The dashboard is the mean of scorable available stock, and shows coverage. Items with incomplete inputs show no numeric score. Expected stock margin uses current saved values, known purchase and preparation costs and the estimated eBay fee, before postage and packaging. Sales margin uses confirmed profit divided by confirmed revenue across channels for the selected period. Exclude incomplete, estimated and return-review outcomes from confirmed totals and show coverage.

## 2026-11-10 — Scan to a price result

Use a shared result-first screen for photo, barcode, text and imported stock. Put identity, condition-dependent choices and live provider prices above acquisition costs. Let staff correct the search in place and retain the photo. Keep active eBay asks separate from CeX retail and trade prices. Provide an eBay Product Research shortcut for sold evidence. Queue single-item sourcing photos in the current tab, with a bounded queue and explicit stock save. Whole-shelf recognition and automatic sold-data integration are separate future work.

## 2026-11-10 — Acquisition defaults by product category

Product defaults are optional GBP buy price, storage area and shelf for new items. Apply them in Acquire / Value and Quick Capture. A manual field edit takes precedence over category changes. Accept explicit zero and treat blank as unset. Keep negotiated bundle and trade-in amounts, imported stock and existing records separate.

## 2026-11-10 — Price checks preserve partial evidence

Return independent provider outcomes when one lookup fails. Recover an interrupted response on the same card and keep the values and save actions in the existing stock workflow. Allow an exact single CeX title/platform record to supply the stock benchmark while PriceCharting is unavailable or has multiple editions, with explicit selection still required for ambiguous CeX records.

## 2026-11-10 — Fix and test recurring integration problems as a class

For catalogue matching changes, diagnose query parsing, candidate retrieval, match rejection, variant choice and price retrieval separately. Use one platform alias map across query and catalogue parsing. Treat recognisable bundle contents as variants and keep provider records distinct. Uncertain same-platform titles may start a fresh search but cannot apply a price by themselves. Before publishing matching changes, exercise representative positives and negatives spanning clean and imported titles, platforms, variants, barcodes and unsupported products. Use a bounded live sample alongside repeatable fixtures, and record provider failures separately from matching failures.

## 2026-12-08 — Daily-use experience and self-review

The user reports entry, valuation and research remain cumbersome, and requests more critical product judgement and verification before presenting work. Assess changes against complete shop tasks and challenge ideas that add steps or competing actions. Check the rendered desktop and phone experience, count user decisions and interruptions, and exercise ambiguous matches and provider errors. Distinguish code checks, controlled browser tests and real shop acceptance in reports. Current source review found multiple acquisition routes, repeated provider explanations and recovery buttons, and price decisions spread across expandable sections. Use these findings to guide a focused workflow redesign.

## 2026-12-08 — Shared daily buying workflow

User approved implementation after a rendered shop-task audit and reiterated critical self-review. Use one visible search/capture and financial decision screen for new buying, stock price review and trade-in/sourcing/reseller basket items. Keep meaningful edition/contents confirmation. Basket stock and credit commit only at completion; retain drafts across reload and in backups. Reuse explicit channel cost presets, never silently turn unknown costs into zero. Inventory/current dashboard estimates include saved selling costs; historical acquisition estimates and actual sale economics remain distinct. Preparation budgets and actual accumulated preparation use the greater amount for expected profit, avoiding double count. Preserve original lookup text separately from CeX catalogue display labels. See DAILY_WORKFLOW_TRIAL.md for definitions and acceptance evidence. Physical phone and real-provider account acceptance remain required.
