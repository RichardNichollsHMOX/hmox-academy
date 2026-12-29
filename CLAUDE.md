# HMO X Academy: notes for Claude

A general introduction to HMO X and to HMOs, for anyone joining the business whatever their role (Richard, 26 Nov 2026: not specific to a person or role), used as the induction and annual refresher. Published (owner: Richard) at https://claude.ai/artifact/6X3kDFQfTQH6K6BLyMX5RS. Always republish to that same URL (pass it as `url`; read it first), never create a new artifact.

## How it is built
- `content.js` holds every lesson and question; `glossary.js` holds the plain-English Glossary tab (rewritten from the HMO X Glossary v1.1, May 2026, and brought up to date). Module `id`s are keys for people's saved results: never rename or remove one.
- `app.html` is the page. `bash build.sh` inlines the content into `dist/hmox-academy.html`, which is the file published.
- Results live in the artifact's database: `progress/<person>` (only that person writes; Editors read all) and `signoffs/<person>` (Editors write). Keep the same `capabilities` on republish (omit the field to keep them).
- Staff need Contributor access to save results; managers who sign off need Editor.

## Sources
- `research/drive-findings.md` (Drive "Template reports", to 26 Nov 2026), `research/sessions-findings.md` (other HMO X sessions) and `research/hub-findings.md` (the Hub, read through the Mighty GraphQL API, read-only, 26 Nov 2026) `research/website-findings.md` (hmox.co.uk as updated 25 Nov 2026), `research/hub-lessons-notes.md` (the full text of the Hub lessons, read 26 Nov 2026) and `research/market-commentary-notes.md` (Richard's Facebook market commentary 2018 to 2026). All are cleaned of pay, budgets and discount codes; keep it that way.
- The HMO X report skills (Tier, buyer demand, GDV, buyer brief, structural anchors) hold the methodology wording.

## House rules for the content
- Brand: teal #4DE3BD, off-black #282829, accent green #0C886B, white; pastels for backgrounds only. Plus Jakarta Sans headings, Open Sans body. Real logo artwork only (text wordmark until we have the file).
- Voice: "We do not pitch. We brief." British English, plain, no emojis, no estate-agent language. Tier terms word for word (Edition 2).
- Never name Sprift, never promise an EPC, never call the HMO Health Pass (formerly the Tier Test) free, no client names or addresses anywhere.
- Lessons marked with `confirm:` show a manager-only note listing what still needs Richard's input.

## How conflicting sources are settled
Newest wins, in this order: Richard's own instructions; hmox.co.uk (25 Nov 2026); the Tier Methodology Edition 2; the Hub lessons (May to Nov 2026); older Drive files. The Hub lessons disagree with each other in places (tier slippage speed, ICR figures, worked examples), so never copy a Hub figure without checking it against the newer sources.

## Open items (as of 26 Nov 2026)
1. Underwriting blend and the Section 8 arrears threshold (Hub Ep. 17): Richard to check. Also whether the £1,250 + VAT auction buyer admin fee is current.
2. Hub content fixes for Holly are listed in the doc https://claude.ai/artifact/H6e8Xx8id53LE7oyEWA6ut.
3. Redress scheme, complaints process, service response times: Holly is redoing the policy pages; Richard will add them. Do not invent them.
4. Team (Richard, 3 Dec): Lucy Donovan has left; landlords thinking of selling go to Richard Nicholls and Fran; marketing and the Hub are both Holly. Richard Nicholls is also "strategy, market analysis, product and development"; (29 Dec: superseded by item 7, the team module now groups people by area with no Leadership or senior-team labels.)
5. Prices (2 Dec 2026, Richard: "update the whole course to Health Pass and new prices"): Value My HMO £19.99 + VAT, credited only against the Committed Sale onboarding fee; HMO Health Pass, GDV and instant LIR £99 + VAT until 31 Jan 2027, then £299 / £299 / £199, not credited; hand-prepared LIR £299; consultation call £150 credited against the chosen route. On 1 Feb 2027 drop the "until 31 January 2027" wording.
7. 29 Dec 2026 (Richard): Value My HMO £19.99 is credited against that property's onboarding fee, Committed Sale or Auction (confirmed 10 Dec, replaces item 5's "Committed Sale only"). Onboarding fee: say "set from Richard's appraisal"; it can come down to £300 + VAT if the owner does their own inspection (usually £400 + VAT with ours). Richard Parsons has left. Reservation fee £3,500 no VAT; exchange due 56 days from the agreement. New modules `portal` (team portal) and `investors`; compliance/RRA brought in line with the HMO Standards Bible (SharePoint 9. HMO Standards Bible, checked 12 Dec 2026). Team module rewritten 29 Dec from the 2027 job specs (https://claude.ai/artifact/4ephXrNsq9AhxZX3TSFirW): roles by area, no reporting lines or managers (Richard: "leave out the manager/reporting to bits"), no targets.
6. Done and confirmed by Richard (26 Nov): Committed Sale minimum £4,000; Auction minimum £5,000; Value My HMO £19.99 + VAT launch price; Hub free to 31 Dec 2027 while the tools launch; hand-prepared GDV stays but push the instant GDV; Hitesh not on the team page; £400 onboarding for both Committed Sale and Auctions (made the same, with a discount for multiple listings); launch premium 12 to 24 months; lender LTV/ICR figures never printed, always "confirm live with a broker"; out-of-date Hub pages are Holly's to fix.
