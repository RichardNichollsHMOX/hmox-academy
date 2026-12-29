/*
 * HMO X Academy course content.
 * Edit this file to change lessons and questions; app.html renders it.
 *
 * A general course: an introduction to HMO X and to HMOs, for anyone joining the business,
 * whatever their role. Nothing in it is written for one person or one job.
 *
 * Module shape:
 *   id        stable id (never change once people have taken the quiz; progress is keyed on it)
 *   title, mins, summary
 *   sections  [{h, p:[paragraphs], list:[bullets], terms:[[term, meaning]], cards:[{name, role, text}], table:{head:[], rows:[[]]}}]
 *   confirm   note shown only to managers: content still to confirm with Richard
 *   questions [{q, o:[options], a:index of correct option, why}]  (options are shuffled on screen)
 *
 * Sources: the HMO X Hub lessons (Our Fundamentals, the five lens courses, the Community Calls and the
 * Renters' Rights Act series, read in full 26 Nov 2026), Richard Nicholls' market commentary 2018 to 2026,
 * hmox.co.uk (updated 25 Nov 2026), the Tier Methodology Edition 2 (Oct 2026), the HMO X template reports
 * in Drive and the Team Analyser evidence scan (13 Nov 2026). See research/ for the detail.
 */
window.HMOX_COURSE = {
  passMark: 0.8,
  refreshDays: 365,
  evidenceDate: "13 November 2026",
  modules: [

    /* ------------------------------------------------------------------ 1 */
    {
      id: "intro",
      title: "Welcome to HMO X",
      mins: 15,
      summary: "Who we are, what we stand for, how the business fits together and how this course works.",
      sections: [
        { h: "Who we are", p: [
          "HMO X makes the complex world of HMO investing accessible: a nationwide community and a full-service ecosystem for investors at every stage, from buying to running, improving, refinancing and selling.",
          "The HMO is the asset class we are built for. Not buy-to-let. Not commercial. Not serviced accommodation.",
          "Our line is “Your community of HMO experts.” You will see it on every report cover and footer."
        ]},
        { h: "The company", terms: [
          ["HMO X Ltd", "Company No. 15730822. The main business: valuations, sales, reports, consultancy and the Hub."],
          ["HMO X Auctions Ltd", "Company No. 15626888. The UK's first auction house dedicated solely to HMOs, launched in June 2025. It issues the auction-side documents."],
          ["HMO X Sales", "Our agency team for established HMOs, formerly HMO Sales Expert. 700+ HMO sales completed since 2018."],
          ["Office", "Discovery Court Business Centre, Wallisdown Road, Poole, BH12 5AG. Phone 0330 441 5888."],
          ["Websites", "hmox.co.uk is the main site. The tools run on tools.hmox.co.uk. The Hub is at mighty.hmox.co.uk."]
        ]},
        { h: "Where we came from", p: [
          "HMO X grew out of 18 years of HMO investment experience at Platinum Property Partners, which ran a franchise model for corporate professionals. HMO X turned that model around by removing the barriers to entry.",
          "Our Senior Valuer, Richard Nicholls, has 20+ years of HMO valuation experience and is the author of the Tier Methodology, the framework behind every answer we give."
        ]},
        { h: "Vision and mission", terms: [
          ["Vision", "To be the community every HMO investor turns to first, where one evidenced framework, not guesswork, guides every decision from first purchase to final exit."],
          ["Mission", "To give every HMO investor the same honest diagnosis we would want for ourselves, with the Tier Methodology at the core, whichever lens brought them to us."]
        ]},
        { h: "Our values, in priority order", list: [
          "Experts", "Approachable", "Optimistic", "Professional", "Community-driven"
        ], p: [
          "The test for every piece of work: if it could not stand up to a working valuer, surveyor, operator or solicitor, it should not leave our desk.",
          "Our standards: de-risked, documented, delivered; a plan, not information; and a partnership that continues long after completion. “Data, not opinion.”"
        ]},
        { h: "How the business fits together", terms: [
          ["Sales and auctions", "HMO X Sales (Committed Sale and bespoke sales) and HMO X Auctions."],
          ["Reports and consultancy", "Valuations, Health Checks, Exit Planning, GDV appraisals, buyer packs and Location Intelligence Reports."],
          ["Tools", "Five online tools built on our own evidence: Value My HMO, the HMO Health Pass, the GDV Appraisal, Find My Next HMO and the Location Intelligence Report."],
          ["Community and education", "The HMO X Hub, free to join, with the weekly Community Call."],
          ["Specialist partners", "Planning, compliance, finance, legal and financial planning, through named partners."]
        ]},
        { h: "Five lenses on one framework", p: [
          "We look at every HMO through five lenses, because that is how investors move through this market: Buy, Operate (optimise and hold), Add value, Develop and Sell. Most investors use three or four of them over the life of a portfolio. Each is covered later in this course."
        ]},
        { h: "Five questions every conversation should answer", list: [
          "Which tier is the HMO in today?",
          "Which tier will it hold over the hold period?",
          "What does that mean for income, value and borrowing?",
          "What would it cost to move up a tier, or what is the risk of sliding?",
          "What is the right next step?"
        ]},
        { h: "Getting started", list: [
          "Join the HMO X Hub and read the Chassis (“Your Starting Point”) and the Tier Methodology module in Our Fundamentals.",
          "Download the Tier Methodology Guide from hmox.co.uk.",
          "Join a Tuesday Community Call at 7pm.",
          "Try the five tools on tools.hmox.co.uk so you know what clients see."
        ]},
        { h: "How this course works", p: [
          "There are 17 modules, ending with a case study that follows one real HMO from valuation to sale. Read each one, then take its quiz. You need 80% to pass, and you can retake a quiz as many times as you need. Each attempt shuffles the questions and answers.",
          "When you have passed every module, sign the declaration on your home screen. A manager then reviews your results and signs you off. Sign-off lasts 12 months, after which you take the refresher."
        ]}
      ],
      questions: [
        { q: "What is HMO X's line on every report?", o: ["Your community of HMO experts", "Where expertise drives opportunity", "Your community of property experts", "Sell your HMO with certainty"], a: 0, why: "“Your community of HMO experts.” is current. The other lines are older or not ours." },
        { q: "Which asset class is HMO X built for?", o: ["HMOs only", "HMOs and buy-to-let", "HMOs and serviced accommodation", "Any residential investment"], a: 0, why: "Not buy-to-let, not commercial, not serviced accommodation." },
        { q: "Which company issues the auction-side documents?", o: ["HMO X Auctions Ltd", "HMO X Ltd", "Essential Information Group", "Platinum Property Partners"], a: 0, why: "HMO X Auctions Ltd (No. 15626888) is the auction business. EIG is our auction platform partner." },
        { q: "Which is first in HMO X's values, in priority order?", o: ["Experts", "Community-driven", "Optimistic", "Professional"], a: 0, why: "Experts, Approachable, Optimistic, Professional, Community-driven." },
        { q: "What is the test for every piece of HMO X work?", o: ["Would it stand up to a working valuer, surveyor, operator or solicitor?", "Would the client be pleased with the number?", "Is it longer than a competitor's report?", "Has marketing approved the design?"], a: 0, why: "If it would not withstand that scrutiny, it should not leave our desk." },
        { q: "Which are HMO X's five lenses?", o: ["Buy, Operate, Add value, Develop, Sell", "North, South, East, West, London", "Student, Professional, Social, Supported, Mixed", "Tier 1 to Tier 5"], a: 0, why: "Five lenses on one framework. Most investors use three or four over a portfolio's life." },
        { q: "Which question should every client conversation answer first?", o: ["Which tier is the HMO in today, and which will it hold?", "How quickly can it go on Rightmove?", "What did the neighbour sell for?", "Can the client afford our fee?"], a: 0, why: "The five questions start with the tier today and the tier over the hold period." }
      ]
    },

    /* ------------------------------------------------------------------ 2 */
    {
      id: "what-is-hmo",
      title: "What is an HMO?",
      mins: 15,
      summary: "The legal definition, licensing, room sizes, planning classes and why investors buy HMOs.",
      sections: [
        { h: "The legal definition", p: [
          "Under the Housing Act 2004, a house in multiple occupation is a property let to 3 or more people who form 2 or more households and share facilities such as a kitchen, bathroom or toilet.",
          "A household is a single person, or members of the same family living together, including couples. Three friends sharing are three households. A couple sharing with one friend are two households and three people, so that is an HMO."
        ]},
        { h: "Licensing", list: [
          "Mandatory licensing: an HMO with 5 or more people forming 2 or more households needs a licence, whatever the number of storeys.",
          "Additional licensing: a council can require smaller HMOs (often 3 or 4 occupants) in all or part of its area to be licensed.",
          "Selective licensing: a council can require every privately rented home in an area to be licensed.",
          "Licences usually run for 5 years, carry conditions (occupancy, room sizes, amenities, a named manager) and typically cost £600 to £1,500 or more.",
          "Licences are not transferable. A buyer must apply for a new licence on completion, with a new fit and proper test.",
          "Wales is different: mandatory licensing there still covers HMOs of 3 or more storeys with 5 or more people, every landlord and agent must register with Rent Smart Wales, and turning a house into a small HMO (C3 to C4) always needs planning permission."
        ]},
        { h: "Minimum room sizes (licensed HMOs)", table: { head: ["Sleeping room for", "Minimum floor area"], rows: [
          ["One person over 10", "6.51 sqm"], ["Two people over 10", "10.22 sqm"], ["One child under 10", "4.64 sqm"], ["Anyone", "A room under 4.64 sqm cannot be used for sleeping"]
        ]}, p: ["These are national minimums for England. Many councils set higher local figures, for example where a bedroom has no shared living room or includes a kitchen. The national rules no longer fix a bathroom ratio: figures such as one bathroom and one WC per five people come from each council's own standards, so check the council's file in the HMO Standards Bible. The Tier Methodology expects much more: a Tier 2 HMO averages around 10 sqm or more a room."] },
        { h: "Planning use classes", terms: [
          ["C3", "A dwellinghouse: a family home or a let to one household."],
          ["C4", "A small HMO: 3 to 6 unrelated people sharing. Changing from C3 to C4 is permitted development, unless an Article 4 direction removes that right."],
          ["Sui generis", "A large HMO: 7 or more people. Going to 7 or more almost always needs planning permission (the council judges whether the change is material). “The seventh occupant is the universal stop.”"],
          ["Article 4 direction", "A council order removing the C3 to C4 permitted development right, so a new small HMO needs planning permission. Existing lawful HMOs keep their use (grandfather rights)."],
          ["LDC", "A Lawful Development Certificate (section 191) confirms an existing use is lawful: either the HMO use began before the Article 4 direction, or it has run for 10 years continuously with no enforcement. It takes 8 to 12 weeks, sometimes longer."],
          ["Section 257 HMO", "A building converted into self-contained flats that does not meet the 1991 Building Regulations, where fewer than two-thirds are owner-occupied."]
        ]},
        { h: "A licence is not planning", p: [
          "A licence says a property is safe to occupy as an HMO. It does not prove the use is lawful in planning terms. Buyers' solicitors and lenders ask both questions, and lenders increasingly want the LDC itself. Care use is C2, not C4."
        ]},
        { h: "The HMOs in our market", list: [
          "Tenant markets: professional, working, student, social or supported, and mixed. Professional, student and supported HMOs are “three different businesses”.",
          "Property types: terraced, semi-detached, detached and commercial conversions.",
          "Layout: shared bathrooms, part en-suite or all en-suite. Room size, bathrooms, condition, location and management set the tier."
        ]},
        { h: "Why investors buy HMOs", p: [
          "Rent is charged per room, so an HMO earns a much higher return than the same house let to one household: as a rule of thumb, around 7% to 9% net against 2% to 3% for a typical buy-to-let. The trade-off is more regulation, more management and more ways for income to slip. That is why the tier and the evidence matter.",
          "HMO X's first buying test: an HMO must out-invest a local buy-to-let on a net basis, or it is not worth the extra work."
        ]}
      ],
      questions: [
        { q: "What is the minimum for a property to be an HMO?", o: ["3 or more people forming 2 or more households, sharing facilities", "2 unrelated people sharing a kitchen", "5 or more people of any household", "Any house with more than 4 bedrooms"], a: 0, why: "Housing Act 2004: 3+ people, 2+ households, sharing facilities." },
        { q: "When does mandatory HMO licensing apply?", o: ["5 or more people forming 2 or more households", "3 or more people in any house", "7 or more people over three storeys", "Only where there is an Article 4 direction"], a: 0, why: "Mandatory licensing covers 5+ people in 2+ households, whatever the storeys." },
        { q: "A buyer completes on a licensed HMO. What happens to the licence?", o: ["It does not transfer; the buyer must apply for a new one", "It transfers automatically", "It lasts until the old expiry date", "The seller keeps it for their next HMO"], a: 0, why: "Licences are not transferable, so a new application is a critical first task." },
        { q: "What is the minimum floor area for a bedroom for one adult in a licensed HMO?", o: ["6.51 sqm", "10.22 sqm", "4.64 sqm", "8.00 sqm"], a: 0, why: "6.51 sqm for one person over 10; 10.22 sqm for two." },
        { q: "An HMO lets to 8 unrelated tenants. What planning use class is it?", o: ["Sui generis", "C4", "C3", "Section 257"], a: 0, why: "7 or more occupants is a large HMO, sui generis, and always needs planning permission." },
        { q: "Which shows an HMO use is lawful for an LDC?", o: ["The use began before the Article 4 direction, or 10 years' continuous use with no enforcement", "A current HMO licence", "A gas safety certificate", "Two years of rent statements"], a: 0, why: "There are two routes. A licence is not planning." },
        { q: "What does an Article 4 direction do?", o: ["Removes the C3 to C4 permitted development right", "Bans all HMOs in the area", "Makes licensing voluntary", "Doubles council tax on HMOs"], a: 0, why: "New small HMOs then need planning; existing lawful HMOs keep their use." }
      ]
    },

    /* ------------------------------------------------------------------ 3 */
    {
      id: "compliance",
      title: "Compliance and safety",
      mins: 25,
      summary: "The documents every HMO needs, fire safety, HHSRS, insurance and energy rules, and why compliance is part of the price.",
      sections: [
        { h: "Why compliance drives value", p: [
          "Buyers, lenders and solicitors all ask for the paperwork. What a buyer cannot verify, they discount, and every loose end is discounted twice: once for the cost of fixing it and once for the doubt it creates.",
          "As a rule of thumb, an HMO with gaps attracts offers around 80p in the pound; a fully prepared one achieves 92p to 95p. “Read before the offer, it is leverage. Found after completion, it is cost.”",
          "HMO compliance is its own discipline: Alice Ibbotson of Property Shield counts eleven regulated regimes, not five, and most failures are “operational drift”, not bad intent."
        ]},
        { h: "The compliance pack", p: ["The documents we need before a property can be marketed:"], list: [
          "HMO licence and its conditions", "Lawful use: planning permission or an LDC", "Gas safety record (CP12)", "EICR", "Fire risk assessment, with alarm and emergency lighting records", "EPC", "Land Registry title", "Room-by-room rent roll with actual rent statements", "Tenancy agreements, deposit certificates and the tenancy schedule", "Operating costs", "Photos, video and a measured floor plan"
        ]},
        { h: "Completes the pack", p: ["Now asked for on almost every sale: PAT records, the Building Regulations final certificate, a legionella risk assessment, asbestos information and buildings insurance that names the HMO use."] },
        { h: "How we record each document", table: { head: ["Status", "Meaning"], rows: [
          ["Valid", "In place and in date"], ["Partial", "Some of it is there"], ["Not confirmed", "We have been told it exists but have not seen it"], ["Assumed compliant, evidence required", "Likely fine, but we need the proof"], ["Not supplied", "The seller has not sent it"], ["Not in place", "It does not exist"]
        ]}},
        { h: "Certificate rules", table: { head: ["Document", "Rule"], rows: [
          ["Gas safety (CP12)", "Every 12 months; copy to tenants within 28 days. Not serving the copy is the commonest failure"],
          ["EICR", "Every 5 years; C1, C2 and FI findings put right within 28 days"],
          ["Deposits", "Protected within 30 days (DPS, TDS or MyDeposits) with Prescribed Information; capped at 5 weeks' rent. A deposit failure now blocks possession"],
          ["Right to Rent", "Checked for every adult before the tenancy starts"],
          ["Smoke and CO alarms", "A smoke alarm on every storey with living accommodation, and a carbon monoxide alarm in any room with a fixed combustion appliance (except a gas cooker); working on the day a tenancy starts. In a licensed HMO these are licence conditions"],
          ["Legionella", "A risk assessment is required (it need not be in-depth and the landlord can do it); no routine testing or test certificate is required"],
          ["Building regulations", "A conversion to an HMO normally needs building regulations approval: ask for the completion (or regularisation) certificate"],
          ["EPC", "Minimum E to let today. The government has confirmed a minimum of C, on new EPC measures, for all tenancies by 1 October 2030, with a £10,000 spending cap; the law is still to be made. Rooms let one by one in a shared house don't usually need their own EPC, so the minimum often doesn't bite on an HMO yet, but a bill before Parliament could bring HMOs in. We never promise a client an EPC"]
        ]}},
        { h: "Fire safety", p: [
          "“There is no compliance position above the fire safety position.” A fire strategy covers design and construction; a fire risk assessment (FRA) covers an occupied building, its precautions and its people."
        ], list: [
          "FRA by a competent assessor: a full assessment roughly every 4 years, with a written review every year and after any change or incident.",
          "Alarms (BS 5839-6): most HMOs need mains, interlinked detection (Grade D1, Category LD1) with detection in bedrooms. A Grade A panel is tested weekly and serviced every six months; Grade D is tested monthly.",
          "Emergency lighting (BS 5266-1) where escape is compromised: tested monthly, serviced yearly.",
          "Fire doors: FD30 with intumescent strips, smoke seals and self-closers; gaps over about 4mm fail. Have them surveyed by an accredited specialist.",
          "Keep a logbook that records the fix, not just the fault, and do a logged monthly walk-round.",
          "No e-bike or e-scooter charging in bedrooms or escape routes. Letting by the room rather than on a joint tenancy can raise the fire standard."
        ]},
        { h: "HHSRS", p: [
          "The Housing Health and Safety Rating System is how councils judge hazards in any rented home. A 2026 amendment came into force on 23 June 2026: it cut the hazard list from 29 to 21 and added baseline indicators. “It got sharper.”"
        ], list: [
          "Category 1 (a score of 1,000 or more, now the High band): the council must act, and can fine the landlord up to £7,000 (from 22 June 2026). Category 2 (the Medium and Low bands): it may act.",
          "Hazards are judged against the most vulnerable people who could live there within 12 months, not the current tenants.",
          "No heating or hot water is Category 1 in any month. A self-contained studio under about 18 sqm can fail on size alone.",
          "The HMO Management Regulations 2006 apply to every HMO, licensed or not, and are strict liability: “I was getting it fixed” is no defence. Councils can issue civil penalties of up to £40,000 for each offence (for conduct from 1 May 2026, up from £30,000), and every council now has a duty to enforce.",
          "Liability transfers to a buyer on completion."
        ]},
        { h: "Insurance: insured is not covered", list: [
          "Insure the rebuild cost, never the market value; re-check it at least every 3 years. A converted HMO can cost far more to rebuild than it is worth.",
          "Under-insure and every claim is cut in proportion (averaging): insured for half, a £20,000 claim pays £10,000.",
          "Declare it as an HMO, with every material fact. If a provider or rent-to-rent operator places the occupants, declare it as a sublet. Tenant type is the biggest cause of voided HMO claims."
        ]},
        { h: "Energy", p: [
          "Bring the energy assessor in before a refurbishment, not after. Expect the EPC method to change (the Home Energy Model). The 2030 minimum of C is confirmed policy, but the regulations are not yet made and how they will treat HMOs let by the room is not settled, so we never promise an outcome.",
          "The Decent Homes Standard is due to apply to private rented homes from 2035: free of Category 1 hazards, in reasonable repair, with core facilities, thermal comfort, and free of damp and mould."
        ]},
        { h: "The HMO Standards Bible", p: [
          "Our internal archive of HMO rules for England and Wales sits in SharePoint (ClientPortal.HMOX, \u201c9. HMO Standards Bible\u201d), checked December 2026. It holds the national rules with the official documents, a register of Article 4 directions, one file for every council (its local amenity and room-size standards, licensing schemes, Article 4 and planning policy) and checklists for valuations, the Health Pass, GDV appraisals and Location Intelligence Reports.",
          "Start with \u201cStart here\u201d, then the council's file in its region folder. It is a research aid, not legal advice: before you rely on a figure for a client, check the council's own page or the legislation link given in the file, and treat low-confidence files as leads to check."
        ]},
        { h: "Wales is different", list: [
          "Mandatory licensing covers HMOs of 3 or more storeys with 5 or more people; councils add their own additional licensing.",
          "Every landlord and letting agent must register with Rent Smart Wales, and tenancies run under the Renting Homes (Wales) Act 2016 (occupation contracts), not the Renters' Rights Act.",
          "There are no national minimum room sizes: each council sets its own.",
          "Turning a house into a small HMO (C3 to C4) always needs planning permission, so Wales has no need for Article 4 directions.",
          "Fire risk assessments for HMOs are coming under the Building Safety (Wales) Act 2026."
        ]},
        { h: "Red flags to raise straight away", list: [
          "No licence where one is needed, or more occupants than the licence allows.",
          "An HMO in an Article 4 area with no evidence of when its use began.",
          "Out-of-date gas, electrical or fire records, or no adequate FRA (over half of the HMOs we onboard lack one).",
          "Deposits that cannot be confirmed with the scheme itself."
        ]}
      ],
      questions: [
        { q: "How often is a gas safety record (CP12) needed?", o: ["Every 12 months", "Every 5 years", "Every 3 years", "Only when tenants change"], a: 0, why: "Annually, with a copy to tenants within 28 days." },
        { q: "How long does a landlord have to protect a deposit?", o: ["30 days, with Prescribed Information", "7 days", "60 days", "At the end of the tenancy"], a: 0, why: "Within 30 days. A deposit failure now blocks possession." },
        { q: "How often should a full fire risk assessment be carried out by a competent assessor?", o: ["About every 4 years, with a written review every year", "Once, when the HMO opens", "Every 10 years", "Only after a fire"], a: 0, why: "Plus a review after any material change or incident." },
        { q: "What HHSRS score makes a hazard Category 1?", o: ["Above 1,000", "Above 100", "Above 50", "Any hazard at all"], a: 0, why: "Category 1 means the council must act." },
        { q: "When did the 2026 HHSRS amendment come into force?", o: ["23 June 2026", "1 May 2026", "31 May 2026", "April 2027"], a: 0, why: "It cut the hazards from 29 to 21 and made the system sharper." },
        { q: "An HMO is insured for half its rebuild cost. What does a £20,000 claim pay?", o: ["£10,000", "£20,000", "Nothing", "£15,000"], a: 0, why: "Averaging cuts every claim in proportion to the under-insurance." },
        { q: "What should the buildings sum insured be based on?", o: ["The rebuild cost", "The market value", "The price paid", "The mortgage balance"], a: 0, why: "Rebuild cost can far exceed value; re-check it at least every 3 years." },
        { q: "A seller says their gas certificate is “definitely somewhere”. How is it recorded?", o: ["Not confirmed", "Valid", "Not in place", "Partial"], a: 0, why: "We have been told it exists but have not seen it." },
        { q: "A council's HMO standards ask for bigger bedrooms than the national 6.51 sqm. Which applies to an HMO it licenses?", o: ["The council's own standard: national figures are only the minimum", "The national figure always wins", "Whichever the landlord prefers", "Neither: room sizes are advisory"], a: 0, why: "Councils can and do set higher local standards; check the council's file in the HMO Standards Bible." },
        { q: "What is the most a council can fine for an HMO licensing or management offence committed after 1 May 2026?", o: ["£40,000", "£5,000", "£7,000", "£30,000"], a: 0, why: "Up from £30,000; the £7,000 penalty is for a Category 1 hazard." },
        { q: "A landlord wants to turn a family house in Cardiff into a 4-person HMO. What do they need?", o: ["Planning permission: in Wales, C3 to C4 always needs it", "Nothing, it is permitted development", "Only an HMO licence", "A Lawful Development Certificate first"], a: 0, why: "Wales has no C3 to C4 permitted development right." },
        { q: "You find a figure for a council's licensing scheme in the HMO Standards Bible. What do you do before quoting it to a client?", o: ["Check the council's own page or the source link in the file", "Quote it straight away", "Round it up to be safe", "Ask the client to look it up"], a: 0, why: "Rules change; the Bible is a research aid, not legal advice." },
        { q: "A seller asks you to sort their EPC rating for the listing. What do you do?", o: ["Don't promise one; explain it is needed and how they can get it", "Promise it will be ready by launch", "Tell them HMOs don't need an EPC", "Use the EPC from next door"], a: 0, why: "We never promise a client an EPC." }
      ]
    },

    /* ------------------------------------------------------------------ 4 */
    {
      id: "rra",
      title: "The Renters' Rights Act",
      mins: 15,
      summary: "What changed on 1 May 2026, what it means for HMOs, and why paperwork is now the position.",
      sections: [
        { h: "What changed", list: [
          "The Renters' Rights Act 2025 came into force on 1 May 2026. Section 21 “no fault” evictions ended, and existing assured shorthold tenancies became assured periodic tenancies (APTs): rolling, with no fixed term.",
          "Landlords had to give tenants the government Information Sheet by 31 May 2026 (written key terms for verbal tenancies).",
          "Rent increases use Section 13 and Form 4A: at least two months' notice, no more than once a year, and the tenant can challenge an above-market rent at the First-tier Tribunal. Keep rent comparables on file.",
          "No rent can be asked for before the tenancy is signed, no more than one month's rent in advance, and no bidding above the advertised rent.",
          "Pet requests must be considered; a refusal needs a valid reason.",
          "Rent repayment orders now reach up to two years' rent, and civil penalties up to £40,000.",
          "The landlord database (\u201cRegister your rental property\u201d) is opening region by region from 15 December 2026, at £65 a property a year. Landlords must register from 15 March 2027 in the West Midlands through to 15 November 2027 in the South West.",
          "Still to come: the Decent Homes Standard for private rentals (from 2035), Awaab's Law for private landlords, and a landlord ombudsman with membership expected from 2028."
        ]},
        { h: "Possession", list: [
          "Possession is by Section 8 grounds on Form 3A, with evidence.",
          "The selling ground needs 4 months' notice and cannot be used in the first 12 months of a tenancy.",
          "Ground 4A lets student HMO landlords recover possession for the academic year, but only if its conditions are met, including a specific written statement at the start; it is easy to get wrong.",
          "Rent arrears: the mandatory ground applies at 3 months' arrears, with 4 weeks' notice.",
          "Deposit protection is now a condition of possession."
        ]},
        { h: "What it means for HMOs", p: [
          "“Not the end of HMOs. But it is the end of winging it.” HMO tenants move on naturally, so losing Section 21 matters less to a well-run HMO. Room rents have to be set right from the start, because increases are limited and can be challenged.",
          "The market was already splitting, and the Act is the accelerant: “the documented HMO commands the premium and the undocumented HMO carries the discount.” Process is the asset."
        ]},
        { h: "Three readers, one pack", terms: [
          ["The buyer", "Reads for inherited risk: a discount to comparables is not a discount until the inherited position is costed."],
          ["The surveyor", "Reads whether the rent roll and valuation can be defended."],
          ["The council", "Reads for enforcement exposure: licensing, fire safety, HHSRS and the management regulations."]
        ]},
        { h: "Running an HMO under the Act", list: [
          "“The document is the position.” For every room keep the deposit pack, the Section 13 file and the notice trail.",
          "The landlord can delegate the work to an agent, but not the awareness: “the buck stops with the landlord.”",
          "Reference properly and never lower standards to fill a void.",
          "Rent-to-rent has become riskier: the freeholder inherits the operator's tenancies, deposits, notices and rent repayment exposure."
        ]}
      ],
      questions: [
        { q: "When did the Renters' Rights Act come into force?", o: ["1 May 2026", "1 January 2025", "31 May 2026", "1 April 2027"], a: 0, why: "Section 21 ended and tenancies became assured periodic tenancies." },
        { q: "What replaced assured shorthold tenancies?", o: ["Assured periodic tenancies, with no fixed term", "Twelve-month fixed terms", "Licences to occupy", "Section 21 tenancies"], a: 0, why: "APTs roll monthly with no fixed end date." },
        { q: "How can rent be increased under the Act?", o: ["Section 13 and Form 4A, two months' notice, at most once a year", "By email with one month's notice", "At any time with tenant agreement", "Only at the end of a fixed term"], a: 0, why: "The tenant can challenge an above-market rent at tribunal." },
        { q: "Under the selling ground, what notice is needed?", o: ["4 months, and not in the first 12 months of a tenancy", "2 months at any time", "A Section 21 notice", "6 weeks"], a: 0, why: "Section 21 is gone; selling needs a Section 8 ground." },
        { q: "When must a landlord in the West Midlands register on the new landlord database?", o: ["From 15 March 2027 (it opened there on 15 December 2026)", "Never: it is voluntary", "By 1 May 2026", "Only when they sell"], a: 0, why: "The database opens region by region; registration duties follow from March to November 2027, at £65 a property a year." },
        { q: "How far do rent repayment orders now reach?", o: ["Up to two years' rent", "Six months' rent", "A fixed £5,000", "One month's rent"], a: 0, why: "They doubled from one year to two." },
        { q: "A landlord uses a managing agent. What can they not delegate?", o: ["The awareness and accountability", "Rent collection", "Viewings", "Repairs"], a: 0, why: "“The buck stops with the landlord.”" },
        { q: "What is HMO X's summary of the Act for HMOs?", o: ["Not the end of HMOs, but the end of winging it", "The end of the HMO market", "No change for landlords", "Only student HMOs are affected"], a: 0, why: "Well-run, well-documented HMOs are least affected." }
      ]
    },

    /* ------------------------------------------------------------------ 5 */
    {
      id: "operations",
      title: "Running an HMO well",
      mins: 20,
      summary: "Management, running costs, the home tier percentage, tier slippage and the discipline that holds value.",
      sections: [
        { h: "Operate to the tier it holds", p: [
          "Between the build and the sale sit the years of operating, where most of an HMO's life and risk sit. The Operator rule: “Operate to the tier it holds, not the rooms it fills.”",
          "Occupancy says the rooms are full. The home tier percentage says whether the rent is right. A house fully let at 83% is under-performing, with no empty room to warn you. “Run the house on the second number.”"
        ]},
        { h: "Home tier percentage", p: ["The rent an HMO earns as a percentage of what its home tier sustainably earns in its town:"], table: { head: ["Band", "Rent against home tier"], rows: [
          ["Launch premium", "115% or more: a newness premium that will fade"], ["Settling", "105% to 114%"], ["At tier", "96% to 104%: market, asset and operation aligned"], ["Drift", "85% to 95%: deferred capex or lagging rents, with a clear way back"], ["Sub-tier", "Under 85%: a tier or more below home tier, often where value-add begins"]
        ]}},
        { h: "Tier slippage", list: [
          "Slippage is the default. Left passive, without capex and disciplined management, an HMO drifts down roughly one tier every 24 to 36 months. A new Tier 1 conversion is a Tier 2 asset by year three.",
          "It shows up as slower lets and tenants negotiating, not empty rooms.",
          "How long a tier holds depends on management: very well run 12 to 15 years, typically run 8 to 10, poorly run under 5.",
          "Tier defence: a capex reserve of about £500 to £1,000 per room per year, plus a refit every 5 to 7 years. Skipping it “borrows from the refinance”. Gold-plating past the tier is the opposite leak, because what tenants can afford caps the rent."
        ]},
        { h: "Management sets the ceiling", p: ["However good the building, an HMO cannot hold a higher tier than its management supports."], table: { head: ["Management", "Highest tier it supports"], rows: [
          ["Co-living operator", "T1"], ["Agent, or a landlord with proper systems", "T2"], ["Active private landlord", "T3"], ["Passive or live-in landlord", "T4"]
        ]}},
        { h: "Self-manage or use an agent?", list: [
          "Both are legitimate. Self-manage only with all four conditions: time, temperament, local knowledge and standards. If any one is missing, use an agent from day one.",
          "“Self-management is a vocational discipline, not a cost-saving exercise.”",
          "Good HMO specialist agents typically charge about 10% to 15% plus VAT; question anything much under 10% and read the exit terms. “The right agent at 12% is invariably cheaper than the wrong agent at 9%.”",
          "“The agent runs the asset. The owner runs the agent.” Penalties are served on the licence holder, not the agent."
        ]},
        { h: "Letting rooms well", list: [
          "Market a room before it is empty and reply to enquiries fast; in a crowded market new adverts drop off page one within hours.",
          "Small, regular rent reviews beat a catch-up after three years. Keep rents at market: under-renting hurts the tenant mix and the sale.",
          "Mid-market rooms let best. New conversions often let to professionals for 2 to 3 years, then settle into working tenants.",
          "Spot-check an agent by searching for your own room as a tenant would."
        ]},
        { h: "Running costs", p: ["Bills are usually included in the room rent, which makes rooms easier to let but puts the cost risk on the owner."], table: { head: ["Set-up", "Typical operating costs, as a share of rent"], rows: [
          ["Well run, with an agent", "35% to 45%"], ["Well run, self-managed", "25% to 35%"], ["Tenants pay the bills", "20% to 30%"]
        ]}},
        { h: "What tenants can afford", p: ["A tenant spends about 30% of gross income on housing: £25,000 a year supports about £625 a month, £30,000 about £750, £35,000 about £875 and £40,000 or more about £1,000. Most Midlands and northern HMO tenants earn £25,000 to £35,000, which is Tier 2 and Tier 3 territory."] },
        { h: "Run it like a business", list: [
          "Keep accounts per HMO and a room-by-room rent roll with voids tracked.",
          "Set certificate reminders 90, 60 and 30 days before expiry. Aim to produce the full compliance pack in five minutes.",
          "Re-baseline every HMO once a year: home tier, current percentage, last year's percentage, the change and the action.",
          "“A lone wolf, old school, ‘sod it’ style HMO landlord is not a good place to be any more.” This is the age of systems and structure."
        ]}
      ],
      questions: [
        { q: "An HMO is fully let at 83% of its home tier rent. What is its position?", o: ["Sub-tier: under-performing despite full occupancy", "At tier", "Launch premium", "Performing perfectly"], a: 0, why: "Occupancy hides soft rents. Under 85% is sub-tier." },
        { q: "An HMO earns 90% of its home tier rent. Which band is that?", o: ["Drift", "At tier", "Settling", "Sub-tier"], a: 0, why: "Drift is 85% to 95%." },
        { q: "Left passive, how fast does an HMO typically slip?", o: ["About one tier every 24 to 36 months", "One tier every 10 years", "One tier every 3 months", "It never slips if fully let"], a: 0, why: "Slippage is the default without capex and disciplined management." },
        { q: "What annual capex reserve does HMO X recommend?", o: ["About £500 to £1,000 per room, plus a refit every 5 to 7 years", "£50 per house", "£5,000 per room", "Nothing until the refinance"], a: 0, why: "Skipping it borrows from the refinance." },
        { q: "An HMO is run by an active private landlord. What is the highest tier it can hold?", o: ["T3", "T1", "T2", "T5"], a: 0, why: "Management is a ceiling: an active private landlord supports up to T3." },
        { q: "Which four conditions must all be present to self-manage?", o: ["Time, temperament, local knowledge and standards", "Capital, a van, a degree, a licence", "An SPV, a broker, an agent, an accountant", "A CP12, an EICR, an EPC, an FRA"], a: 0, why: "If any one is missing, use an agent from day one." },
        { q: "A tenant earns £30,000 a year. Roughly what monthly rent can they afford?", o: ["About £750", "About £1,250", "About £450", "About £1,000"], a: 0, why: "About 30% of gross income: £30,000 × 30% ÷ 12 = £750." }
      ]
    },

    /* ------------------------------------------------------------------ 6 */
    {
      id: "jargon",
      title: "The language of HMOs",
      mins: 20,
      summary: "Yields, ROCE, GDV, valuation bases and the Tier Methodology terms, with a worked example.",
      sections: [
        { h: "Money terms", terms: [
          ["Gross yield", "Annual rent when fully let ÷ price × 100. The headline figure buyers compare."],
          ["Net yield", "Annual rent less operating costs (including voids) ÷ price × 100. “Net is king.”"],
          ["ROCE (return on capital employed)", "Annual profit after finance costs ÷ the cash the buyer actually puts in."],
          ["LTV", "Loan to value, measured against the lender's valuation, not the price."],
          ["ICR", "Interest cover ratio: how far the rent must exceed the stressed mortgage interest. Lenders set their own; always say “confirm live with a broker”."],
          ["GDV", "Gross development value: what a scheme is worth once finished."],
          ["BRRR", "Buy, refurbish, refinance, rent: the developer's cycle of recycling cash through a refinance."],
          ["SPV", "A limited company used to hold property. Section 24 restricts mortgage-interest relief for property held personally; a company can deduct it in full. Structure is a question for a specialist accountant."],
          ["SDLT", "Stamp duty land tax. Buyers of additional homes pay a surcharge. Our figures are indicative."]
        ]},
        { h: "Worked example", p: [
          "A 6-bed HMO priced at £300,000 lets for £39,000 a year when full, bills included.",
          "Gross yield: £39,000 ÷ £300,000 = 13.00%.",
          "Operating costs at 30%: £11,700. Net income: £27,300. Net yield: £27,300 ÷ £300,000 = 9.10%.",
          "With a 75% interest-only mortgage (£225,000 at 6%): interest is £13,500 a year, so profit is £13,800. Cash in is the £75,000 deposit plus £20,000 stamp duty = £95,000, before fees. ROCE: £13,800 ÷ £95,000 = 14.53%.",
          "Thirty-second sense check: gross annual rent ÷ rooms ÷ 12 = average room rent (£541 here). Compare it with the area: around £450 where rooms should make £600 suggests Tier 4 or 5."
        ]},
        { h: "Valuation and market terms", terms: [
          ["Bricks-and-mortar value", "What the building would sell for as a family home with vacant possession. Often the floor."],
          ["Investment (commercial) value", "A value based on the income, capitalised at a yield."],
          ["Asking, clearing and sold yields", "Asking is the marketing yield; clearing is what a competitive sale actually achieves; sold is the completion yield. Never average them."],
          ["Comparables (comps)", "Sold, auction and completed prices first; asking prices second. “Exit comps ultimately dictate finance values.”"],
          ["Guide and reserve", "At auction the guide draws bidders in; the reserve is the confidential minimum."],
          ["Gazundering", "A buyer cutting their offer just before exchange. Committed Sale fixes the price at acceptance to stop it."],
          ["Buyer A and Buyer B", "Buyer A creates value: buys a house, converts or improves and refinances. Buyer B wants a finished, well-run, well-papered HMO and will pay a premium for it."],
          ["Grandfather rights", "A lawful HMO use that pre-dates an Article 4 direction. It passes to every later owner and cannot be recreated."]
        ]},
        { h: "Tier Methodology terms (use them word for word)", terms: [
          ["Home tier", "The tier an HMO's rooms, bathrooms, condition, location and management sustainably support, from T1 to T5. Home tier rent is the analytical 100%."],
          ["Home tier %", "The rent it earns as a percentage of what its home tier earns in its town: “the single travelling number”."],
          ["Trajectory", "Where the percentage is heading over 3, 5 and 10 years, by how well the HMO is run."],
          ["Launch premium", "New or newly refurbished rooms let above their home tier rent for the first year or two, then settle."],
          ["Tier slippage", "The drift down the tiers when capex, compliance or management slip."],
          ["Leverage trap", "Borrowing against launch-level rent or value, which a lender's valuer will not see once the premium fades."],
          ["The four T1 criteria", "All four, today: room size (14 to 16 sqm single, 18 to 22 sqm dual), an A1 location, hotel-standard acoustics and privacy, and hotel-grade functionality. Fail one and it is Tier 2."],
          ["Buy It Right", "Match the tier to the buyer: Tier 2 and Tier 3 first; 8-bed HMOs after one HMO; Tier 4 value-add after one HMO, or two if an agent will run it."]
        ]}
      ],
      questions: [
        { q: "An HMO lets for £36,000 a year and is priced at £300,000. What is the gross yield?", o: ["12.00%", "10.00%", "8.33%", "14.40%"], a: 0, why: "£36,000 ÷ £300,000 = 12.00%." },
        { q: "What does ROCE measure?", o: ["Profit as a percentage of the cash put in", "Rent as a percentage of the price", "The loan as a percentage of value", "The rise in value since purchase"], a: 0, why: "Return on capital employed compares profit to the buyer's own cash." },
        { q: "What is the thirty-second sense check on an HMO?", o: ["Gross annual rent ÷ rooms ÷ 12, compared with the area", "Price ÷ rooms", "Net rent ÷ 12", "Price ÷ gross rent"], a: 0, why: "It gives the average room rent, a quick read on the real tier." },
        { q: "Who is “Buyer B”?", o: ["An investor who wants a finished, well-run HMO and will pay a premium", "A builder converting houses", "A first-time owner-occupier", "A rent-to-rent operator"], a: 0, why: "Buyer A creates value; Buyer B buys the finished product." },
        { q: "What is the leverage trap?", o: ["Borrowing against launch rent that a lender won't see once it fades", "A mortgage with an early repayment charge", "Buying in an Article 4 area", "Paying the stamp duty surcharge"], a: 0, why: "Launch rents settle; a refinance based on them leaves the owner exposed." },
        { q: "Can you average asking, clearing and sold yields into one figure?", o: ["No, they are never averaged", "Yes, it gives a fair middle", "Only for T3 HMOs", "Only in the South"], a: 0, why: "They measure different things." },
        { q: "Which are the four T1 criteria?", o: ["Room size, A1 location, hotel-standard acoustics, hotel-grade functionality", "All en-suite, new kitchen, bills included, under 5 years old", "Professional tenants, 8+ beds, sui generis, licensed", "Over 12% gross, fully let, agent-managed, Article 4 area"], a: 0, why: "All four, today, or the home tier is T2." }
      ]
    },

    /* ------------------------------------------------------------------ 7 */
    {
      id: "valuation",
      title: "How HMOs are valued",
      mins: 25,
      summary: "The house and the business, two valuation bases, the Tier Methodology and the evidence rules behind every HMO X figure.",
      sections: [
        { h: "The house and the business", p: [
          "You value an HMO as two things at once: a house and a business. Start with what the building is worth as a home, then let the income, planning position and compliance earn any premium above that, proven by what similar HMOs have actually sold for.",
          "“Justify every single penny above bricks-and-mortar value.” The gross yield is the conclusion of a valuation, not its starting point: “The 13% is the conclusion. It's the result of all of the analysis.”"
        ]},
        { h: "Three figures, one building", terms: [
          ["The house", "Bricks-and-mortar value: what it would fetch as an empty family home."],
          ["The lender's figure", "What a lender's panel surveyor puts on it for borrowing."],
          ["The sale value", "What a buyer will actually pay for the HMO as a going concern."]
        ], p: ["Our job is to justify the difference between them. A refinance has one valuer; a sale reaches many buyers. “Exit comps ultimately dictate finance values.”"] },
        { h: "Two valuation bases", list: [
          "Bricks and mortar: the default for most small C4 HMOs. The room income is set aside.",
          "Investment (income): the default for sui generis and possible on well-specified C4s. A lender's surveyor deducts running costs before applying a yield, so their yield is not the gross yield on the particulars.",
          "Which basis a lender uses is “the first underwriting question, not the last”, and a question for a specialist broker.",
          "A premium above bricks and mortar is earned by secured lawful use, specification, a deep lettings market, evidenced income and clean management. “Asserted, not evidenced, gets down-valued.”"
        ]},
        { h: "Net is king", list: [
          "Buyers and valuers work back from a net return. Two HMOs with the same rent can rightly sell at 13% and 15.6% gross if one costs more to run.",
          "When yields rise, rent growth is what protects value. Flat rents and rising yields mean falling values.",
          "Student comparables mislead: higher house values, lower rents and bills excluded push their yields down. A professional HMO's equivalent yield is several points higher.",
          "A 0.5% move in yield is worth roughly £10,000 of value at typical income levels, which is why yields are built from evidence, not guessed."
        ]},
        { h: "Three bases in every HMO X sales valuation", terms: [
          ["Bricks and mortar", "Vacant possession, a 180-day sale to a home buyer."],
          ["Current value", "As it stands, a 180-day sale to an HMO investor today."],
          ["Optimised value", "At the launch window after agreed work."]
        ], p: ["We may also give a finance figure for context. It is never used as an asking price."] },
        { h: "Evidence rules", list: [
          "Sold, auction and completed prices come first; asking prices are secondary. An old asking price that never sold shows where the market refused to buy.",
          "Never average Committed Sale asking yields, auction clearing yields and sold-register yields.",
          "Use actual rent statements, not a spreadsheet; build the rent room by room from let evidence.",
          "Cross-check with value per room, £ per square foot and the bricks-and-mortar floor.",
          "Where data is missing, flag the gap. Never fill it with an estimate."
        ]},
        { h: "Read through the HMO X Tier Methodology (Edition 2)", table: { head: ["Tier", "Label"], rows: [
          ["T1", "Premium / Studio"], ["T2", "New Quality: the defensible mainstream"], ["T3", "Standard / Older En-Suite"], ["T4", "Basic / Functional"], ["T5", "Distressed / Opportunity"]
        ]}, p: ["Tiers are set by fundamentals, never by price alone. T1 to T4 are operating tiers; T5 is an opportunity tier, where value sits in rights and footprint. Tiers 1 and 2 are valued on income; Tiers 4 and 5 move towards bricks and mortar."] },
        { h: "Setting the home tier: five tests", list: [
          "Rooms: T2 needs a 10 sqm+ average and 8 sqm+ smallest room; T3 needs 9 sqm+, or 12 sqm+ if not en-suite.",
          "Bathrooms: T2 is all en-suite; T3 is half or more en-suite, or no more than 4 people per shared bathroom.",
          "Condition: 0 to 7 years since conversion or refurbishment starts at T2, 8 to 14 at T3, 15+ at T4. Move one tier for excellent or poor condition.",
          "Location ceiling: A1 allows up to T1, A2 up to T2, B up to T4.",
          "Management ceiling: co-living up to T1, agent or landlord with systems up to T2, active private landlord up to T3, passive or live-in landlord up to T4."
        ], p: ["Take the middle of the three building readings, then cap it by the two ceilings. “A brand-new conversion is usually a Tier 2 asset wearing a Tier 1 price. Read the tier, not the finish.”"] },
        { h: "“I've had a down valuation”", p: [
          "There is rarely one cause. On an established HMO bought as a going concern, the usual reasons are:"
        ], list: [
          "The wrong lender for the house: a lender whose surveyor values on bricks and mortar, so the HMO is valued as a house rather than as an investment (see “The right lender for the right HMO”).",
          "A real problem with the building: structural issues, damp, or work done without the right sign-offs.",
          "A compliance or lawful-use gap: no licence, out-of-date certificates, or no evidence the HMO use is lawful.",
          "Hopes built on launch rents or new-room rates rather than the settled comparables a valuer uses."
        ]},
        { h: "New developments: the GDV gap", p: [
          "A new scheme valued for its end value (GDV) is a different case. The valuer usually takes a blended rent roll over the mortgage term, assuming launch rents ease towards settled rents, and adds caution on top. That pulls the GDV below a figure built on launch rents. The answer is evidence: settled comparable rents and sales, and a documented scheme, not a different lender."
        ]},
        { h: "Rules for anything we write", list: [
          "Every figure has a named source and a date. Give ranges, not false precision. Say whether rents include bills, every time.",
          "Never print named lender criteria, LTV ceilings or ICR thresholds: “confirm live with a broker”.",
          "Our valuations are not RICS Red Book valuations and do not replace a lender's valuation."
        ]}
      ],
      questions: [
        { q: "How does HMO X describe what you are valuing in an HMO?", o: ["A house and a business", "A house only", "A business only", "A pension"], a: 0, why: "Start with the house, then let the business earn any premium above it." },
        { q: "What is the default valuation basis for most small C4 HMOs?", o: ["Bricks and mortar", "Investment (income)", "Replacement cost", "Auction guide"], a: 0, why: "Investment valuation is the default for sui generis and possible on well-specified C4s." },
        { q: "Two HMOs have the same rent but one costs much more to run. What happens to its value?", o: ["A lower price", "The same price", "A higher price", "It depends only on the bedroom count"], a: 0, why: "Valuers work back from the net income. Higher running costs mean less net income, so a lower price. “Net is king.”" },
        { q: "What does an old asking price that never sold tell you?", o: ["Where the market refused to buy", "The floor price", "The refinance value", "A midpoint to split"], a: 0, why: "Sold and completed evidence comes first." },
        { q: "An HMO's three building tests read T2, T3 and T3, in a B location with an active private landlord. What is its home tier?", o: ["T3", "T2", "T4", "T1"], a: 0, why: "The middle reading is T3; neither ceiling pulls it lower." },
        { q: "What is the label for Tier 5?", o: ["Distressed / Opportunity", "Basic / Functional", "Add-Value / Redevelopment", "Standard / Older En-Suite"], a: 0, why: "Edition 2 uses Distressed / Opportunity." },
        { q: "A client buying an established HMO says they've had a down valuation. What could be going on?", o: ["Any of these: the wrong lender valuing it as a house, a structural issue, a compliance gap, or hopes built on launch rents", "Only that the asking price was too high", "Only that the council has revoked the licence", "Nothing: lenders' valuations are always right"], a: 0, why: "There is rarely one cause. Find out the basis the surveyor used and what they relied on before deciding the answer." },
        { q: "A developer's new HMO is valued below the GDV they expected. What is usually going on?", o: ["The valuer used a blended rent roll, with launch rents easing over time, and added caution", "They chose the wrong lender", "The house has subsidence", "The council refused the licence"], a: 0, why: "On new schemes the GDV gap usually comes from blended rents and caution. Lender choice matters most for established HMOs bought as going concerns." },
        { q: "A client asks what LTV and ICR a lender will use. What do you say?", o: ["Confirm live with a broker", "Quote the latest criteria table", "Give our best guess", "Use their last mortgage"], a: 0, why: "We never print live lender criteria." }
      ]
    },

    /* ------------------------------------------------------------------ 8 */
    {
      id: "lenses",
      title: "The five lenses",
      mins: 25,
      summary: "Buying, operating, adding value, developing and selling: what each lens asks and the rule that goes with it.",
      sections: [
        { h: "One framework, five lenses", table: { head: ["Lens", "For", "Its rule"], rows: [
          ["Buy", "Buying an established HMO on its income", "Buy the tier it holds, not the price it asks."],
          ["Operate", "Holding and optimising", "Operate to the tier it holds, not the rooms it fills."],
          ["Add value", "Buying slipped Tier 4 and Tier 5 stock to improve", "Spec to the tier it holds, not past it."],
          ["Develop", "Creating an HMO and financing it so it survives", "Leverage to the tier it holds, not the tier it performs."],
          ["Sell", "The moment years of ownership are priced", "Sell the tier it holds, on the timeline you chose."]
        ]}, p: ["Every lens asks the same question in a different way: what does this HMO sustainably hold? “The framework is the start, the percentage is the diagnostic, the application is the work.”"] },
        { h: "Choosing a route in", list: [
          "There are three ways into HMOs: create a new one, add value to a tired one, or buy an established one. “Be led by the deal, not loyalty to a strategy.”",
          "Settle six things first: location, tenant type, budget, your plan, management and scale. “Every decision here is tenant-led.”",
          "HMO X's recommended entry point is the quality established HMO, a Tier 2 or Tier 3. “Development is for the experienced, not the keen.”",
          "Building a like-for-like HMO now often costs more than buying a ready-made one, so the established resale market offers value."
        ]},
        { h: "Develop", list: [
          "Every development decision is a leverage decision: day-one rent sets the valuation, the valuation sets the debt, and the debt decides whether the scheme survives the first refinance.",
          "Gear to the blend, not the launch: Year 1 at 115% of home tier, Year 2 at 104%, Years 3 to 5 at 100%, averaging at or below 100%. Bank the premium; never borrow against it.",
          "The cost-led GDV error is pushing the GDV up until the appraisal balances. A valuer prices what the HMO earns, not what it cost.",
          "Tier 1 is a product class, not a finish level: it must meet all four criteria today, and count demand against new supply. Design fire safety, acoustics and ventilation in at drawing stage; late fixes cost far more.",
          "The big equity release happens once, at the first refinance. Do not plan on a second."
        ]},
        { h: "Operate", list: [
          "Read the home tier percentage, not occupancy, and name the one binding bottleneck: room size, en-suites, communal quality, management or rents left behind.",
          "Drift (85% to 95%) is usually recoverable cheaply. Under 85% is structural: re-tier or change strategy.",
          "The sharpest self-test: “What percentage will my next refinance value at?”",
          "“Protect the value before you add to it”: a clean compliance pack narrows the yield a valuer applies."
        ]},
        { h: "Add value", list: [
          "Genuine value-add changes what the building is: extensions, reconfiguring for more bedrooms, all en-suite, a change of planning class, a loft or floor drop, or compliance work that unlocks lending.",
          "Paint, furniture and a change of tenant type pay through the margin, not the valuation. “Lender surveyors fund rent, not invoices.”",
          "The refinance trap: without material change, a surveyor uses your own purchase as the comparable. “Your entry price is your worst comparable.”",
          "Separate management gaps (an operator's fix) from renovation gaps (a capex fix), and cost the target tier honestly before you start."
        ]},
        { h: "Buy", list: [
          "“The asking price is a claim about tier.” The gap between the asking price and your working valuation is “either your negotiating room or your overpayment”.",
          "Three checks: what am I inheriting; what will the lender say (does it stack at 100% of home tier, or only at 115%); can I act?",
          "See the module on buying an HMO well."
        ]},
        { h: "Sell", list: [
          "“Plan the exit; don't trigger it.” Plan 12 to 24 months ahead, and hold the tier until completion.",
          "“The pack is not paperwork. It is price.”",
          "See the module on selling an HMO."
        ]},
        { h: "Scale is a choice", p: [
          "One way to think about portfolio size: a corner shop (1 to 5 HMOs, self-managed), a Tesco Express (part-time help from about 6) and a supermarket (systemised, from about 10). “A portfolio is a strategy, not a number.” Concentrating in one corridor shares contractors and agents; “scale does not eliminate risk, it concentrates it.”"
        ]}
      ],
      questions: [
        { q: "What is the Developer lens rule?", o: ["Leverage to the tier it holds, not the tier it performs", "Build as many rooms as possible", "Always borrow the maximum", "Develop only in Article 4 areas"], a: 0, why: "Day-one rent sets the debt; the debt decides survival." },
        { q: "How should a developer gear across a five-year fix?", o: ["To a blend: 115%, 104%, then 100% of home tier", "To the launch rent every year", "To 120% throughout", "To 90% throughout"], a: 0, why: "The average should stay at or below 100% of home tier." },
        { q: "What is the cost-led GDV error?", o: ["Pushing the GDV up until the appraisal balances", "Using too many comparables", "Ignoring stamp duty", "Valuing on bricks and mortar"], a: 0, why: "A valuer prices what the HMO earns, not what it cost." },
        { q: "Which works justify a higher valuation on refinance?", o: ["Adding en-suites, a change of planning class or more floor space", "Paint and new furniture", "Switching from students to professionals", "Signing a lease with a provider"], a: 0, why: "Lender surveyors fund rent, not invoices; material change is needed." },
        { q: "Without material change, what comparable will a surveyor use on your refinance?", o: ["Your own purchase price", "The highest sale in the street", "The asking price", "The council tax band"], a: 0, why: "“Your entry price is your worst comparable.”" },
        { q: "What is HMO X's recommended entry point for a first HMO?", o: ["A quality established Tier 2 or Tier 3", "A new Tier 1 build", "A Tier 5 rescue", "A rent-to-rent deal"], a: 0, why: "“Development is for the experienced, not the keen.”" },
        { q: "What is the Seller lens rule?", o: ["Sell the tier it holds, on the timeline you chose", "Sell at the highest asking price", "Always sell at auction", "Sell only when forced"], a: 0, why: "“Plan the exit; don't trigger it.”" },
        { q: "When does the big equity release happen on a development?", o: ["Once, at the first refinance", "At every refinance", "On completion of the build", "Every five years"], a: 0, why: "Do not plan on a second big release." }
      ]
    },

    /* ------------------------------------------------------------------ 9 */
    {
      id: "buyers",
      title: "Buying an HMO well",
      mins: 20,
      summary: "Who buys HMOs, how to test a purchase, what a buyer inherits and how a purchase goes from offer to completion.",
      sections: [
        { h: "Who buys HMOs", list: [
          "Buyer B buys finished, tenanted, licensed HMOs at a yield price: often busy professionals, business owners, cash or overseas buyers. “Where a developer sees opportunity, these buyers see risk.”",
          "Buyer A buys to create value and mostly buys at auction.",
          "Also: first-time HMO investors, portfolio builders, operators, family offices and small funds. Funds mostly buy student, supported and social housing rather than traditional HMOs."
        ]},
        { h: "Is the buyer ready? The five-point test", list: [
          "They have spoken to a specialist HMO broker.",
          "They know their borrowing range and structure.",
          "Their deposit is certain.",
          "They have tested the numbers at home tier rent, not today's asking rent.",
          "They can move quickly."
        ]},
        { h: "Testing a purchase", list: [
          "Pick the corridor before you pick the asset: real demand means rooms wanted, not rooms listed, with two separate sources of tenants nearby.",
          "Work the price back from the lender: a blended rent roll, the lender's stress test and loan to value give the maximum price. Settle finance before the offer.",
          "Budget for working capital after completion (first interest payments, licence fee, void cover, a buffer); it is the line most often underestimated.",
          "Higher gross yield usually means the market is pricing in weaker fundamentals.",
          "“If a rate of around 6% to 6.5% makes a deal fall apart, the deal probably wasn't good enough in the first place.”"
        ]},
        { h: "Buy It Right", p: [
          "Match the tier to the buyer: Tier 2 and Tier 3 first; 8-bed HMOs after one HMO; Tier 4 value-add after one HMO, or two if an agent will run it. Buy Tier 5 only with vacant possession in mind: never buy a non-compliant HMO with tenants in."
        ]},
        { h: "What the buyer inherits", list: [
          "The licence does not transfer: apply for a new one on completion.",
          "Lawful use, the FRA and fire records, CP12, EICR, EPC, the tenancies and deposits, and the title.",
          "Every gap is a lever before the offer and a cost after it. “A bad HMO, you cannot buy it cheaply enough.”"
        ]},
        { h: "From offer to completion (Committed Sale)", list: [
          "The buyer passes AML and ID checks, names a solicitor and shows proof of funds before exclusivity.",
          "On acceptance the buyer pays a £3,500 reservation fee (no VAT), within 24 hours. The sale only counts as agreed once it is in our account. The property comes off the market and the price is fixed, which stops gazundering.",
          "Exchange is due 56 days from the agreement (the buyer accepting the Committed Sale terms), adjustable when the memorandum of sale goes out; completion within 14 days of exchange. A buyer who pulls out without good reason loses the deposit.",
          "Valuation: ask the lender for a specialist HMO valuer, and send them the Buyer Valuation Pack and rent roll in advance. “A surveyor who arrives with the rent roll values the going concern. One who arrives cold values a house.”",
          "Prices are typically agreed around 3% to 4% below asking."
        ]},
        { h: "After completion", list: [
          "Re-protect deposits and serve Prescribed Information within 30 days; serve change of landlord notices.",
          "Reconcile the rent schedule with the tenancies and get the rent ledger and arrears statement.",
          "Diarise renewals: gas yearly, EICR every 5 years, fire records as set out in the FRA, EPC every 10 years.",
          "Every HMO X buyer can join the Hub free, and their buyer pack becomes the baseline for their first Health Check."
        ]},
        { h: "Rules", list: [
          "Everything we give buyers is indicative. Tax and mortgage products are outside HMO X's remit: refer them on.",
          "Keep buyers' details in our systems only."
        ]}
      ],
      questions: [
        { q: "Which is part of the five-point buyer readiness test?", o: ["The numbers are tested at home tier rent, not asking-day rent", "They have viewed at least ten HMOs", "They own a property in the same town", "They have joined the Hub"], a: 0, why: "Broker spoken to, borrowing known, deposit certain, numbers at home tier rent, can move quickly." },
        { q: "Under Buy It Right, which tiers should a first-time HMO buyer start with?", o: ["Tier 2 and Tier 3", "Tier 1 only", "Tier 4 and Tier 5", "Any tier with a high yield"], a: 0, why: "Tier 2 and Tier 3 first." },
        { q: "What is the line most often underestimated in a first HMO budget?", o: ["Working capital after completion", "Stamp duty", "The deposit", "The survey fee"], a: 0, why: "First interest, licence fee, void cover and a buffer all land at once." },
        { q: "Why should a buyer never take on a non-compliant Tier 5 with tenants in?", o: ["Fines and liability transfer on completion and outweigh the income", "Lenders always refuse tenanted HMOs", "The licence would transfer", "Insurance is cheaper when vacant"], a: 0, why: "Buy Tier 5 with vacant possession in mind." },
        { q: "What deposit does a Committed Sale buyer pay on acceptance?", o: ["A £3,500 reservation deposit", "10% of the price", "Nothing until exchange", "£400"], a: 0, why: "It takes the property off the market and fixes the price." },
        { q: "What is the most urgent task for a buyer on completion?", o: ["Apply for a new HMO licence", "Redecorate the communal areas", "Raise the rents", "Renew the EPC"], a: 0, why: "Licences do not transfer." },
        { q: "What should a buyer send their lender's valuer in advance?", o: ["The Buyer Valuation Pack and the rent roll", "Nothing; let them arrive cold", "Last year's asking prices", "The seller's mortgage offer"], a: 0, why: "A valuer with the rent roll values the going concern." }
      ]
    },

    /* ------------------------------------------------------------------ lenders */
    {
      id: "lenders",
      title: "The right lender for the right HMO",
      mins: 15,
      summary: "Why the buyer's lender has to fit the property, the two ways a surveyor values an HMO, the three lender families, and how to protect the valuation on a mortgage sale.",
      sections: [
        { h: "Why the lender has to fit the property", p: [
          "On an HMO, the mortgage valuation can make or break the sale. The price and the valuation basis have to line up with how the buyer's lender values the house. Get that right and the valuation confirms the deal. Get it wrong and a down valuation shrinks the loan, stalls the buyer and threatens the exchange.",
          "The skill is seeing it coming and steering around it before the surveyor is ever instructed.",
          "“A down valuation is a lender's funding position. It is not the market's clearing price.”"
        ]},
        { h: "Two ways to value the same house", terms: [
          ["Bricks and mortar", "Values the building as a house, against comparable house sales nearby. The income does not set the figure. Fine for a small, lightly adapted HMO that would go back to being a family home."],
          ["Income (investment)", "Values the business: the rent roll capitalised at a yield. The right basis for an HMO whose worth is in its income, not its walls."]
        ], p: [
          "When a property is priced on income but valued on bricks, the two figures pull apart. That gap is the down valuation. Lender choice matters most for established HMOs bought as going concerns; on new developments the GDV gap usually comes from blended rents and valuer caution instead, and structural or compliance problems cause down valuations whatever the lender."
        ]},
        { h: "Three lender families", table: { head: ["Lender family", "How it tends to value", "Best fit", "Watch out"], rows: [
          ["Mainstream buy-to-let lenders and building societies", "On bricks and mortar, sometimes with a small uplift. Income is not the driver", "Small, lightly adapted C4 that would go back to a family home", "Down-values anything priced on income"],
          ["Specialist HMO lenders (for example Paragon, Shawbrook, Precise, Fleet, Foundation)", "Varies by lender and surveyor. Some value on income; some lean cautious or part-bricks on heavily adapted houses", "Compliant C4 and some sui generis, with the right lender for the basis", "The label does not guarantee an income valuation: check the method"],
          ["Commercial and challenger banks", "On income, as a trading investment, at a net or gross yield", "7+ bed sui generis, all en-suite, studios, blocks and portfolios", "Commercial terms and a different set of products"]
        ]}, p: [
          "The label matters less than the method. Lender appetite and valuation methods change constantly: the names are examples of each family, always to be confirmed live with a specialist broker, never fixed choices."
        ]},
        { h: "How to spot an HMO priced above its bricks value", p: ["It is being sold on income, and needs an income-basis lender, when you see signs like these:"], list: [
          "All en-suite, studios or kitchenettes: built for income, not family living.",
          "Sui generis, or seven or more bedrooms: beyond a normal house and hard to turn back.",
          "The asking price only makes sense as the rent times a multiple, not against comparable houses.",
          "Heavy adaptation that is hard to undo: fire layouts, many bathrooms, locks on doors, commercial kitchens.",
          "A quick check of comparable houses comes in well below the asking price.",
          "Two or more of these: assume it needs an income-basis lender and plan the valuation around it."
        ]},
        { h: "The right questions, asked early", p: ["Ask these at the first sign of a serious offer:"], list: [
          "Is the buyer paying cash or using a mortgage? If a mortgage, the rest matter.",
          "Which lender, and have they lent on this kind of HMO before?",
          "Will that lender value on bricks or on income, and does that match how the property is priced?",
          "Is the broker a specialist in HMO lending, and have they looked at this property yet?",
          "Is the lawful use and planning position clean and evidenced? A gap there is a lending problem too.",
          "Where anything is uncertain, get the buyer's broker looking at the property before the application and valuation go in, not after."
        ]},
        { h: "Protecting the valuation", p: [
          "A surveyor who arrives at an empty house with no evidence defaults to caution. A surveyor who is met and handed the evidence values what is in front of them. In practice that means three things:"
        ], list: [
          "Have the evidence ready: a verified rent roll, named and dated comparable sales with their yields, room-rent evidence and the compliance position.",
          "State the basis clearly: this is an income-producing HMO and should be assessed as one, with the bricks figure shown honestly as the floor.",
          "Be there: walk the surveyor round and leave a contact for questions."
        ]},
        { h: "If it still comes in low", list: [
          "Get the figure, the basis the surveyor used and the comparables they relied on.",
          "If the basis was simply wrong for the property, the answer is a lender whose basis fits, not a fight with the surveyor.",
          "If the basis was right but the evidence was thin, submit a reasoned reconsideration built on specific comparable evidence.",
          "Keep the seller steady throughout, and hold the evidenced price where the market supports it.",
          "“Right lender, right basis, evidence ready. That is how a mortgage sale holds.”"
        ]},
        { h: "In the case study", p: [
          "The 8-bed HMO in the case study module is a textbook income-basis house: sui generis, six en-suites, eight rooms, and priced at £550,000 on its rent when its bricks-and-mortar value is about £340,000 to £380,000. A mainstream buy-to-let lender valuing it as a house would leave a gap of well over £150,000. A mortgage buyer needs a specialist or commercial lender that values on income, and a broker who has seen the evidence pack first."
        ]}
      ],
      questions: [
        { q: "What is a down valuation?", o: ["A lender's funding position, not the market's clearing price", "Proof the asking price is wrong", "The price the house will sell for", "A council valuation for tax"], a: 0, why: "It reflects how that lender's surveyor valued the house, not what the market will pay." },
        { q: "On an established HMO bought as a going concern, what is a common cause of a down valuation that the right lender avoids?", o: ["Pricing on income but valuing on bricks and mortar", "Too many photos in the listing", "A high EPC rating", "Selling by Committed Sale"], a: 0, why: "When the two bases are used for one house, the figures pull apart. Structural and compliance problems cause down valuations too, whatever the lender." },
        { q: "Which HMO is fine with a mainstream buy-to-let lender?", o: ["A small, lightly adapted C4 that would go back to a family home", "A 9-bed sui generis HMO", "An all en-suite studio house", "A block of studios"], a: 0, why: "Mainstream lenders value on bricks, which suits houses that could be family homes again." },
        { q: "A buyer's lender is a specialist HMO lender. Is an income valuation guaranteed?", o: ["No; check the method, as some lean cautious or part-bricks", "Yes, always", "Only for C4 houses", "Only at auction"], a: 0, why: "The label matters less than the method." },
        { q: "How many warning signs mean you should plan for an income-basis lender?", o: ["Two or more", "Only all five", "None; the buyer handles it", "One is never enough, even if it is sui generis"], a: 0, why: "Two or more signs: assume it needs an income-basis lender." },
        { q: "When should the buyer's broker look at the property?", o: ["Before the application and valuation go in", "After the down valuation", "After exchange", "Never; it's the buyer's business"], a: 0, why: "Steer around the problem before the surveyor is instructed." },
        { q: "A valuation came in low because the surveyor used the wrong basis. What is the answer?", o: ["A lender whose basis fits", "Argue with the surveyor", "Cut the price straight away", "Withdraw the property"], a: 0, why: "If the basis was right but the evidence thin, submit a reasoned reconsideration instead." },
        { q: "What three things protect a valuation?", o: ["Evidence ready, the basis stated clearly, and being there", "A low asking price, a fast sale and cash buyers", "New carpets, fresh paint and flowers", "Cancelling viewings, staying away and waiting"], a: 0, why: "A surveyor met with evidence values what is in front of them." }
      ]
    },

    /* ------------------------------------------------------------------ 10 */
    {
      id: "marketing",
      title: "Selling an HMO",
      mins: 25,
      summary: "Why an HMO sale is a business exit, the routes to market, getting ready and looking after tenants during a sale.",
      sections: [
        { h: "A business exit, not a house sale", p: [
          "A house sale asks what it will fetch. An HMO sale asks what tier it really sits at and what that tier will sustainably hold. Buyers pay for evidenced income, compliance and lawful use, not just bricks and mortar.",
          "“HMOs either need to be a ‘deal’ or ‘ideal’ to sell well in this market.” Get it wrong and the price can “drop off a cliff all the way to bricks and mortar”."
        ]},
        { h: "The routes to market", p: ["We run every main route in-house, so the route we recommend is the one the evidence supports. “Asset tier sets the calibration of the listing. Seller circumstance sets the channel.”"], table: { head: ["Route", "Best for", "Timeline"], rows: [
          ["Committed Sale", "A well-run, compliant HMO ready to sell at a strong price (roughly 95% to 110% of home tier)", "Usually 90 to 180 days to exchange"],
          ["HMO X Auctions", "Selling on a fixed date, or an HMO with room to add value", "Usually 30 to 60 days"],
          ["Exit Planning", "An HMO that could sell for noticeably more after targeted improvements", "12 to 36 months"],
          ["Back to Resi", "4 to 6 person HMOs worth more as a family home; never 9+ beds", "6 to 18 months"],
          ["Hold and review", "When now isn't the right time: a mortgage exit charge, the rest of the portfolio, or circumstances", "We agree a date to look again"]
        ]}},
        { h: "Committed Sale", list: [
          "Off-market first to matched investors, then the wider database, then the portals. Buyers can match their brief to our stock with Find My Next HMO.",
          "Buyers pass AML, ID and proof-of-funds checks and name a solicitor before exclusivity.",
          "A £3,500 reservation fee (no VAT) on acceptance, forfeited if the buyer doesn't proceed; the sale is only agreed once it is paid. Exchange is then due 56 days from the agreement."
        ]},
        { h: "HMO X Auctions", list: [
          "Every lot is an HMO and every guide and reserve is set through the Tier Methodology. Combined reach of 600,000+ registered buyers through EIG, plus our own buyer database.",
          "The guide sits 20% to 25% below open-market value to draw bidders in; the reserve stays within 10% of the guide, stays confidential, and is locked in once registered bidding can be read. “A keen guide brings the bidders. Bidders bring competition. Competition lifts the price.”",
          "About three weeks of intensive marketing. A lot that is not tracking is pulled before the day.",
          "Unconditional exchange on the fall of the hammer with a 10% deposit; completion in 6 to 8 weeks. Pre-auction offers can exchange early.",
          "Our record: 100% of HMOs sold at our auctions have completed, 90% of lots that go to live bidding sell, and 58% of sales exchange before auction day."
        ]},
        { h: "Getting ready", list: [
          "“Sale-readiness is a daily operating discipline, not a one-off project.” Exit planning starts on day one of ownership.",
          "The readiness pack: the licence and conditions, lawful use, the safety records, the wider pack, a signed tenancy and deposit certificate for every room, 12 to 18 months of actual rent statements, full occupancy on the valuer's visit, and clean title.",
          "Don't list to “test the market”: a failed public sale unsettles tenants and follows the property into its next sale or refinance.",
          "A refinance has one valuer; a sale reaches many buyer types. “If it values up as expected, keep it. If you can't get the refinance you hoped for, sell it.”"
        ]},
        { h: "Tenants during a sale", list: [
          "Tell tenants early and honestly why.",
          "Keep viewings to a minimum: give notice, group viewings where you can, and plan for three or four investor viewings.",
          "Never offer tenants financial incentives."
        ]},
        { h: "Portfolios", p: [
          "HMO portfolios usually sell for the sum of the parts, not at a premium for scale and not at the bulk discount buy-to-let portfolios suffer. Build a portfolio one buyer could underwrite as one deal. “Hope is not an exit plan.”"
        ]},
        { h: "Rules for every listing", list: [
          "Nothing goes live until the pack has been checked and the seller has approved the listing.",
          "No estate-agent language: no “stunning”, “incredible opportunity” or “going fast”.",
          "Never name Sprift, never promise an EPC, never publish a past client's address."
        ]}
      ],
      questions: [
        { q: "Which route suits a compliant, well-run HMO where the seller wants price with certainty?", o: ["Committed Sale", "Auction", "Back to Resi", "Hold and review"], a: 0, why: "Committed Sale fits stabilised, compliant HMOs around 95% to 110% of home tier." },
        { q: "Where does an HMO X auction guide usually sit?", o: ["20% to 25% below open-market value", "At open-market value", "10% above value", "At the reserve"], a: 0, why: "A keen guide brings the bidders; the reserve stays within 10% of the guide." },
        { q: "What happens at the fall of the hammer?", o: ["Unconditional exchange with a 10% deposit", "The buyer has 56 days to decide", "The reserve is announced", "The buyer pays £3,500"], a: 0, why: "Auction exchanges on the hammer; completion follows in 6 to 8 weeks." },
        { q: "Why does HMO X discourage “testing the market”?", o: ["A failed sale unsettles tenants and follows the property into its next sale or refinance", "It is illegal", "Portals charge more", "Buyers always pay more later"], a: 0, why: "A bad public history becomes a bad comparable." },
        { q: "How do HMO portfolios usually sell?", o: ["For the sum of the parts", "At a large bulk discount", "At institutional yields of 6%", "Only at auction"], a: 0, why: "Expect the sum of the parts, not a premium for scale." },
        { q: "How should tenants be treated when an HMO is for sale?", o: ["Told early and honestly, with viewings kept to a minimum", "Not told until completion", "Offered cash to leave", "Asked to show buyers round"], a: 0, why: "Honesty and few viewings protect the tenancy and the sale." },
        { q: "Which phrase should never appear in an HMO X listing?", o: ["“Stunning opportunity, going fast!”", "“Fully let, licensed for six”", "“13.00% gross, bills included”", "“Lawful C4 use confirmed by LDC”"], a: 0, why: "No estate-agent language and no hype." }
      ]
    },

    /* ------------------------------------------------------------------ 11 */
    {
      id: "market",
      title: "The national HMO market",
      mins: 20,
      summary: "Where yields sit, how the market has moved since 2018, what drives demand in a town and the evidence behind every read.",
      sections: [
        { h: "How the market has moved", list: [
          "2020: gross yields ran in bands by area, from 15%+ in low-demand areas to under 8% in London and the South Coast. A flat 10% for every HMO was rarely right.",
          "October 2022 was the turning point. After the mini-budget, yields rose almost everywhere; flat-rent HMOs lost value, and rent growth was the only thing protecting it.",
          "2023 to 2024: more value-add buyers than ready-made buyers, as squeezed margins pushed investors towards creating value; many hands-off buyers left after management failed to deliver.",
          "2024 onwards: higher stamp duty from October 2024 hurt saleability; build costs rose by around half since 2021, so the cost of a new HMO often exceeds the price of a ready-made one.",
          "2025: a two-tier market, where HMOs sell well if they are a clear deal or an ideal turnkey asset.",
          "2026: “Most HMOs need to hit at least 12% gross yield” to work as an investment. The Renters' Rights Act is “a market reset” that rewards quality."
        ]},
        { h: "Where yields sit (late 2026)", table: { head: ["Market", "Typical gross yield band, small (C4) HMOs"], rows: [
          ["North West, North East and Yorkshire", "About 13% to 16%"],
          ["East and West Midlands, and Wales", "About 12% to 15%"],
          ["South East, East of England, South West and the South Coast", "About 10.5% to 14%"],
          ["London", "About 9% to 11.5%"]
        ]}, p: [
          "These are the middle of our town bands in each region, from the analyser data of 27 November 2026. Large (sui generis) HMOs usually start about a point lower in the same town. The average yield at exchange across recent HMO X sales has been about 13%, with some southern sales under 10%.",
          "Every town has its own band, and the bands move as the weekly scans add evidence. Never quote a regional range as a town's yield: use HMO X's up-to-date dataset, which you can find by asking the Team Analyser."
        ] },
        { h: "Lessons that keep coming back", list: [
          "Judge an HMO by its long-term net income and occupancy, not launch-day rents or how it looks. “Net income is all that counts.”",
          "Oversupply can wipe out rent growth. “HMOs are the most transient property type”: most new HMOs aim at the top of the market and settle into the middle tiers as newer stock arrives.",
          "Article 4 usually brings a rush of conversions and a dip in the run-up, then protects established HMOs with lawful use. “Article 4 is your friend not your foe” for buyers of ready-made HMOs.",
          "An active rent-to-rent contract usually leaves an HMO worth only bricks and mortar to a buyer.",
          "Compliance gaps slow or kill sales: non-compliant HMOs increasingly sell with vacant possession at a discount. “No sophisticated investor will pay a premium to inherit someone else's compliance exposure.”",
          "If a deal still works at a 6%+ stress rate, it is probably solid."
        ]},
        { h: "What drives demand in a town", terms: [
          ["Earnings", "Resident earnings govern most markets; workplace earnings govern where in-commuters are the main tenants."],
          ["Affordability floor", "Resident median earnings × 30% ÷ 12: roughly what a tenant can pay a month. A derived figure, so label it as one."],
          ["18 to 34 population", "The core demand cohort for rooms."],
          ["Rooms wanted against rooms listed", "Real demand, rather than supply. Stagnating rents usually mean oversupply."],
          ["Jobs density and claimants", "Whether there is work to support rents."]
        ]},
        { h: "What we say publicly", p: ["Use the live count shown on our tools pages in anything a client sees; the website may lag behind it. For the latest figure, or a town\'s own evidence, ask the Team Analyser."], list: [
          "Our evidence base is growing fast: as at early December 2026, 6,000+ HMO sales, auction lots and listings from the last two years, and 29,500+ room rents from the last 12 months, across 320 towns, each with its own evidence. New sales, rents and our own valuations are added every week, and the tools pages always show the live count.",
          "700+ HMO sales completed since 2018, and 150+ HMO valuations carried out every month.",
          "The UK's first auction house dedicated solely to HMOs, launched June 2025.",
          "HMO X Sales charges buyers 0% commission."
        ]},
        { h: "Where our data comes from", list: [
          "HM Land Registry, Rightmove, room-rent listings and rooms-wanted adverts; ONS earnings, population and rents; council planning portals and licensing registers; local housing allowance rates.",
          "EIG auction results and HMO X Auctions clearing prices, our own comparables database and our valuation register.",
          "Every Monday the past week's auction lots are added; every Friday field notes are scanned and the tools are recalibrated."
        ]},
        { h: "Using market data properly", list: [
          "State the reference period, not just a year.",
          "Never estimate a missing figure from a neighbouring area. Report the gap.",
          "Old social posts and older reports carry old numbers. Use current evidence only."
        ]}
      ],
      questions: [
        { q: "When does HMO X date the turning point when yields started rising almost everywhere?", o: ["October 2022", "March 2020", "June 2016", "May 2026"], a: 0, why: "After the mini-budget; rent growth then became what protected value." },
        { q: "Roughly what gross yield band do small HMOs sell at in most northern markets?", o: ["About 13% to 16%", "About 6% to 8%", "About 9% to 11.5%", "About 20% to 25%"], a: 0, why: "9% to 11.5% is London. For a town\'s own band, ask the Team Analyser." },
        { q: "What usually happens to local HMO values around an Article 4 direction?", o: ["A dip in the run-up, then established HMOs are protected", "A permanent collapse", "An instant doubling", "Nothing"], a: 0, why: "The rush of conversions comes before enforcement; lawful use then becomes valuable." },
        { q: "What does an active rent-to-rent contract usually do to a sale value?", o: ["Reduces it to bricks and mortar", "Adds a premium", "Has no effect", "Doubles the yield"], a: 0, why: "Buyers won't pay the HMO premium for it." },
        { q: "How is the affordability floor worked out?", o: ["Resident median earnings × 30% ÷ 12", "Average room rent × 12", "House price ÷ 30", "Workplace earnings ÷ 52"], a: 0, why: "It is a derived figure, labelled as derived." },
        { q: "A client asks what yield HMOs sell at in their town. Where do you get the figure?", o: ["HMO X\'s up-to-date dataset, by asking the Team Analyser", "The regional range in this module", "A neighbouring town\'s figure", "An old social media post"], a: 0, why: "Every town has its own band and it moves weekly as evidence is added." },
        { q: "A town is missing an earnings figure. What do you do?", o: ["Report the gap", "Use the neighbouring town's figure", "Use the regional average", "Leave it blank without comment"], a: 0, why: "Never estimate a missing figure." }
      ]
    },

    /* ------------------------------------------------------------------ 12 */
    {
      id: "services",
      title: "Services, products and tools",
      mins: 20,
      summary: "What we offer sellers, owners, buyers and developers, what it costs, and the tools behind it.",
      sections: [
        { h: "For sellers", p: ["All prices are plus VAT."], table: { head: ["Service", "What it is", "Fee"], rows: [
          ["Sales appraisal", "Richard's opening valuation: three bases of value, a tier read and a route recommendation.", "Free"],
          ["Consultancy Sales Appraisal (CSA)", "A 30-minute call with Richard: should I sell, when, how and through which route.", "£150, credited against the route chosen"],
          ["Committed Sale", "Our structured private sale to vetted buyers, with a £3,500 buyer reservation deposit and 56-day exclusivity.", "Onboarding fee set from Richard's appraisal (usually £400; reduced to £300 if the owner does their own inspection), deducted on completion, + 2%, minimum £4,000"],
          ["HMO X Auctions", "A keen guide, about three weeks of campaign, a fixed date and exchange on the hammer.", "Onboarding fee set from Richard's appraisal (usually £400; reduced to £300 if the owner does their own inspection) + 2.5%, minimum £5,000. Option for the buyer to pay half"],
          ["Exit Planning", "A costed plan to lift the price over 12 to 36 months, then launch.", "£995 first HMO, £200 each extra HMO in the same market"],
          ["Back to Resi (X HMO)", "For HMOs worth more as a family home: site visit, three-way valuation and plan.", "£995, credited on completion"]
        ]}},
        { h: "For owners and buyers", table: { head: ["Service", "What it is", "Fee"], rows: [
          ["HMO Health Check", "For owners who are holding: a full diagnostic with a visit from Richard, figures on each fix and the cost of the way back to 100%.", "£995 per HMO"],
          ["Non-sale valuation", "Our deepest manual valuation, for refinance, partner buy-outs, disputes or divorce.", "£395"],
          ["Buyer Valuation Pack", "Tier diagnosis, basis of value, comparables and lender guidance for an HMO being bought.", "Standard on every HMO X listing"],
          ["Property Information Report", "A 16-section brief that reads the asset end to end, from the investment verdict to the compliance pack. “A brief, not a brochure.”", "Included with listings"],
          ["Hand-prepared GDV report", "A 13-section report for towns with thin evidence.", "On request; recommend the instant GDV Appraisal first"]
        ]}},
        { h: "Our online tools", p: ["Five tools built on the evidence our team has gathered and checked by hand. Each report ends with next steps. All prices are plus VAT (prices from 2 December 2026)."], table: { head: ["Tool", "What it answers", "Price", "Time"], rows: [
          ["Value My HMO", "What it is worth, buyer demand from 1 to 5 at that figure, and the route to market that fits", "£19.99", "About 3 minutes"],
          ["HMO Health Pass (formerly the Tier Test)", "Home tier T1 to T5, rent against its tier, five-year trajectory, legal position and what to fix, with 12 months' access to a live report: a dashboard, key compliance dates and what has moved since the last visit", "£99 until 31 January 2027, then £299", "About 10 minutes"],
          ["GDV Appraisal", "Refinance and sales GDV, the rent a lender will use, and the purchase price that makes it stack", "£99 until 31 January 2027, then £299", "About 8 minutes"],
          ["Find My Next HMO", "Where to buy, what the buyer's capital reaches, and HMO X stock that fits their brief", "Free", "About 4 minutes"],
          ["Location Intelligence Report", "The full picture for one town: priced example HMOs, room rents by tier, demand against supply, best postcode districts", "Instant report £99 until 31 January 2027, then £199; hand-prepared report £299 where we don't yet cover the town", "Instant for covered towns; hand-prepared in 3 working days"]
        ]}},
        { h: "How the tools work", terms: [
          ["What is credited", "Value My HMO's £19.99 is credited against the onboarding fee for that property if the owner sells it with us, through Committed Sale or HMO X Auctions. The Health Pass, GDV and Location Intelligence Report fees are not credited. A consultation call's £150 is credited against the route the client chooses."],
          ["One property file", "Value My HMO, the Health Pass and the GDV Appraisal share one property file in the client's browser, so answers carry across. Nothing leaves their device until they ask for a report."],
          ["Richard checks every Health Pass", "When an owner finishes the HMO Health Pass and uploads their documents, our scan reads every document and photo, then Richard reviews it and signs it off. Only the signed-off link goes to the client; a report waiting for his check never does."],
          ["Indicative, not RICS", "The tools give indicative figures from our evidence. A valuer's follow-up confirms them with local comparables. The Health Pass is never free."]
        ]},
        { h: "Behind the scenes", terms: [
          ["Team Analyser", "Our buyer demand engine for the 320-town grid: a score, five reads, a price lever, route fit, comparables and room rents."],
          ["The team portal", "reports.hmox.co.uk is where the work lives: valuation requests, onboarding, viewings, buyers, sales progression and targets. See the module on working in the team portal."],
          ["Weekly evidence scan", "Every Friday the evidence base is refreshed and the tools recalibrated. Every Monday the past week's auction lots are added."],
          ["Interactive reports", "Valuations can be issued as private web reports alongside the PDF. Figures must match exactly, and Richard approves them before they go."]
        ]},
        { h: "Rules that apply to every product", list: [
          "Our tools and reads support a valuation; they are never a value opinion on their own.",
          "Our valuations are not RICS Red Book valuations and do not replace a lender's valuation.",
          "Client-facing text never names Sprift and never promises an EPC.",
          "Nothing is published to the website, GoHighLevel, Jotform or the Team Analyser without Richard's OK."
        ]}
      ],
      questions: [
        { q: "What is the Committed Sale fee?", o: ["An onboarding fee set from Richard's appraisal, plus 2% with a £4,000 minimum, all plus VAT", "£1,000 onboarding + 3%, no minimum", "1.5% with no onboarding fee", "£995 fixed"], a: 0, why: "Each property's onboarding fee comes from Richard's appraisal and is deducted on completion." },
        { q: "An owner selling with us asks if they can save on the onboarding fee by doing the inspection themselves. What do you say?", o: ["Yes: the onboarding fee can come down to £300 + VAT if they (or their agent) do their own inspection", "No, the fee is fixed whatever happens", "Only if they sell at auction", "Yes, the fee is waived completely"], a: 0, why: "The fee is set from Richard's appraisal, usually £400 + VAT including our inspection; the £300 option is there for owners who inspect themselves." },
        { q: "What is the HMO X Auctions fee?", o: ["An onboarding fee set from Richard's appraisal, plus 2.5% with a £5,000 minimum, all plus VAT", "An onboarding fee plus 2% with a £4,000 minimum", "£150, credited", "10% of the hammer price"], a: 0, why: "There is also an option for the buyer to pay half the fee." },
        { q: "What does Value My HMO cost?", o: ["£19.99 + VAT", "It is free", "£99 + VAT", "£150 + VAT"], a: 0, why: "Credited against that property's onboarding fee if the owner sells it with us, by Committed Sale or auction." },
        { q: "A client asks if the HMO Health Pass is free. What do you say?", o: ["It is £99 + VAT until 31 January 2027, then £299 + VAT, with 12 months' access to their live report", "Yes, it is free", "Only for auction sellers", "It is £995"], a: 0, why: "It must never be called free, and its fee is not credited against other services." },
        { q: "A client paid £19.99 + VAT for Value My HMO and now wants to sell with us. What happens to that fee?", o: ["It is credited against that property's onboarding fee, whether they sell by Committed Sale or at auction", "It is refunded in cash", "It is credited against any service", "Nothing"], a: 0, why: "Only Value My HMO is credited, and only against the onboarding fee for the property it was run on (Committed Sale or HMO X Auctions)." },
        { q: "What is the difference between the HMO Health Pass and the HMO Health Check?", o: ["The Health Pass is the £99 online tool with a 12-month live report; the Health Check is our £995 service with a visit from Richard", "They are the same thing", "The Health Check is the free version", "The Health Pass is only for sellers"], a: 0, why: "Similar names, very different products: don't mix them up with clients." },
        { q: "Which tool is free?", o: ["Find My Next HMO", "Value My HMO", "HMO Health Pass", "GDV Appraisal"], a: 0, why: "It matches buyers to towns and to HMO X stock." },
        { q: "Which service suits an owner who is holding, not selling?", o: ["HMO Health Check", "Committed Sale", "HMO X Auctions", "Back to Resi"], a: 0, why: "A hold-and-review diagnostic with a visit from Richard." },
        { q: "What does a CSA call with Richard cost?", o: ["£150 + VAT, credited against the route chosen", "Free", "£995 + VAT", "£19.99 + VAT"], a: 0, why: "The sales appraisal itself is free." }
      ]
    },

    /* ------------------------------------------------------------------ 13 */
    {
      id: "hub",
      title: "The HMO X Hub",
      mins: 15,
      summary: "Our free community for HMO investors: how it is laid out today, where members find our listings and tools, and the rules for posting.",
      sections: [
        { h: "What the Hub is", p: [
          "The HMO X Hub is our online community for HMO investors, at mighty.hmox.co.uk, with an app as well as the website. It describes itself as one methodology applied across five lenses: everything in it runs on the Tier Methodology.",
          "The Hub is free for every HMO investor until 31 December 2027, while we launch our tools and analysers: no trial and no subscription. Say \u201cfree to join until the end of 2027\u201d.",
          "There is one Hub, with free access, and it connects straight to our listings and our tools.",
          "\u201cWhen you need a number on your own property, the HMO X tools give you one in minutes. The Hub is where you talk it through.\u201d"
        ]},
        { h: "How the Hub is laid out (December 2026)", table: { head: ["Menu section", "Spaces", "What members find there"], rows: [
          ["Community", "Welcome to Hub, Newsfeed, Community Chat", "The welcome page; the Newsfeed for announcements, call reminders, replays and tool news; Community Chat for members' own conversation, where Richard and the team join in."],
          ["Deals", "HMO X Sales, HMO X Auctions", "Our live listings. HMO X Sales: Committed Sale HMOs, with offers made online and an exclusive window to exchange once accepted (see the Committed Sale Buying Guide). HMO X Auctions: online auctions, where members create an account to watch lots, get updates, read the legal packs and bid (see the Online Auctions Buying Guide)."],
          ["Tools and Analysers", "HMO X Tools", "Every tool in one place: Value My HMO, the HMO Health Pass (formerly the Tier Test), the GDV Appraisal, Find My Next HMO and Location Intelligence Reports, plus a free sales appraisal."],
          ["Learn", "Our Fundamentals, the five lens spaces (Developer, Operator, Investor & Buyer, Exit & Seller, Add Value), Video Library", "The written guides and recorded sessions."],
          ["Events", "Hub Events", "The weekly Community Call: members RSVP to the event and the join link appears there at the start time. Each call's write-up and recording stay in the archive."]
        ]}, p: ["Some spaces, such as the Renters' Rights Act course and the Lettings Process for self-managing landlords, are open only to members who have been given access."] },
        { h: "Our Fundamentals and the lens spaces", p: [
          "Our Fundamentals is the core library: the Chassis (\u201cYour Starting Point\u201d), the HMO X Glossary and specialist modules on the Tier Methodology, buying your first HMO, compliance and legislation, planning and licensing, financing, working with a managing agent, self-management, growing a portfolio and exit planning. Each is written or co-written by someone who does that work every day.",
          "Each of the five lens spaces is built the same way, so members always know their way around.",
          "Every guide opens with an HMO X banner and ends with one next step: a card linking to the HMO X tool that fits the subject."
        ]},
        { h: "What every member shares", terms: [
          ["The weekly Community Call", "Tuesdays at 7pm with Richard and a guest expert: a market update, an expert deep dive and live Q&A. Join from Hub Events."],
          ["Our live listings", "HMO X Sales and HMO X Auctions, under Deals."],
          ["Find My Next HMO", "Our free buyer tool: a buyer gives their money, experience and how hands-on they want to be, and it matches HMO X stock (live Committed Sale and auction lots, coming soon and recent sales) to their brief."],
          ["The HMO X tools", "Every tool in HMO X Tools, and the right one at the end of every guide."],
          ["Community Chat", "Where members talk to each other and ask the team questions."]
        ]},
        { h: "How people join", list: [
          "Anyone can join the Hub free until the end of 2027.",
          "Everyone at HMO X has full access, so we see exactly what members see."
        ]},
        { h: "Recognition", p: [
          "Members can recognise one another for our five values (Expert, Approachable, Optimistic, Professional, Community-driven), which feeds the Community Leaders board."
        ]},
        { h: "Rules for the Hub", list: [
          "The Hub must never undercut a transaction or a paid report. It points to the right next step; it does not replace it.",
          "Never post client names, addresses or private figures in a discussion, recording or guide. Case studies have the address and parties removed.",
          "Answer specialist questions with the right specialist, and say \u201coutside HMO X's remit\u201d where it is.",
          "Nothing is posted about a listing or a client's property without Richard's OK."
        ]}
      ],
      questions: [
        { q: "A prospect asks what the Hub costs. What do you say?", o: ["It is free to join until the end of 2027", "£499 + VAT a year", "£49 + VAT a month", "£19.99 a month"], a: 0, why: "The Hub is free to 31 December 2027 while we launch our tools and analysers." },
        { q: "A Hub member wants to see the HMOs we have for sale. Where do they look?", o: ["Deals: HMO X Sales and HMO X Auctions", "The Video Library", "Our Fundamentals", "The Newsfeed only"], a: 0, why: "Deals holds our live Committed Sale and auction listings." },
        { q: "A buyer asks how to find HMO X stock that suits their brief. What do you suggest?", o: ["Find My Next HMO, our free buyer tool", "Wait for a newsletter", "Search the portals", "The Glossary"], a: 0, why: "Find My Next HMO matches our stock to their brief." },
        { q: "Where do members find all the HMO X tools in the Hub?", o: ["HMO X Tools, under Tools and Analysers", "Community Chat", "Hub Events", "They aren't in the Hub"], a: 0, why: "Every tool sits in HMO X Tools, and each guide ends with the tool that fits it." },
        { q: "How does a member join the weekly Community Call?", o: ["RSVP in Hub Events; the join link appears there at 7pm on Tuesday", "Email Richard for a link", "It is only for paying clients", "Through the Glossary"], a: 0, why: "Hub Events holds every call and its archive." },
        { q: "A member posts a case study naming the tenant and the street. What should happen?", o: ["Remove the names and address", "Leave it; members are vetted", "Pin it as a good example", "Move it to the Video Library"], a: 0, why: "No client names, addresses or private figures in the Hub." }
      ]
    },

    /* ------------------------------------------------------------------ 14 */
    {
      id: "team",
      title: "The team and our partners",
      mins: 20,
      summary: "The people behind HMO X, the specialists we work with, and where questions go.",
      sections: [
        { h: "The team", p: ["We work as one team running two sales routes, Committed Sale and HMO X Auctions, with onboarding, sales progression, marketing and the tools behind both. These are the people clients, buyers and Hub members deal with. Each person starts the day from their own task list on the team portal dashboard."] },
        { h: "Valuations, strategy and products", cards: [
          { name: "Richard Nicholls", role: "Valuations, consultancy, strategy and products", text: "Author of the Tier Methodology. Carries out every sales valuation and appraisal, including the formal appraisal that sets each onboarding fee, and our consultancy: Exit Planning, HMO Health Checks, HMO Health Pass sign-offs, GDV and bespoke valuations. Has the final say on price advice, the route (Auction, Committed Sale or X HMO) and any red flag. Releases lender valuation packs, sets the targets, runs the weekly team call and hosts the Tuesday Community Call. Looks after brokers, lenders and partners." }
        ]},
        { h: "Onboarding and the office", cards: [
          { name: "Francesca (Fran) Perry", role: "Office manager and onboarding", text: "Gets every instructed HMO onboarded, checked and ready to launch, on both routes: fee paid, agreement signed, documents checked section by section, inspection reviewed, final sign-off. Keeps the internal flags clear (valuation under 3 months old, full compliance pack, inspection report back), sends the seller chase after Richard's valuations, reviews the AI document check and switches on buyer inspection packs. Also runs the office and holiday cover. 200+ HMOs onboarded." },
          { name: "Ivy Comendador", role: "Onboarding support", text: "Keeps onboardings moving day to day: the first check on new uploads (right document, dates and expiries recorded, gaps listed), owner reminders for documents still to come, booking and chasing the inspection, keeping each property's SharePoint folder and GHL card up to date, and answering owners' onboarding questions. Anything on fees, terms or value goes to Fran." }
        ]},
        { h: "HMO X Auctions", cards: [
          { name: "Georgia Hopewell", role: "Auctions", text: "Lists, markets and sells HMOs at auction through EIG, from appraisal accepted to completion: catalogue entry, guide and reserve agreed with Richard, legal pack in place before launch. Answers auction enquiries and bidder questions, signs off auction onboarding with Fran, keeps the auction hot list, and re-offers unsold lots or moves them to Committed Sale." },
          { name: "Rowan", role: "Auction sales", text: "Sells their own share of auction lots: buyer calls, viewings where offered, bidder follow-up through to exchange, and calling the hot list and new investors before each catalogue. Covers auction enquiries when Georgia is busy, and is learning every step of the HMO X cycle, from valuation request to completion." },
          { name: "Eric Cañete", role: "Auction support", text: "Keeps every auction lot moving: catalogue details, photos and floor plans to EIG, legal pack chasers with sellers' solicitors, bidder follow-up after each launch, every enquiry logged in GHL, the Auction pipeline kept accurate, and post-auction paperwork filed." }
        ]},
        { h: "Committed Sale and sales progression", cards: [
          { name: "Nikki Yearsley", role: "Committed Sale sales and progression", text: "Sells Committed Sale HMOs and takes their own sales through to completion: the sales team sign-off on each property (questions buyers ask, the property fact find, the marketing bundle), buyer calls, investor messages and viewings, then agreeing the sale with the right buyer, broker and lender, and progressing it to exchange within 56 days. Also sends the broker chase after Richard's valuations. £12m+ of HMO sales completed." },
          { name: "Anne", role: "Committed Sale sales and progression", text: "Does the same work as Nikki on their own share of the Committed Sale stock: sales sign-off, viewings, buyer follow-up, agreeing the sale and progressing it to completion within the 56-day exchange deadline." },
          { name: "Kirby Butcher", role: "Sales progression and admin", text: "Makes sure no agreed sale stalls: keeps the sales progression file on every sale (deadlines, next actions, chase log, solicitor and broker links), runs the daily chase round, records exchange and completion in the portal on the day, handles viewing admin and feedback reminders, and covers admin when someone is out. Works across Committed Sale sales and auction completions." }
        ]},
        { h: "Marketing and the Hub", cards: [
          { name: "Holly Hunt", role: "Marketing and the HMO X Hub", text: "Brings in sellers, buyers and tool users: paid campaigns, social, email, reels, PPP and events, turning each approved marketing bundle into posts. Grows the paid tools (Value My HMO, HMO Health Pass, GDV report, Location Intelligence Reports) and the HMO X Hub (Community Calls and guests, Newsfeed, content and membership). Builds GHL workflows, emails and forms, manages team logins and keeps marketing consent clean." }
        ]},
        { h: "Directors", terms: [
          ["Jon Rose", "Financial and estate planner (Suitable Life); 15+ years building a large HMO portfolio."],
          ["Paul Kutchera", "Ten years supporting 100+ HMO landlords with the business side of their portfolios; owns and manages 7 HMOs."],
          ["Mike Hedgecox", "Business operations; joint owner of Platinum Property Partners, with his own HMO portfolio."],
          ["Paul Watson", "30+ years in property; self-manages HMOs across two portfolios."]
        ]},
        { h: "Where questions go", table: { head: ["Question", "Goes to"], rows: [
          ["A landlord thinking of selling", "Richard Nicholls and Fran"],
          ["A valuation, tier, route or price advice", "Richard Nicholls"],
          ["Exit Planning, a Health Check, Health Pass sign-off or a GDV", "Richard Nicholls"],
          ["Onboarding a property, documents or the inspection", "Fran and Ivy"],
          ["An auction lot, the legal pack or bidding", "Georgia and Rowan (Eric for admin)"],
          ["Buying or viewing a Committed Sale HMO", "Nikki or Anne"],
          ["A sale between agreed and completion", "The salesperson on the sale, with Kirby"],
          ["Marketing, the tools, the Hub or a portal login", "Holly"]
        ]}},
        { h: "Standards for everyone", list: [
          "Every client and buyer contact is logged in GHL, with a note for every update.",
          "Emails go from the right mailbox: sales@ for Committed Sale, auctions@ for Auction, hello@ for everything else.",
          "Client and buyer details stay in GHL, SharePoint and the team portal, never in personal email or chat.",
          "Client-facing material never promises an EPC or names data suppliers.",
          "Start each day from your task list on the team portal dashboard."
        ]},
        { h: "Our specialist partners", terms: [
          ["Alice Ibbotson, Property Shield", "Compliance, licensing, fire risk and HHSRS. A former HMO licensing officer and Tier 2 fire risk assessor. Writes the monthly Compliance Briefing."],
          ["Carianne Wells, Well Planned", "HMO planning: Article 4, Lawful Development Certificates and council representation."],
          ["George Sanford and Kim McGinley, Vibe Finance", "Specialist HMO, buy-to-let, commercial, bridging and development finance."],
          ["Mike Dixon, mentor consultant", "Advises on selling and buying: 250+ investors guided, 400+ HMOs sourced and developed."],
          ["WM Legal", "Our recommended HMO specialist solicitor."],
          ["Essential Information Group (EIG)", "Our auction platform partner."]
        ]},
        { h: "Outside HMO X's remit", p: [
          "We do not advise on tax mechanics or mortgage products. Use the exact phrase “outside HMO X's remit” and refer the client: tax to a specialist property tax adviser, mortgages to a specialist broker such as Vibe Finance, specialist planning to Carianne or a chartered town planner.",
          "“The serious HMO investor is not the one who knows the most law. It is the one who has the right specialists around them and knows when to call which one.”"
        ]},
        { h: "When the tools and the valuer disagree", p: [
          "Our tools read figures only. The valuer has seen the asset, the compliance documents and the client's timeframe. The valuer's judgement wins, with one sentence explaining why."
        ]}
      ],
      questions: [
        { q: "A landlord rings saying they are thinking of selling. Who is their first call?", o: ["Richard Nicholls and Fran Perry", "Kirby Butcher", "Holly Hunt", "Eric"], a: 0, why: "Richard Nicholls and Fran are the first port of call for landlords thinking of selling." },
        { q: "An owner has uploaded their gas certificate during onboarding. Who usually gives it the first check?", o: ["Ivy", "Holly Hunt", "Rowan", "Nikki Yearsley"], a: 0, why: "Ivy makes the first pass on new uploads and lists any gaps for Fran." },
        { q: "A bidder has a question about an auction lot's legal pack. Who answers it?", o: ["Georgia or Rowan", "Kirby Butcher", "Fran Perry", "Holly Hunt"], a: 0, why: "Auction enquiries and bidder questions go to Georgia and Rowan; Eric sends legal pack links and logs the enquiry." },
        { q: "Who takes a Committed Sale buyer from viewing to an agreed sale?", o: ["Nikki or Anne, on their own stock", "Georgia Hopewell", "Eric Cañete", "Ivy Comendador"], a: 0, why: "Nikki and Anne each sell and progress their own share of the Committed Sale stock." },
        { q: "A sale has had no update for 7 days. Who picks it up on the daily chase round?", o: ["Kirby Butcher", "Holly Hunt", "Georgia Hopewell", "Ivy Comendador"], a: 0, why: "Kirby keeps the progression file on every agreed sale and chases anything late or quiet." },
        { q: "A new team member needs a portal login. Who sets it up?", o: ["Holly Hunt", "Kirby Butcher", "Rowan", "Eric Cañete"], a: 0, why: "Holly manages team logins and GHL access." },
        { q: "Which mailbox does an email about a Committed Sale go from?", o: ["sales@", "auctions@", "hello@", "Your personal email"], a: 0, why: "sales@ for Committed Sale, auctions@ for Auction, hello@ for everything else." },
        { q: "A buyer asks which mortgage product to choose. What do you say?", o: ["That it is outside HMO X's remit, and refer them to a specialist broker", "Recommend the cheapest lender you know", "Tell them to ask the seller", "Give them lender criteria from our reports"], a: 0, why: "Mortgage products are outside our remit." },
        { q: "Who should a question about Article 4 or a Lawful Development Certificate go to?", o: ["Carianne Wells", "Alice Ibbotson", "George Sanford", "WM Legal"], a: 0, why: "Carianne Wells at Well Planned handles HMO planning." },
        { q: "Who writes the monthly Compliance Briefing?", o: ["Alice Ibbotson of Property Shield", "George Sanford", "Holly Hunt", "EIG"], a: 0, why: "Alice is a former HMO licensing officer and fire risk assessor." },
        { q: "The tool says one figure and the valuer another. Whose wins?", o: ["The valuer's, with one sentence explaining why", "The tool's, always", "The higher figure", "The average of the two"], a: 0, why: "The valuer has seen the asset and the documents." }
      ]
    },

    /* ------------------------------------------------------------------ 15 */
    {
      id: "service",
      title: "How we work",
      mins: 15,
      summary: "The HMO X voice, evidence and honesty, handling offers fairly, and protecting clients and their information.",
      sections: [
        { h: "The HMO X voice", p: ["We do not pitch. We brief. We do not sell information; we sell clarity and decisions. We do not promise outcomes we cannot underwrite."], list: [
          "Speak as a specialist briefing a client, not a salesperson closing one.",
          "British English, plain and direct. No emojis, no hype, no estate-agent language.",
          "Give the figure, its source and its date. Ranges, not false precision.",
          "Bad news early, with what we are doing about it.",
          "Honest routing, even when the right answer is to wait, to read three modules and come back, or to use someone else."
        ]},
        { h: "Expectations", p: [
          "Set expectations at the start, not three months in. Show the evidence and the speed-versus-value trade-off. If a client insists on an aspirational price, explain plainly what it means for time to sell."
        ]},
        { h: "Handling offers fairly", list: [
          "Anchor on evidence: comparables, the rent roll, the tier read and buyer demand.",
          "We work with qualified investors: before an offer goes forward we ask for proof of funds, AML and ID checks, and the buyer's position.",
          "Present each offer to the seller promptly and in writing, showing whether the buyer is qualified. The law requires agents to pass on offers unless the seller has agreed in writing which offers they don't want to receive (for example, offers without proof of funds), so agree that with the seller at onboarding.",
          "Never mislead a buyer or hold back material information about a property."
        ]},
        { h: "Confidentiality", list: [
          "Client names, addresses and postcodes stay in our client systems, never in shared tools, code, social posts or other clients' reports.",
          "Our valuation register and sales data are shared as totals and medians only. Never name the owner of a comparable.",
          "Private report links are random codes that never contain a client's name or address.",
          "Where figures conflict, work from the documents, not anecdote: for rents, the actual rent statements and tenancy agreements; for prices, completed sales. Say which you relied on."
        ]}
      ],
      confirm: "Holly is redoing the complaints and policy pages this week; Richard will add the redress scheme, complaints process and service response times here once they are done.",
      questions: [
        { q: "Which line describes the HMO X voice?", o: ["We do not pitch. We brief.", "Always be closing.", "Every HMO is an incredible opportunity.", "Say yes, then work it out."], a: 0, why: "We speak as a specialist briefing a client." },
        { q: "An offer comes in. What do we do before putting it forward?", o: ["Qualify the buyer (proof of funds, AML and ID, their position) and present it promptly in writing", "Put it forward straight away without any checks", "Only pass it on if it is within 10% of asking", "Hold it until the end of the week"], a: 0, why: "We work with qualified investors. Offers go to the seller promptly and in writing, unless the seller has agreed in writing which offers they don't want to receive." },
        { q: "A client wants an aspirational price. What do you do?", o: ["Explain plainly what it means for time to sell, with the evidence", "Agree to keep them happy", "Refuse to act", "Quietly list it lower"], a: 0, why: "Set expectations at the start, not three months in." },
        { q: "A buyer asks for the addresses of HMOs we have valued in the town. What do you do?", o: ["Decline; share totals and medians only", "Send the list", "Send postcodes only", "Ask the old clients first"], a: 0, why: "Past clients' details are never shared." },
        { q: "Two sources give different rents for the same room. What do you do?", o: ["Work from the actual rent statements and tenancy agreements", "Pick the higher figure", "Average them", "Go with what the seller remembers"], a: 0, why: "Documents beat anecdote: the rent statements and tenancy agreements are the evidence buyers, lenders and valuers rely on." },
        { q: "Where can client names and addresses be kept?", o: ["In our client systems only", "In social posts", "In shared spreadsheets", "In report links"], a: 0, why: "They never leave our client systems." }
      ]
    },
    /* ------------------------------------------------------------------ 15b */
    {
      id: "portal",
      title: "Working in the team portal",
      mins: 20,
      summary: "How a seller's HMO moves through reports.hmox.co.uk from the first enquiry to completion, the checks that protect each step, and the rules for GHL, SharePoint and our targets.",
      sections: [
        { h: "One place for the work", p: [
          "The team portal at reports.hmox.co.uk runs the whole seller and buyer journey. Sign in with your own login and your dashboard shows your own tasks first, by role, with red flags at the top. Richard also sees the whole team.",
          "The menu is grouped as Dashboard, Properties, Investors, Consultancy and Team. We are replacing Apex27 with the portal page by page, so where a step still lives in Apex27 or EIG, the portal tells you."
        ]},
        { h: "A seller's HMO, step by step", table: { head: ["Step", "What happens", "In the portal"], rows: [
          ["1. The lead arrives", "A sales appraisal request, a Value My HMO owner who is considering selling, or a lead from a call, event or referral", "Valuation requests (add a lead by hand at the top). Each lead gets a GHL card in the Valuation pipeline and a SharePoint folder"],
          ["2. Richard values it", "His report goes out on its own private link, tied to the request", "The report page shows opens and clicks"],
          ["3. Follow-up", "The seller chase (Fran) and the sales broker chase, sent through GHL from the right mailbox, at most one a day", "Chase buttons on the report page"],
          ["4. Onboarding", "The owner pays the onboarding fee set from Richard's appraisal, signs the agreement, then uploads their documents", "Onboarding: Fran checks every section; Georgia signs off auction onboardings with Fran"],
          ["5. Ready to launch", "A full compliance pack, the inspection report back and a valuation less than 3 months old", "Green, amber or red flags on the property; amber or red blocks launch unless Richard overrides"],
          ["6. Live", "Committed Sale: buyers, viewings and offers. Auction: \u201cmore details\u201d goes straight to EIG's legal pack and to the auction team", "Live stock, the investor dashboards and the lot pages"],
          ["7. Sale agreed", "Only once the buyer's £3,500 reservation fee is in our account", "\u201cMarry buyer and HMO\u201d on the buyer's page"],
          ["8. To completion", "Exchange due 56 days from the agreement; completion within 14 days of exchange", "The sales progression file"]
        ]}},
        { h: "Flags that protect a sale", list: [
          "Valuation over 3 months old: refresh it before a lender's valuation pack goes out.",
          "Full compliance pack and inspection report: amber or red holds the launch.",
          "Before a Committed Sale viewing is agreed: the buyer has passed AML and shown proof of funds, and has read the full details and the inspection report.",
          "Right broker and lender: is this the right buyer for this HMO? See the module on lenders.",
          "Viewings, buyer flags and sales progression in the portal are for Committed Sale. Auctions stay lean: the legal pack and bidding run through EIG."
        ]},
        { h: "Viewings, the sale and the lender pack", list: [
          "Book a viewing with its flag checks: the buyer and the seller (or their agent, for access) get confirmations and the salesperson gets a task. Mark access confirmed, then done.",
          "After the viewing the buyer is asked for feedback, with a reminder after 2 days. Feedback goes to the seller without the buyer's offer.",
          "Marrying the buyer and the HMO moves the GHL card to Under Offer, files a note in SharePoint and sends the buyer their obligations and lender guidance.",
          "The sales progression file holds the next actions, the chase log, the salesperson, the deadlines and progress links for the buyer and the seller.",
          "The lender valuation pack is built in the portal; only Richard releases it to the lender's valuer."
        ]},
        { h: "The AI document check", p: [
          "Every document an owner uploads at onboarding is read by an AI check as it arrives, and its flags (an expired certificate, rents that don't match the tenancy agreements, a floor area that conflicts with the EPC) appear on the onboarding page.",
          "The flags are for the team to review and are never shown to owners: a wrong flag could worry a client. Check the document itself before you act on a flag."
        ]},
        { h: "GHL and SharePoint rules", list: [
          "Emails to clients go from the right mailbox: sales@ for Committed Sale, auctions@ for HMO X Auctions, hello@ for everything else.",
          "Every update to a contact is also saved as a note on the contact.",
          "Keep each pipeline card on the right stage: the Targets page counts stage moves.",
          "Each property has its own SharePoint folder; the portal files notes there (viewings, the agreed sale) automatically.",
          "Nobody sets up a new GHL automation without Richard's or Holly's OK."
        ]},
        { h: "Targets and the weekly team call", p: [
          "Our 2027 targets are counts, not pounds: listings, exchanges, completions and onboardings, read from the GHL pipeline stages with any manual adjustments. They are on the Targets page, with a snapshot every Monday at 8am.",
          "Richard runs a 45-minute team call each week from the Team call page: a 5-minute slot for each person who reports numbers, their counts for the week, notes and actions, and a chase list of HMOs we have valued that have not yet onboarded. The weekly figures are on the Stats page."
        ]}
      ],
      questions: [
        { q: "When does a Committed Sale count as agreed in the portal?", o: ["Once the buyer's £3,500 reservation fee is in our account", "As soon as the buyer makes a verbal offer", "When the memorandum of sale is drafted", "At exchange"], a: 0, why: "\u201cMarry buyer and HMO\u201d only works once the reservation fee is paid." },
        { q: "A buyer asks to view a Committed Sale HMO. What must be in place before the viewing is agreed?", o: ["AML and proof of funds, and the buyer has read the full details and the inspection report", "Nothing: viewings are open to anyone", "Only their phone number", "A signed exchange contract"], a: 0, why: "These flags protect the seller's tenants and our time: we work with qualified investors." },
        { q: "The AI check flags that a gas certificate looks out of date. What do you do?", o: ["Check the document yourself before acting, and don't show the flag to the owner", "Forward the flag straight to the owner", "Ignore it: the AI is usually wrong", "Stop the onboarding"], a: 0, why: "AI flags are for the team to review; a wrong flag could worry a client." },
        { q: "Which mailbox sends emails about a Committed Sale?", o: ["sales@", "auctions@", "hello@", "Your personal mailbox"], a: 0, why: "sales@ for Committed Sale, auctions@ for auctions, hello@ for everything else." },
        { q: "You update a contact's details in GHL. What else do you do?", o: ["Save the update as a note on the contact", "Nothing", "Email Richard", "Delete the old card"], a: 0, why: "Every contact update is also saved as a note, so the history is kept." },
        { q: "The valuation for a property about to launch is four months old. What does the portal do?", o: ["Flags it: refresh the valuation before the lender pack", "Nothing, valuations never expire", "Deletes the listing", "Emails the buyer"], a: 0, why: "A valuation over 3 months old is flagged on onboarding, the lot and the sale." },
        { q: "How are our 2027 targets measured?", o: ["As counts read from the GHL pipeline stages", "In pounds of commission", "By the number of emails sent", "By Hub members"], a: 0, why: "Targets are counts, so keeping each card on the right stage keeps the Targets page right." },
        { q: "Who releases a lender valuation pack to the lender's valuer?", o: ["Richard", "Any salesperson", "The buyer", "EIG"], a: 0, why: "The pack is built in the portal, and Richard releases it." }
      ]
    },

    /* ------------------------------------------------------------------ 15c */
    {
      id: "investors",
      title: "Investors and buyers",
      mins: 15,
      summary: "How investors find, follow and buy HMOs through us: their own dashboard, proof of funds, the inspection pack and live chat, match alerts, our engagement ranking, and what never goes to a buyer.",
      sections: [
        { h: "Every investor in one list", p: [
          "Our investor list brings together everyone we know from Apex27, GHL and the investor portal, refreshed every night. Each investor has a page with their brief, what they have done and our notes, which are copied to GHL.",
          "An investor only receives marketing emails if they gave consent. Anyone imported without marketing consent is marked \u201cno marketing\u201d: call them, don't email them campaigns."
        ]},
        { h: "The investor dashboard", list: [
          "Investors sign in at reports.hmox.co.uk/investor with a one-time link by email, and get their own dashboard: HMOs matched to their budget, towns and distance, new since their last visit, Committed Sale and auction stock, coming soon, saved HMOs and news for their towns.",
          "Find My Next HMO fills in their brief, and the dashboard keeps it.",
          "From a lot they can lodge interest, request a viewing, ask a question or keep private notes. Each request reaches the team in GHL with a task for the next working day.",
          "Offers and reservations still go through EIG for now: the lot page's \u201cBuy now\u201d button opens it."
        ]},
        { h: "Proof of funds, the inspection pack and live chat", terms: [
          ["Proof of funds", "Investors upload it on their dashboard or the purchase page. The team checks it and marks it checked on the investor's page."],
          ["The buyer inspection pack", "For a signed-off Committed Sale listing: certificates and their dates, lawful use, the rent roll by room number, occupancy, running costs and the inspection summary. Investors request the documents themselves through the portal."],
          ["Live chat on a lot", "Answers only from that lot's signed-off pack and hands anything else to the team in GHL. It never gives a valuation opinion."],
          ["The purchase page", "After the sale is agreed the buyer accepts the Committed Sale terms by typing their name, adds their solicitor and finance, and follows a 13-step timeline to completion."]
        ]},
        { h: "What never goes to a buyer", list: [
          "Tenant names or jobs, deposits, the inspector's notes and photos, the seller's mortgage, and the documents themselves until they are requested through the portal.",
          "Rent arrears: held back until an offer is accepted. Before then, the pack carries our policy line only.",
          "The seller's contract terms with us.",
          "House numbers and full postcodes on public pages: a buyer page shows the town and the postcode district only."
        ]},
        { h: "Match alerts and the engagement ranking", p: [
          "Match alerts send a buyer one morning email of new HMOs that fit their brief, price cuts of 3% or more on HMOs we have already sent, and homes coming soon. A buyer chooses every morning, Mondays only, or off. Only Richard or Holly switch alerts on for everyone.",
          "The ranking scores every investor by what they do (viewings, proof of funds, interest, questions, chat, briefs, visits), with older activity counting for less. Stages run Buying, Hot, Warm, New, Cooling and Cold. Sales call the hottest first; marketing works on the cooling and cold."
        ]}
      ],
      questions: [
        { q: "An investor in the list is marked \u201cno marketing\u201d. Can you add them to an email campaign?", o: ["No: they didn't give marketing consent, so call them instead", "Yes, everyone in the list can be emailed", "Only on Mondays", "Only if they are Hot"], a: 0, why: "Only investors who gave consent receive marketing emails." },
        { q: "A buyer asks about rent arrears on a Committed Sale HMO before making an offer. What do you share?", o: ["Our policy line only; arrears are shared once an offer is accepted", "The full arrears figure", "The tenant's name and the amount owed", "Nothing at all, ever"], a: 0, why: "Arrears detail is held back until an offer is accepted." },
        { q: "Which of these never goes into the buyer inspection pack?", o: ["Tenant names and jobs", "Certificate dates", "The rent roll by room number", "The inspection summary"], a: 0, why: "Rooms are numbered; tenants are never named." },
        { q: "Where do Committed Sale offers and reservations go for now?", o: ["Through EIG, from the lot page's \u201cBuy now\u201d button", "By text to the salesperson", "In the live chat", "By post"], a: 0, why: "The portal drives engagement; offers and reservations stay on EIG for now." },
        { q: "The buyer live chat is asked what the HMO is really worth. What does it do?", o: ["Declines to give a valuation and hands the question to the team", "Gives its own valuation", "Quotes the seller's lowest price", "Shuts down"], a: 0, why: "It answers only from the signed-off pack and never gives a valuation opinion." },
        { q: "Who can switch match alerts on for every buyer?", o: ["Richard or Holly", "Any salesperson", "The buyers themselves", "EIG"], a: 0, why: "Buyers choose their own frequency, but the switch for everyone sits with Richard or Holly." },
        { q: "Which investors should sales call first?", o: ["Those ranked Buying and Hot", "Those ranked Cold", "Whoever joined first", "Only past buyers"], a: 0, why: "The ranking puts the most engaged investors at the top; cooling and cold are for marketing." }
      ]
    },

    /* ------------------------------------------------------------------ 16 */
    {
      id: "case-study",
      title: "Case study: an 8-bed HMO from valuation to sale",
      mins: 30,
      summary: "One real HMO X listing followed from start to finish: why it is an HMO, its planning class, how it was valued, returns for each type of buyer, the compliance check, and the questions sellers and buyers ask.",
      sections: [
        { h: "The HMO in this case study", p: [
          "This is a real HMO X Committed Sale listing from 2026, with the address and the people involved left out. It is a good example because it is a well-run, Tier 2 professional HMO: the kind of house we value, onboard and sell most weeks.",
          "Follow it through and you will see every earlier module in use: the HMO definition, planning, compliance, the Tier Methodology, valuation, buyers, sale routes and the Renters' Rights Act."
        ], table: { head: ["Item", "Detail"], rows: [
          ["Property", "Victorian semi-detached house over three floors in Stockport (SK2), converted to an HMO in 2018 and refurbished in 2019"],
          ["Accommodation", "8 letting rooms: 6 with en-suite shower rooms, plus a shared bathroom; one large open-plan kitchen, dining and living room (23.6 sqm); garden"],
          ["Floor area", "About 182 sqm (from the EPC)"],
          ["Tenants", "Fully let to working professionals; professionally managed"],
          ["Tenure", "Freehold, owned by the seller's limited company"],
          ["Rent", "£65,400 a year fully let, bills included (£600 to £725 a room a month)"],
          ["Asking price", "Offers in excess of £550,000 by Committed Sale: an 11.89% gross yield"],
          ["Tier", "Tier 2, settled"]
        ]}, img: [
          { src: "plan", alt: "Floor plan: lower ground kitchen and dining room, ground floor bedrooms 1 to 4, first floor bedrooms 5 to 8 and the shared bathroom", cap: "The floor plan: kitchen-diner on the lower ground floor, four rooms on each floor above. Rooms 1, 2, 3, 5, 6 and 7 have en-suites; rooms 4 and 8 share the bathroom." },
          { src: "room", alt: "An en-suite bedroom with a double bed, wardrobe and shower room", cap: "A typical en-suite room: double bed, storage, its own shower room. This is what Tier 2 looks like." },
          { src: "kitchen", alt: "Open-plan kitchen with two sinks, two fridge-freezers, dining table and sofa", cap: "The shared kitchen-diner: two sinks, two fridge-freezers, two cookers and a lounge area, sized for eight people." }
        ]},

        { h: "Why it is an HMO, and which planning class", list: [
          "It is an HMO because 8 people from more than one household share a kitchen and a bathroom (the Housing Act 2004 test: 3 or more people, 2 or more households, sharing facilities).",
          "It needs a mandatory HMO licence because it has 5 or more occupants. It holds one for up to 8 people, valid to July 2029. The licence does not transfer: the buyer must apply for their own.",
          "Its planning class is sui generis (a large HMO), because it has 7 or more occupants. A sui generis HMO always needs planning permission; there is no permitted development route.",
          "Its lawful use is secure: planning permission for the 8-person HMO was granted on appeal in 2019 and its conditions were discharged. That is a stronger footing than many HMOs, whose lawful use rests on history alone.",
          "The area is not covered by an Article 4 direction. That means no scarcity premium (new HMOs can still open nearby), but it does not weaken this house, whose use is secured by its own permission.",
          "Lesson: the licence says the house is safe to occupy; the planning permission says the use is lawful. Buyers, solicitors and lenders check both."
        ]},

        { h: "Reading the house before valuing it", list: [
          "Room sizes: 10.2 to 13.1 sqm, before en-suites. Every room is well above the 6.51 sqm legal minimum for one adult and around the 10 sqm-plus a Tier 2 room needs.",
          "Bathrooms: the seller first described 7 en-suites. The floor plan and inspection showed 6 en-suites plus a shared bathroom for the other two rooms. Always check the count against the plan: buyers and lenders will.",
          "Shared space: one large kitchen-diner and lounge of 23.6 sqm, with doubled-up sinks, fridges and cookers for 8 people. Check it against the licence's amenity conditions.",
          "Floor area: the EPC says about 182 sqm; the seller thought about 210 sqm. We use the documented figure, not the estimate.",
          "Tier: Tier 2, settled. It meets Tier 2 in full: mostly en-suite, good-sized rooms, modern finish, professional tenants and management. It is held below Tier 1 by its 2018 conversion and the lack of kitchenette studios, which are the top of this market. Good management keeps it clear of Tier 3."
        ]},

        { h: "How Richard valued it", p: [
          "The value comes from the income, not the bricks. An operating HMO like this is valued as a business: its rent divided by the gross yield that comparable local HMOs actually sold at.",
          "Richard worked out three figures, as every HMO X valuation does:"
        ], table: { head: ["Scenario", "What it means", "Figure"], rows: [
          ["1 · Bricks and mortar", "Sold empty as a family home (before the cost of converting it back)", "£340,000 to £380,000: the floor only"],
          ["2 · Current value, as it is", "Sold as a working HMO with tenants: the recommended basis", "£550,000"],
          ["3 · Optimised", "After any improvements", "Only about £10,000 to £15,000 more: it is already optimised, so sell now"]
        ]}},
        { h: "The evidence behind £550,000", list: [
          "A near-identical HMO X sale in the same town (9 rooms, 7 en-suite, almost the same rent) completed in early 2026 at an 11.37% gross yield.",
          "An 8-room HMO in the same town completed (Land Registry) at 11.60%.",
          "An 8-room near-twin in another town sold at auction at 12.09%: auctions clear at wider yields in exchange for speed and certainty.",
          "Sales from before April 2026 get a +0.50% yield adjustment to bring them up to today's market.",
          "At the time of the valuation the rent was £64,200. £64,200 ÷ 11.67% = £550,000: pitched to sell, not to test the ceiling, and in line with what the seller wanted. Since then the rent roll has risen to £65,400, so the same asking price is now an 11.89% yield: a slightly better deal for the buyer.",
          "An old mortgage valuation of £450,000 from 2021 was ignored: it is a dated lender figure, not a sale price. A lender's valuation and a sale price are different things."
        ]},
        { h: "Is the rent right?", p: [
          "Richard checked the rents against 28 live room adverts in the town. Good en-suite rooms there let at about £700 to £740 a month, premium en-suites at £745 to £775 and kitchenette studios at £775 to £800, all bills included. This house's rooms let at £600 to £725, so the rent is genuine and slightly below the full market. That gives a buyer a little room to grow the rent and supports the value rather than stretching it."
        ]},
        { h: "Why a Committed Sale, not an auction", list: [
          "The closest comparable was a private sale of the same kind of house in the same town, and it sold close to its asking price.",
          "Auction would be quicker and more certain, but the evidence said it would clear lower here (around £531,000), and few Stockport HMOs sell at auction.",
          "Exit Planning was not recommended: the house is already at its best, so waiting 12 to 36 months would not add enough to be worth it.",
          "The seller wanted to sell within 3 to 12 months, which suits a Committed Sale."
        ]},

        { h: "What it returns for different buyers", p: [
          "The same house gives very different returns depending on how it is bought and run. These are illustrative figures to show the method, not advice: lender terms change, so always confirm finance live with a broker, and stamp duty with a tax adviser.",
          "Assumptions: price £550,000; rent £65,400 a year; running costs from the listing (bills, council tax, cleaner, insurance, maintenance reserve); a 9% allowance for empty rooms (over the last two years the house actually collected about 91% of its full rent); stamp duty of about £45,000 at the additional-property rates; about £5,000 of legal and survey costs."
        ], table: { head: ["Buyer", "How they buy and run it", "Yearly profit", "Return on their cash"], rows: [
          ["Cash, self-managing", "Pays cash (about £600,000 all in) and runs it themselves", "About £45,400", "About 7.6%"],
          ["Cash, remote", "Pays cash but lives elsewhere, so uses a full HMO agent at 12% + VAT", "About £36,000", "About 6.0%"],
          ["Mortgage, self-managing", "Borrows 75% (£412,500, interest only at an illustrative 6%); puts in about £200,000 including fees", "About £20,700", "About 10.3%"],
          ["Mortgage, remote", "Same mortgage, plus a full HMO agent", "About £11,200", "About 5.6%"]
        ]}},
        { h: "What the returns table teaches", list: [
          "Borrowing raises the return on the buyer's own cash (10.3% against 7.6%) but adds risk: if rates rise or rents slip, a mortgaged buyer feels it first.",
          "The listing shows 8.76% net with no allowance for empty rooms. The tenancy history shows rooms do sit empty between tenants: always ask for the rent actually collected, not just the full-occupancy figure.",
          "Management is the biggest swing. The current owner pays an unusually low 4% + VAT; a remote buyer paying a full HMO agent at 12% + VAT gives up about £6,300 a year. Ask every buyer how they will run it.",
          "The rent covers the illustrative interest about 2.6 times, which is comfortable. Lenders apply their own stress tests: confirm live with a broker.",
          "This house is priced on its income: a lender valuing it as a house (about £340,000 to £380,000) would down-value it badly. Mortgage buyers need a lender that values on income: see the module \u201cThe right lender for the right HMO\u201d.",
          "A lender lends against its own valuation, not the price. If the lender valued it at £500,000, a 75% loan would be £37,500 smaller and the buyer would need that much more cash. Warn mortgaged buyers early.",
          "Borrow against the rent the house will hold, not a launch premium. Here the rents are settled and slightly below market, so there is no leverage trap.",
          "Tax depends on the buyer: a company buyer can deduct mortgage interest in full; a higher-rate taxpayer buying personally is caught by Section 24. That is a question for their accountant, not us."
        ]},

        { h: "How we checked the compliance bundle", p: [
          "At the valuation stage only the licence and EPC had been seen; everything else was \u201cassumed compliant, evidence required\u201d. During onboarding the seller sent the pack, and every document was read in full, not just filed. This is what the check found:"
        ], table: { head: ["Document", "What we found", "Status"], rows: [
          ["Planning permission", "Granted on appeal in 2019 for an 8-person sui generis HMO, with conditions on cycle storage, parking, boundaries and visibility splays to be met before occupation", "Valid; ask for the council's decision confirming the conditions were discharged"],
          ["HMO licence", "Mandatory licence for up to 8 people, July 2024 to July 2029; conditions include room sizes, local HMO standards, and annual gas, alarm and emergency lighting certificates to the council", "Valid; the buyer must apply for their own"],
          ["Building Regulations", "Final certificate from an approved inspector, 2019, for the 8-bed conversion including the basement", "Valid"],
          ["Gas safety (CP12)", "Checked April 2026 (shown in the fire risk assessment), next due April 2027, but the copy in the pack is a scan that cannot be read", "Partial: ask for a clear copy"],
          ["EICR", "February 2024, satisfactory, no C1, C2, C3 or FI codes; next due 2029. Only a 50% sample was tested and some cables were not visible", "Valid"],
          ["Fire alarm", "Serviced April 2026, satisfactory; six-monthly service was due October 2026", "Overdue: book the service"],
          ["Emergency lighting", "Inspected November 2025, satisfactory; annual test due November 2026. The commissioning date on the form is wrong", "Overdue: book the test"],
          ["PAT", "November 2025: 23 of 24 items passed, a failed extension lead removed; next due November 2026", "Overdue: book the retest"],
          ["Fire risk assessment", "June 2026, communal areas, risk \u201ctolerable\u201d. Nine actions, including fire door gaps, seals and closers on every bedroom door (to be brought up to FD30 standard), extension leads in the kitchen and bedrooms, and a missing fire action notice. It also assumes 16 residents when the licence allows 8", "Actions open: ask for evidence each one is done, and a corrected assessment"],
          ["EPC", "C (69), valid to 2029, 182 sqm. It was done before the final Building Regulations sign-off", "Valid; check it reflects the finished layout"],
          ["Title", "Freehold, title absolute; old rentcharges and covenants from the 1800s and a mortgage to be repaid on completion", "For the buyer's solicitor"],
          ["Tenancies and deposits", "All 8 periodic, working tenants, no arrears, deposits recorded", "Ask for the agreements, deposit certificates and proof tenants had the Information Sheet"],
          ["Insurance and legionella", "Not yet supplied; insurance at £49 a month looks low for an 8-bed HMO", "Not supplied"]
        ]}},
        { h: "What the compliance check teaches", list: [
          "\u201cValid\u201d on a summary sheet is not the same as in date today. Three six-monthly or yearly items fell due while the house was on the market: diary every expiry date.",
          "Read the fire risk assessment, don't just tick that it exists. Its action list is what a buyer's surveyor and the council will ask about first.",
          "Check documents against each other: occupant numbers, en-suite counts and dates should agree across the licence, planning, fire risk assessment and floor plan.",
          "Planning conditions need proof they were met, not just a note saying so.",
          "A gap is not a reason to stop. It is a list of jobs for the seller to finish before exchange, so the buyer's solicitor has nothing to discount."
        ]},

        { h: "The deal for everyone involved", terms: [
          ["The seller", "Sells at £550,000 or more within a few months, with a vetted buyer committed by a deposit. Pays HMO X £400 + VAT onboarding (deducted from the commission on completion) and 2% + VAT commission: £11,000 + VAT at £550,000. Also pays their own solicitor, any mortgage early-repayment charge and tax on the gain. Because the house is owned in a company, the seller and buyer may discuss selling the company instead of the house: that is for their tax advisers and solicitors, not us."],
          ["The buyer", "Gets a fully let, licensed, compliant Tier 2 HMO with a documented rent roll. Passes AML, ID and proof-of-funds checks, names a solicitor, pays a £3,500 reservation deposit (credited to the price on exchange) and has 56 days to exchange. Pays stamp duty, legal, survey and lender costs, and must apply for a new HMO licence on completion."],
          ["The tenants", "Stay in their rooms. Their tenancies (assured periodic tenancies since 1 May 2026) and protected deposits transfer to the new owner, who must write to them with their new landlord's details."],
          ["The managing agent", "May be kept on by the buyer or replaced. A buyer should read the management agreement and its notice terms."],
          ["The lender", "Values the house on its own basis and may lend on a lower figure than the price. Wants the planning permission, licence and compliance pack."],
          ["The solicitors", "Check the title, planning, licence, tenancies, deposits and compliance pack, and raise enquiries. A complete pack means fewer enquiries and a faster exchange."],
          ["The council", "Licenses the new owner after a fresh application and fit-and-proper check."],
          ["HMO X", "Richard valued it and set the route; onboarding gathered the pack and booked the photos and floor plan; the sales broker matches and qualifies buyers and negotiates; sales progression takes the sale from acceptance to completion."]
        ]},

        { h: "What a sales broker asks the seller", list: [
          "Why are you selling, and by when? Is there a mortgage, and when does any early-repayment charge end?",
          "Who owns it: you personally or a company? Would you consider selling the company?",
          "How many rooms, and how many truly have their own en-suite? Do you have a measured floor plan?",
          "What does each room let for, when did each tenant move in, and are any rooms empty or in arrears?",
          "Are bills included? What are the real running costs over the last 12 months?",
          "Who manages it, on what fee, and what is the notice period?",
          "What is the planning position: permission, an LDC, or long use? Is it in an Article 4 area?",
          "Is the licence in date, for how many people, and with what conditions?",
          "Can you send the gas, electrical, fire alarm, emergency lighting, fire risk assessment, PAT, EPC and Building Regulations certificates now?",
          "Are the deposits protected, and have tenants had the Renters' Rights Act Information Sheet?",
          "Any building work, disputes, council notices or insurance claims we should know about?",
          "What price do you have in mind, and what would you accept for speed?"
        ]},

        { h: "What buyers ask, and how we answer", terms: [
          ["Is the rent real?", "Yes: room-by-room rents and tenancy dates are in the pack, and the rents sit slightly below the local market."],
          ["What are the true running costs?", "The listing shows them line by line. Remind remote buyers to add a full agent's fee and an allowance for empty rooms."],
          ["Is it lawful as an 8-person HMO?", "Yes: planning permission was granted on appeal in 2019 with conditions discharged, and the licence covers 8 people to July 2029."],
          ["Will the licence transfer?", "No licence transfers. The buyer applies for a new one on completion; the pack makes that straightforward."],
          ["Is it in an Article 4 area?", "No. That means no scarcity premium, but its own permission protects its use."],
          ["What will a lender value it at?", "We can't say: lenders value on their own basis. We share the comparables and the pack, and refer to a specialist broker such as VIBE Finance. Confirm live with a broker."],
          ["Can the rent go up?", "A little, towards the local market, using a Section 13 notice once a year with two months' notice. Don't buy it counting on big rises."],
          ["Why should I pay £550,000?", "Because near-identical local HMOs sold at 11.37% to 11.60%, and this one is offered at 11.89% on today's rent. Show the evidence; never pressure."],
          ["How does the Committed Sale work?", "Offer, AML and proof of funds, a £3,500 reservation deposit credited on exchange, then 56 days to exchange."],
          ["Can I see it?", "Yes, by arranged viewing, with notice for the tenants. Treat their rooms as their homes."]
        ]},

        { h: "What to take from this case", list: [
          "The HMO test, the licence and the planning class are three separate questions. Answer all three.",
          "Check every claim against a document: the en-suite count, the floor area and the rent.",
          "Value the income with completed local sales, and keep old mortgage figures and asking prices out of it.",
          "The same house can return 5.6% or 10.3% on the buyer's cash depending on how they fund and run it. Ask how they will fund and run it.",
          "A complete compliance pack protects the price and speeds up the sale."
        ]}
      ],
      confirm: "This listing is live. The fire alarm service, emergency lighting test and PAT retest fell due in October and November 2026, and the fire risk assessment actions are not yet signed off. Update the compliance table once the seller sends the new certificates.",
      questions: [
        { q: "Why does this house need a mandatory HMO licence?", o: ["It has 5 or more occupants from 2 or more households", "It is in an Article 4 area", "It has more than 6 bathrooms", "It is owned by a company"], a: 0, why: "Mandatory licensing applies at 5+ people in 2+ households." },
        { q: "What planning class is an 8-person HMO?", o: ["Sui generis", "C4", "C3", "C2"], a: 0, why: "7 or more occupants is a large HMO, sui generis, which always needs planning permission." },
        { q: "How is this house's lawful use secured?", o: ["Planning permission granted on appeal in 2019, conditions discharged", "Its HMO licence", "Its EPC", "Permitted development"], a: 0, why: "A licence is not planning; the permission is what makes the use lawful." },
        { q: "The seller said 7 en-suites. What did the floor plan show?", o: ["6 en-suites and a shared bathroom", "8 en-suites", "7 en-suites", "No en-suites"], a: 0, why: "Always check claims against the documents." },
        { q: "At £64,200 rent and an 11.67% yield, what is the value?", o: ["£550,000", "£749,000", "£450,000", "£640,000"], a: 0, why: "£64,200 ÷ 0.1167 ≈ £550,000." },
        { q: "Why was the £450,000 mortgage valuation from 2021 not used?", o: ["It is a dated lender figure, not a sale price", "It was too high", "Lenders' figures are always right", "It was for a different house"], a: 0, why: "Keep finance figures separate from asking and sold prices." },
        { q: "Why was a Committed Sale recommended over auction?", o: ["Private sales of similar local HMOs cleared higher; auction would likely sell lower here", "Auctions don't sell HMOs", "The seller wanted the lowest fee", "Auctions need vacant houses"], a: 0, why: "Auction trades price for speed and certainty; local evidence favoured private treaty." },
        { q: "A remote cash buyer will use a full HMO agent. What happens to their return?", o: ["It falls, because full management costs more than the current 4% fee", "It rises", "It stays the same", "Management doesn't affect returns"], a: 0, why: "About 7.6% self-managed against about 6.0% with a full agent in the illustration." },
        { q: "A lender values the house at £500,000 instead of £550,000. What does a 75% buyer need?", o: ["About £37,500 more cash", "Nothing extra", "A new survey only", "A smaller deposit"], a: 0, why: "Lenders lend against their own valuation, not the price." },
        { q: "What happens to the tenants when the house sells?", o: ["They stay; tenancies and deposits transfer to the new owner", "They must leave before completion", "Their rents reset to market", "They sign fixed-term ASTs"], a: 0, why: "Assured periodic tenancies carry on under the new landlord." }
      ]
    }
  ]
};
