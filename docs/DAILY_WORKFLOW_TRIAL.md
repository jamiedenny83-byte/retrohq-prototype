# Daily buying and price-check trial — 8 December 2026

Use the existing Codespace, `retrohq-test-8.3`, private port 8006 and the same browser address. Export an inventory backup before testing real stock. Browser/site storage is still local; this release does not add shared phone/laptop storage.

## Buying one item

1. Open Acquire / Value. Search by title and platform, use Photo search or Scan barcode. Search remains visible throughout. Photo identification still uses the configured OpenAI service; API charges apply.
2. If several genuine editions or contents differ, choose the matching version. CeX retail, cash and voucher remain distinct; eBay asks remain asking prices. No uncertain candidate is priced automatically.
3. Enter the purchase amount. The expected sale price uses the checked CeX reference unless you enter a deliberate estimate or select an eBay asking price. Missing values remain unknown.
4. Choose the intended selling channel. Check Estimated costs once and choose Remember these costs for reuse. No postage, packaging or preparation costs explicitly sets those amounts to zero; it does not remove channel fees or recorded preparation costs.
5. Review expected profit and maximum buy, then Save purchase or Save & next. Save & next acknowledges the item saved. Category, location and buying trip remain optional details on this screen.

## Trade-ins and buying-trip baskets

Trade in, Sourcing trip and Other reseller reuse the same item/pricing screen. Add & next builds a basket; Add & review opens the agreement. Items in a basket are not yet available stock.

Review the customer, payment method, per-item agreed costs and expected profits. Store Credit applies the configured bonus to each cash offer. Mixed adds no bonus and requires cash plus credit to equal the agreed total. Credit requires a customer account. Complete commits the items and any credit together. Closing keeps the basket; Resume basket recovers it after reload in this browser. An empty draft can be discarded. An item being edited must be added before closing: incomplete unsaved forms are not recovered.

## Existing stock

Check price opens the same screen and starts the lookup. Save value updates the same item and its current selling estimate, preserving acquisition, owned listing and sale history. Saved search descriptions are retained; older CeX packaging suffixes are excluded from the lookup title. Existing stock with incomplete selling estimates shows Check costs rather than an inflated margin. Historical buying estimates remain available separately.

## Financial definitions

Expected profit deducts purchase, estimated channel fees, postage, packaging and preparation. Inventory and the dashboard reuse those saved assumptions at the current value. Preparation uses the greater of the planned amount and accumulated recorded costs, not their sum. Estimates are rounded to pence. Actual sale profit still uses actual sale costs; a buying budget is not an actual expense.

## Verification performed

- 139 Node tests passed, including saved/current margin consistency, preparation double-count prevention, fixed fees, unknown costs, credit/mixed arithmetic, original query retention and draft backup/recovery.
- 128 Python tests ran: 127 passed, one Windows POSIX-only skip. UTF-8 mode was required for existing source-reading tests on Windows.
- Rendered local browser: live Starwing SNES CeX variants, boxed-with-manual GBP28/12/18 retail/cash/voucher; GBP10 purchase plus GBP3 postage, GBP0.50 packaging and 12.8% fees produced GBP10.92 / 39.0% both before save and in stock, including reload and repeat price check.
- Rendered sample trade-in: unknown-price Toy retained its category and unknown value; two cash offers GBP5 and GBP10 became GBP17.25 credit at 15%, once, with customer balance/ledger checked. Missing account blocked completion; draft survived reload before completion.
- Rendered sample in-store purchase used zero fees, saved a 75% estimate and completed a GBP20 cash checkout; stock left the available list. Save & next acknowledgement checked.
- Desktop and 390px phone layout reviewed and refined after finding clipped modal width and excessive vertical space.

The review server had no production eBay, PriceCharting or OpenAI credentials. Their real account acceptance, physical phone camera/barcode scanning, interrupted unsaved form recovery and shared device storage remain outside this verification. Real shop acceptance is still required.

Rollback: `rollback-before-daily-workflow-20261208` at `b45de690e89507da17c2599f2b0db89ee96ce62d`. No branch rename, main merge, Codespace replacement, seller OAuth or provider matching-rule changes.
