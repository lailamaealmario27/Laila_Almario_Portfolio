/*
 * The case studies behind Selected work and Print production.
 *
 * This is the file to edit. Each entry keys off a work panel's id, so a panel without
 * an entry simply has no case study and nothing breaks.
 *
 * EVERY SECTION CARRIES A `basis`, AND THAT IS THE POINT OF THE FILE:
 *
 *   'verified'  Supported by the work itself, its own artwork, the project files, or
 *               the scope-of-work record. Safe to state plainly.
 *   'analysis'  A reading of the finished piece -- composition, hierarchy, format,
 *               what the design appears built to do. Honest inference, not fact about
 *               what anyone intended.
 *   'draft'     Something only Laila can confirm: her actual intent, her process on
 *               the day, what she found hard, what she took from it, how it performed.
 *               Rendered with a visible marker and listed in
 *               PORTFOLIO_CONTENT_REVIEW.md for her to approve, correct, or cut.
 *
 * Nothing here invents a client, a metric, a piece of feedback or a result. Where a
 * section would need one of those to be worth writing, the section is absent.
 */

export const BASIS_LABEL = {
  verified: 'From the work and project files',
  analysis: 'Reading of the finished piece',
  draft: 'Draft — needs confirming before this goes live'
};

export const CASE_STUDIES = {
  /* ------------------------------------------------------------------ pubmats */
  design: {
    title: 'Campaign design',
    kind: 'Publication materials',
    brands: 'Sinocare · K-PICK',
    platform: 'Facebook and TikTok feeds',
    scope: 'Seven pieces',
    lead: 'Seven feed pieces that each do a different job: two awareness dates, a ' +
          'platform sale, a clinical event, a seasonal greeting, a trust post, and a ' +
          'seasonal hook.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Seven social publication materials produced for feed placement. Six carry ' +
        'Sinocare branding; the BER-months piece carries K-PICK.',
        'They are not variations on one campaign. Earth Day and World Diabetes Day ' +
        'are calendar awareness posts. The Birthday Sale is co-branded with Lazada ' +
        'and carries a discount. The PSD Advanced Diabetes Workshop piece is an event ' +
        'announcement aimed at clinicians. The Christmas piece is a greeting built ' +
        'around team photographs. The proof-of-transactions piece is social proof ' +
        'with a shop button on it.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'Each piece is built for a different ask, and that shows in how much work the ' +
        'image is doing. The awareness dates carry no price and no product claim — ' +
        'they buy presence on a day the audience is already thinking about the topic. ' +
        'The Birthday Sale is the only piece with a number on it, and that number is ' +
        'the largest element after the headline.',
        'The proof-of-transactions piece is the most commercially direct: a real chat ' +
        'thread as evidence, then a button. It is answering the objection "does this ' +
        'seller actually deliver" rather than describing a product.'
      ] },
      { id: 'audience', title: 'Target audience', basis: 'analysis', body: [
        'The split is visible in the design language. The consumer pieces use ' +
        'illustration, a mascot, bright seasonal colour and very short copy — built ' +
        'to be understood while scrolling.',
        'The PSD workshop piece is the exception and is addressed to a professional ' +
        'audience: it leads with the society seal and the full workshop title, carries ' +
        'a specific venue and month, and treats the devices as supporting detail ' +
        'rather than as the subject. The register changes because the reader does.'
      ] },
      { id: 'strategy', title: 'Content strategy', basis: 'analysis', body: [
        'Across the set the hierarchy is consistent: one headline that survives at ' +
        'thumbnail size, the product or the date underneath it, brand mark small and ' +
        'top-aligned. On the Birthday Sale the glucometers show live readings rather ' +
        'than blank screens, which makes the product read as in-use instead of as ' +
        'packshot.',
        'The BER-months piece is the sharpest piece of local targeting in the set. It ' +
        'uses a calendar page turning to 1 September and a Santa hat — a Philippine ' +
        'convention the audience recognises instantly and which needs no explaining ' +
        'copy at all.',
        'Only one of the seven carries a call to action. The rest are presence, not ' +
        'conversion, and the design does not pretend otherwise.'
      ] },
      { id: 'decisions', title: 'Design decisions', basis: 'analysis', body: [
        'Colour is doing categorisation work. Sinocare red anchors the clinical and ' +
        'seasonal pieces; the sale breaks to magenta, which separates a promotion from ' +
        'the brand’s standard voice; World Diabetes Day uses the blue circle that ' +
        'belongs to that campaign rather than to the brand.',
        'Type is weighted hard — heavy condensed caps for the headline, everything ' +
        'else dropped well back. On a feed card that is what keeps the message legible ' +
        'when the image is a few centimetres wide.',
        'The proof-of-transactions piece is composed around a phone screenshot held at ' +
        'an angle, which signals authenticity in a way a clean graphic would not. The ' +
        'shop button is the only hard-edged rectangle on the canvas.'
      ] },
      { id: 'constraints', title: 'Constraints the work had to respect', basis: 'verified', body: [
        'Medical-device content carries language rules that are legal exposure rather ' +
        'than house style. In the K-PICK scope these are explicit: the company may be ' +
        'described only as an FDA-licensed distributor with registration in process, ' +
        'never as "FDA-registered" or "FDA-approved"; no clinical outcome claims ' +
        'without published data; no competitor comparisons; and no pricing at all in ' +
        'client-facing content.',
        'That last rule is why so few of these pieces carry a number, and it is worth ' +
        'reading the set with it in mind: the work is designed to sell without being ' +
        'allowed to quote a price.'
      ] },
      { id: 'process', title: 'Creative process', basis: 'draft', body: [
        'The scope-of-work record establishes that the role covers the content ' +
        'calendar, the brief, the copy, the design and the export to platform ' +
        'specification — so the pipeline from plan to published file sits with one ' +
        'person.',
        'What it does not record is how a piece like the BER-months hook actually ' +
        'arrived: whether the calendar idea came from a reference hunt, a brief, or a ' +
        'seasonal plan set weeks earlier. Worth describing in your own words.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that a restriction can be a creative brief. ' +
        'Being unable to publish a price or a clinical claim pushes the work toward ' +
        'recognisable hooks, social proof and calendar relevance — which is what this ' +
        'set actually does.',
        'Also worth confirming: whether the professional-audience piece taught you ' +
        'anything transferable about writing for clinicians versus consumers.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'The Christmas and proof-of-transactions pieces carry more small text than the ' +
        'others. At feed size the secondary lines are close to the limit of what is ' +
        'readable on a phone; both would survive losing a line.',
        'The set has no shared end-card or fixed brand corner. A light, consistent ' +
        'framing device would make seven separate posts read as one brand without ' +
        'flattening the differences between them.'
      ] }
    ]
  },

  /* -------------------------------------------------------------------- video */
  video: {
    title: 'Short-form video',
    kind: 'Vertical video',
    brands: 'Sinocare · lifestyle',
    platform: 'TikTok and Facebook, 9:16',
    scope: 'Seven clips, 17–58 seconds',
    lead: 'Seven vertical clips covering a device tutorial, event coverage, a ' +
          'talking-head explainer, product promotion and two lifestyle pieces.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Seven clips, all 9:16, between 17 and 58 seconds, shot and edited for TikTok ' +
        'and Facebook. The scope-of-work record places filming, pacing, captioning, ' +
        'overlays, music selection and the CapCut edit inside the role.',
        'They are different formats, not one series: a captioned device tutorial, ' +
        'on-site coverage of a diabetes workshop, a talking-head piece on everyday ' +
        'habits, a product promotion, a live-selling invite, and two lifestyle clips.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'The tutorial is the clearest case of content doing after-sales work: it walks ' +
        'through setting a blood-pressure monitor step by step, which is the question ' +
        'a customer asks after buying rather than before.',
        'The workshop clip is credibility content — it shows the brand present at a ' +
        'clinical event rather than making a claim about the brand.',
        'The live-selling invite exists to move viewers to a scheduled session, which ' +
        'is the only clip in the set with a time-bound ask.'
      ] },
      { id: 'audience', title: 'Target audience', basis: 'analysis', body: [
        'The tutorial assumes someone holding the device and slightly stuck — the ' +
        'captions name buttons rather than benefits, and the hands stay in frame ' +
        'throughout.',
        'The talking-head clip switches to Taglish and to everyday framing: stairs, ' +
        'stretching, a gift to yourself. That is a general consumer register, not a ' +
        'patient-education one, and the language choice does more audience targeting ' +
        'than any visual in the clip.'
      ] },
      { id: 'breakdown', title: 'Structure: hook → message → support → CTA', basis: 'analysis', body: [
        'Hook — the tutorial opens on the device already in hand with a caption ' +
        'mid-instruction. There is no title card and no brand intro; the clip starts ' +
        'inside the task, which is what stops a scroll.',
        'Main message — one operation per screen, numbered as steps, so the viewer ' +
        'always knows where they are in the sequence.',
        'Supporting visuals — the shot stays locked on the screen and the thumb. ' +
        'Nothing cuts away, because the thing being explained is small and the viewer ' +
        'needs to see which button is pressed.',
        'CTA — the tutorial ends on the completed state rather than a hard ask. The ' +
        'live-selling invite is the clip that carries the explicit call, which is the ' +
        'right division of labour between the two.'
      ] },
      { id: 'decisions', title: 'Editing decisions', basis: 'analysis', body: [
        'Burned-in captions throughout. Vertical video is watched muted by default, so ' +
        'the captions are the soundtrack; they also carry the step numbers, which ' +
        'means the instruction survives with the sound off.',
        'Pacing differs by format and sensibly so. The tutorial holds shots long ' +
        'enough to read a small LCD. The lifestyle clips cut on action and run short ' +
        'captions of two or three words.',
        'The event clip is assembled from handheld coverage — certificate, stage, ' +
        'slides, audience — which reads as documentation rather than as a produced ' +
        'promo, and is more convincing for it.'
      ] },
      { id: 'constraints', title: 'Constraints', basis: 'verified', body: [
        'Shot on location around live events and real devices rather than in a studio, ' +
        'so lighting and framing are what the room allowed.',
        'The same medical-device language rules apply to video as to still content: no ' +
        'clinical outcome claims, no pricing, no competitor comparison. The tutorial ' +
        'works around this by demonstrating operation rather than asserting benefit.'
      ] },
      { id: 'process', title: 'Creative process', basis: 'draft', body: [
        'Scripting, shooting, editing in CapCut and exporting to platform ' +
        'specification are all recorded as part of the role. The order you work in — ' +
        'whether the captions are written before the shoot or cut to the footage after ' +
        '— is not, and it is the part an interviewer will ask about.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that the tutorial format taught you to ' +
        'design for a muted, one-handed viewer — captions carrying the instruction, ' +
        'shots held long enough to read a device screen.',
        'Also worth confirming: whether editing event footage on the same day it was ' +
        'shot changed how you cover an event in the first place.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'The two lifestyle clips carry no brand mark at all. If they are meant to work ' +
        'commercially, a light end-card would let them do so without changing their ' +
        'tone; if they are personal, they could be separated from the brand set.',
        'The longest clip runs 58 seconds with its strongest visual past the halfway ' +
        'point. A tighter open, or a cut-down second version, would give the same ' +
        'material a better chance in-feed.'
      ] }
    ]
  },

  /* ---------------------------------------------------------------- catalogue */
  catalogue: {
    title: 'KOKOLOCK product catalogue',
    kind: 'Product catalogue',
    brands: 'KOKOLOCK, for K-PICK Trading Corp.',
    platform: 'KakaoTalk distribution, A4-proportioned pages',
    scope: '32 pages, two product lines',
    lead: 'A 32-page catalogue covering smart door locks and safety vaults, built as ' +
          'single-page units for messaging-app distribution.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Thirty-two pages produced for K-PICK Trading Corp. under the KOKOLOCK brand. ' +
        'Page one is a cover carrying the EverNet, Solity and Samsung partner marks; ' +
        'pages two to sixteen cover smart door locks for regular, sliding and glass ' +
        'doors; pages seventeen to thirty-two cover the safety vault range.',
        'Every page carries the company contact block — phone, email, website — in the ' +
        'footer, and the door-lock pages carry a price and a free-installation offer.',
        'The scope-of-work record places the door lock and vault channel on KakaoTalk ' +
        'inside the role as a standing duty, which is the distribution this artwork is ' +
        'shaped for.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'This is a sales tool, not a brochure. Each page is self-contained: brand ' +
        'mark, model name, door type, feature list, what is in the box, price, offer, ' +
        'contact. A single page can be forwarded on its own and still answer a ' +
        'customer’s question without the other thirty-one.',
        'That is a direct consequence of the channel. A catalogue sent through a ' +
        'messaging app is read one image at a time, often forwarded onward, so the ' +
        'page rather than the document is the real unit of design.'
      ] },
      { id: 'audience', title: 'Target audience', basis: 'analysis', body: [
        'The structure assumes a buyer comparing models on specification and price ' +
        'rather than browsing. Feature lists are short, parallel and in the same order ' +
        'on every page, which is what makes two models comparable at a glance.',
        'The vault pages shift register: certification marks, dimension diagrams, ' +
        'fire-resistance and drop-test results. That is a buyer who needs reassurance ' +
        'about whether the product performs under stress, which is a different ' +
        'purchase anxiety from the door-lock buyer’s.'
      ] },
      { id: 'strategy', title: 'Content strategy', basis: 'analysis', body: [
        'The template is strict and the product photography is what changes. Holding ' +
        'the layout constant across thirty-two pages does two things: it makes the ' +
        'range feel like one catalogue rather than a folder of flyers, and it lets a ' +
        'reader learn the layout once and then read quickly.',
        'The cover leads with the partner brands — EverNet, Solity, Samsung — before ' +
        'any product. For a distributor, recognised manufacturer names are the ' +
        'credibility the house brand does not yet have.',
        'Door type is called out on every lock page. It is the first thing that ' +
        'disqualifies a product for a given customer, so putting it directly under the ' +
        'model name saves the reader from reading a page that cannot apply to them.'
      ] },
      { id: 'decisions', title: 'Design decisions', basis: 'analysis', body: [
        'Navy and orange throughout: navy for structure and specification, orange ' +
        'reserved almost entirely for price and offer. Colour is being used as a ' +
        'wayfinding device, so a reader scanning for cost finds it without reading.',
        'The product sits left at close to full page height, with text ranged right. ' +
        'At the size these are viewed in a chat thread, a large product silhouette is ' +
        'what identifies the page before any type is legible.',
        'The price is set in the heaviest type on the page, inside a rounded block ' +
        'that separates it from the specification list. It is unambiguous and it is ' +
        'the last thing the eye lands on.'
      ] },
      { id: 'challenges', title: 'Challenges', basis: 'analysis', body: [
        'The real constraint is density. These pages carry a feature list, an ' +
        'inclusions list, a price, an offer, a partner mark and a full contact block ' +
        'without becoming unreadable — on vault pages, dimension diagrams and ' +
        'certification marks as well.',
        'The method is consistent: one idea per horizontal band, generous spacing ' +
        'between bands, and no more than two type weights in any one band.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that designing for a messaging app rather ' +
        'than for print changes the unit of design from the spread to the single page.',
        'Also worth confirming: how the template was arrived at, and whether it was ' +
        'built once and populated, or converged on after several pages.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'Prices printed into the artwork date the whole catalogue the moment they ' +
        'change, and thirty-two pages have to be reissued to correct one figure. ' +
        'Keeping price on a separate final page, or in the accompanying message, would ' +
        'make the set far cheaper to maintain.',
        'There is no index or section divider between the lock and vault ranges. In a ' +
        'chat thread that is the only navigation a reader has.'
      ] }
    ]
  },

  /* ---------------------------------------------------------------- dashboard */
  /* Keyed off `data-case` on the spotlight figure in the social panel rather than off
     a panel id, because this is one product inside Content operations rather than a
     category of its own. The key stays `dashboard` so the existing trigger, the
     spotlight figure and any link to it keep working.

     🔴 EVERY FEATURE BELOW WAS CHECKED AGAINST THE RUNNING PROJECT, not against the
     brief for it. The source is `C:\Users\User\LEILA CLAUDE\Hub` (the Flask app, its
     own READMEs and its test suites), `Bots\` (the two assistants) and `Brain\OPEN.md`
     (the project's own outstanding list). Each feature carries `status`:

       'live'      the code path exists and is exercised by its own tests or by daily use
       'building'  built and tested, but blocked on a credential, an approval or an
                   install that has not happened — so it does NOT work end to end today
       'planned'   named in the brief, not built, or not possible on this account type

     Nothing is marked 'live' on the strength of a UI control existing. Where a platform
     connection, an automatic publish or a live analytics read cannot be shown to work,
     it is 'building' and the card says what is missing. */
  dashboard: {
    title: 'K-PICK Marketing & Operations Dashboard',
    kind: 'Internal product — marketing operations',
    brands: 'K-PICK Trading Corp.',
    platform: 'Internal web application, office network',
    scope: 'Eighteen sections in nine groups',
    lead: 'The workspace our marketing work runs through: monthly planning, content ' +
          'production and review, team assignments, ERP-linked product records, the ' +
          'customer conversations, and the reporting that closes the day.',
    sections: [
      /* ------------------------------------------------------------ 1. summary */
      { id: 'summary', title: 'Summary', basis: 'verified', body: [
        'The K-PICK Marketing & Operations Dashboard is a single internal workspace ' +
        'for planning marketing activity, managing content production, coordinating ' +
        'team tasks, answering customers, monitoring connected business data and ' +
        'preparing reports. It runs on the office network and is used by our ' +
        'marketing team.',
        'It began as a multimedia dashboard — a calendar, a task list and a few ' +
        'counters. It now covers nine areas of the work: Overview, Marketing, ' +
        'E-commerce, Social Media, Content Creation, SEO Management, ' +
        'Communities & Leads, Team, and the 3D Showroom. Two desktop assistants, ' +
        'Kaia and Kibo, sit alongside it, and a second read-only page summarises the ' +
        'output for readers who do not work inside it.',
        'Access is granted per section, per tab, per action and per record, so each ' +
        'member sees the part of the workspace they work in and nothing else.'
      ] },

      /* ----------------------------------------------- 2. problem and purpose */
      { id: 'objective', title: 'Problem and purpose', basis: 'verified', body: [
        'Our marketing work was spread across spreadsheets, chat threads, a Notion ' +
        'calendar and the company ERP. Answering an ordinary question — what is due ' +
        'today, which products need promotion, what is still waiting for my approval ' +
        '— meant opening four places and reconciling them by hand.',
        'I built this to put those answers in one place and to make the review step ' +
        'explicit. Content now has a state that everyone can see: planned, in ' +
        'progress, for approval, approved, needs revision, published. Nothing ' +
        'advances because someone remembered to mention it.',
        'The second purpose is reporting. The day used to end with writing up what ' +
        'had happened. The dashboard already holds the records — submissions, ' +
        'approvals, publications — so the report is assembled from them and I review ' +
        'and send it rather than compose it.'
      ] },

      /* ------------------------------------------------------------ 3. my role */
      { id: 'role', title: 'My role', basis: 'verified', body: [
        'I specified and directed the dashboard and I operate it day to day. The ' +
        'project files record this directly: the structure of the navigation, the ' +
        'six content states, the per-member permission model, the read-only rule on ' +
        'ERP data and the shape of the daily report are all written down as my ' +
        'instructions, and the code carries them as comments next to the lines that ' +
        'implement them.',
        'The build is AI-assisted. I work in my own project workspace with Claude ' +
        'Code: I set the requirement and the constraints, review what comes back ' +
        'against the real data, and decide what ships. The engineering judgement ' +
        'calls that I made are visible in the result — one sidebar row with internal ' +
        'tabs instead of eighteen rows, a workflow state stored locally rather than ' +
        'migrating live Notion rows, and a missing number rendered as “not ' +
        'available” rather than as zero.',
        'Two of those calls were to take something off the screen rather than add to ' +
        'it. The discount-approval queue and the content planner were both removed ' +
        'from the menu in November on my instruction, and in the same month the ' +
        'opening screen was cut back to four numbers and two lists with everything ' +
        'else behind a control. None of it was deleted. Deciding what a workspace ' +
        'stops showing you is the part of this I was least prepared for and now ' +
        'rate most highly.',
        'I also run the operations side: the monthly plan, the assignments, the ' +
        'reviews and approvals, the product and listing records, the customer ' +
        'replies, and the reporting that goes out.'
      ] },

      /* -------------------------------------------------- 4. the feature groups */
      { id: 'features', title: 'What the sections do', basis: 'verified',
        body: [
          'Nine groups and eighteen sections, sixteen of them reachable from the ' +
          'menu, plus the pieces that sit alongside them. Each card below says what ' +
          'the part is for and whether it works today. “In development” means the ' +
          'code is built and tested but something outside the dashboard — a platform ' +
          'permission, a credential, an install — has not happened yet, so it does ' +
          'not work end to end. I would rather say that than imply otherwise.'
        ],
        items: [
          { name: 'Overview', status: 'live', body:
            'The screen the day opens on, cut back in November to four numbers and ' +
            'two lists — products needing action, open tasks, chats waiting from the ' +
            'customer inbox, leads to follow up, what to do first today, and the ' +
            'upcoming posts — with everything else behind a “show everything” ' +
            'control rather than removed. It answers what to pick up next, and ' +
            'deliberately shows nothing that would not change in the next hour.' },

          { name: 'Marketing — products, damaged stock, script generator',
            status: 'live', body:
            'Product records built from the company ERP: details, pictures, stock ' +
            'and expiry, per-platform listing prices, categories, a margin and ' +
            'discount calculator, and dated promotion remarks so the team can see ' +
            'which products need a push. Cost and margin figures are a separate ' +
            'permission from viewing the product. Alongside them is a register for ' +
            'physically damaged stock where one record is one physical batch rather ' +
            'than one product, because two crates of the same item arrive damaged on ' +
            'different days in different condition: a blank selling price means ' +
            'nobody has priced it and stays distinct from a deliberate zero all the ' +
            'way to disk, a partial release does not close the record, and the ' +
            'module contains no delete function at all. The discount-approval queue ' +
            'and the button that filed requests into it were both taken off the ' +
            'interface in November — neither was deleted, and restoring either is ' +
            'removing one styling class — so this card no longer claims that ' +
            'workflow as a working step.' },

          { name: 'E-commerce — ERP-linked shop data', status: 'live', body:
            'Ten tabs reading one feed from the company ERP: stock and fulfilment ' +
            'alerts, sales, listings, campaign ideas and results, platform ad and ' +
            'promotion records, shop health and creator activity. It is ERP-recorded ' +
            'data read over the office network, not a live connection to Shopee, ' +
            'Lazada or TikTok Shop — and it is strictly read-only. There is no ' +
            'control anywhere in the section that could change a price, a stock ' +
            'level, a listing or an order, and a test fails the build if one is ever ' +
            'added.' },

          { name: 'Social media — accounts, publishing queue, post analytics',
            status: 'live', body:
            'Three accounts are connected, and each record carries the timestamp of ' +
            'the last live read that confirmed it against the platform, because ' +
            'nothing here is marked connected on the strength of a stored token. Six ' +
            'posts have been published to two brand Pages from the dashboard, each ' +
            'carrying the platform’s own post id and link and a one-use key, so one ' +
            'click can only ever be one post. Fourteen published posts on those ' +
            'Pages are tracked for performance — reach, views, likes, comments and ' +
            'clicks, ninety-six snapshots so far, each one read back from the ' +
            'platform on a schedule rather than typed in. Publishing to Instagram is ' +
            'not available through the connection we hold, the third brand Page ' +
            'waits on its account holder, and no TikTok account is connected.' },

          { name: 'Customer inbox — Messenger answered inside the workspace',
            status: 'live', body:
            'Its own section rather than a tab of Social media, so the person who ' +
            'answers customers can be given it and nothing else — no posts, no ' +
            'connected accounts, no products, no prices. Replying to a customer is ' +
            'its own permission, separate from publishing, for exactly that reason. ' +
            'Both connected Pages’ conversations arrive in one list with the thread ' +
            'on the right and a composer that takes a pasted screenshot or a file. ' +
            'The reply window is handled as the platform actually imposes it rather ' +
            'than as one would like: inside a day a reply is ordinary, between a day ' +
            'and a week it needs a permission the app does not yet hold and the page ' +
            'says so instead of failing quietly, and past a week the composer is ' +
            'hidden entirely and the page hands off rather than pretending a send ' +
            'will work. An uncertain send is never retried, every reply carries a ' +
            'one-use identifier, and the audit log records who replied in which ' +
            'conversation and never the text.' },

          { name: 'Content Creation — calendar, Content Studio, analytics',
            status: 'live', body:
            'The monthly calendar and the Content Studio are two views of the same ' +
            'record, so planning and production never drift apart. The workflow is ' +
            'the part I care most about: assignment, submission deadline, submitted ' +
            'files, revision comments, who approved it and when, and — per platform ' +
            '— the live link and the real publication date. Submitted, approved and ' +
            'published are kept as three separate facts, because they are. Post ' +
            'metrics are recorded against the content, and the page says where each ' +
            'number came from: TikTok counts can be read from a public post link, ' +
            'Facebook figures are now read from the platform for a post the ' +
            'dashboard published or that was linked to it by its own address, and ' +
            'Instagram figures are still entered by hand.' },

          { name: 'SEO Management', status: 'live', body:
            'Ten tabs for keeping marketplace listings accurate and consistent: ' +
            'product-title, category, description and thumbnail checks, keyword and ' +
            'search-position tracking, an optimiser, a modification log and daily ' +
            'reports. Sales and order figures now arrive with the ERP sync; ' +
            'per-listing traffic — impressions, clicks, visitors, conversion — is ' +
            'not in the ERP at all and is still a manual upload, and the section ' +
            'says on its own banner how old its data is rather than presenting the ' +
            'last real figures as current. Every change is logged with what it was ' +
            'before.' },

          { name: 'Communities & Leads', status: 'live', body:
            'Three lead registers — healthcare professionals met at PhilMed Expo, ' +
            'the peptide seller community, and 321 aesthetic clinics across Metro ' +
            'Manila — with tiers, owners, contact state, follow-ups and a per-lead ' +
            'order history. The clinic register prints its own failed catalogue ' +
            'check on its overview rather than tidying it into a clean list, a ' +
            'refresh may never overwrite a status, an owner, a date or a note, and ' +
            're-importing reads a file on disk rather than crawling anything. A ' +
            'call-script helper drafts a follow-up from the lead’s own details.' },

          { name: 'Team — assignments, requests, logs and reports', status: 'live',
            body:
            'Task assignment, a requests-and-notes board with attachments and ' +
            'notifications, daily logs, and the monthly summary. Permissions are per ' +
            'section, per tab, per action and per record scope: twelve actions — ' +
            'including “reply to a customer”, which exists on its own precisely so ' +
            'the person who answers customers is not thereby allowed to post in a ' +
            'brand’s name — and four record scopes, with the tightest as the ' +
            'default. The per-tab gate is enforced on the server rather than in the ' +
            'menu, so somebody narrowed to one tab cannot reach another tab’s data ' +
            'through its own address. A path matching no rule resolves to ' +
            'unclassified and is denied rather than allowed, and a test walks the ' +
            'application’s own route table and fails the build if any of its 276 ' +
            'routes is unaccounted for — so a new route is a failing test rather ' +
            'than a quiet hole. Assignment on the shared task board was added ' +
            'without touching that board: it has no assignee field and this did not ' +
            'add one, so the assignment lives in the workspace’s own store under the ' +
            'same record identifier and is joined on when the page is read. One ' +
            'function both fills the dropdown and validates the save, read-only ' +
            'accounts are never assignable because assigning work to someone who ' +
            'cannot mark it done is a dead end, and unassigned is the default three ' +
            'separate ways, because a dropdown that remembers the last person is ' +
            'exactly how work lands quietly on the wrong one.' },

          { name: '3D Showroom — the product range as a catalogue', status: 'live',
            body:
            'A browsable catalogue of the whole 3D product range, sitting over the ' +
            'three interactive viewers described in their own case study and not ' +
            'modifying them — the page drives them through control hooks they ' +
            'already had. 286 products across the needle and syringe, surgical ' +
            'access, and lock and vault ranges, each with a status and a ' +
            'description; 283 are ready and three are held back because they are ' +
            'combinations the source catalogue does not contain. A person gets their ' +
            'own favourites and recently-viewed list, and the usage tab reports how ' +
            'long a product was actually looked at rather than how often a page was ' +
            'opened — counted in one-second ticks while the page is visible and ' +
            'someone is still touching it, against the server’s clock, so a session ' +
            'can never be credited with more time than it existed. Products can only ' +
            'arrive by re-reading the viewers: there is no way to add one by hand, ' +
            'and no field anywhere that could hold a web address or a script.' },

          { name: 'Content planner — the three brand calendars', status: 'building',
            body:
            'A longer-range planner holding a campaign roadmap, an advance shooting ' +
            'schedule, a hook generator, a content bank and per-brand targets across ' +
            'the medical, e-commerce and Kokolock calendars, with the rule that the ' +
            'medical account does not sell enforced inside it rather than remembered. ' +
            'Its pages, routes, grants and records are intact and its items are all ' +
            'still at the first of its stages. I took it off the menu in November ' +
            'and nothing has been decided about whether it comes back, so it would ' +
            'be dishonest to show it as part of the working week.' },

          { name: 'The briefing page — a read-only view for readers outside the ' +
                  'workspace', status: 'live', body:
            'A second, separate page for the readers who need to see what came out ' +
            'of the workspace without working inside it. It is laid out as a feed of ' +
            'the brands’ real published posts, each opening to its full caption, ' +
            'photo carousel and reaction counts, with panels alongside for the lead ' +
            'registers, the 3D catalogue, the content pipeline and the inbox, and a ' +
            'column of what is in progress and what is overdue. It rebuilds itself ' +
            'from source whenever the page is more than half an hour old, because ' +
            'the platform’s picture links expire within days. The interface switches ' +
            'between English and Korean — labels, dates, panels and buttons — while ' +
            'the content itself stays exactly as it was written, because a caption ' +
            'is the thing that was published and translating it would make the page ' +
            'show something that was never posted. Completed work is drawn from ' +
            'signed records only, on the same evidence levels the daily report uses, ' +
            'so nothing reaches the page that somebody did not demonstrably do. ' +
            'Reach is a fixed list of four accounts rather than a permission grant: ' +
            'this page sits outside the workspace’s access model altogether.' },

          { name: 'Kaia — my assistant', status: 'live', body:
            'A desktop assistant on my own machine, also reachable on Telegram. I ' +
            'talk to it in English or Tagalog: it answers questions about the ' +
            'dashboard’s own data, keeps reminders, runs service and test checks, ' +
            'helps with writing, and records what I did so the evening report is ' +
            'already drafted. Its reasoning runs as a separate headless session per ' +
            'conversation, and the shape of that is the safety design: the only ' +
            'tools it is given are read, search and file-match, so there is no path ' +
            'from a message to a command, a write or a network call. It proposes and ' +
            'waits — detect, explain, propose, await authorisation, execute, verify, ' +
            'report — and silence, chat and elapsed time are never read as approval. ' +
            'A daily spend ceiling stops a runaway conversation costing money, and a ' +
            'test run is explicitly flagged so that it is not a bill.' },

          { name: 'Kibo — the team assistant', status: 'building', body:
            'The same assistant under a different name, for our content creator’s ' +
            'PC, sending his own updates to the workspace under its own device ' +
            'credential. Each machine has its own credential and its own scopes, and ' +
            'a credential is never re-issued to widen a scope. The workspace treats ' +
            'an assistant’s presence as evidence rather than assumption: it counts ' +
            'as running only on a recent heartbeat or a recent sync and otherwise ' +
            'reads as not reachable, and a heartbeat deliberately does not refresh ' +
            'the sync time, because arriving is not the same as having sent ' +
            'anything. It is not reporting at the moment, and the thing I will not ' +
            'do is infer why from here: the report labels that section not connected ' +
            'rather than inventing a quiet day.' },

          { name: 'Consolidated daily and monthly report', status: 'live', body:
            'One report, three sections: the content creator’s work, my workflow, ' +
            'and next actions. Every line comes from a record with a signature and ' +
            'a time — a submission, an approval, a publication. Only a signed record ' +
            'counts as delivered work; anything the machine merely observed sits at ' +
            'the bottom level and is excluded from the company report altogether, so ' +
            'the report can say a day is incomplete and can never say a person was ' +
            'idle. It is prepared as a draft on a schedule; I review it and send it. ' +
            'It never sends itself.' },

          { name: 'Automatic publishing and scheduling', status: 'live', body:
            'The publishing queue is one job per platform, with duplicate prevention ' +
            'built into the store and an uncertain result reconciled against the ' +
            'platform rather than retried, because the failure mode of guessing is ' +
            'posting twice on a brand’s page. Approving content never publishes it — ' +
            'that is deliberate and enforced in the code. Seven jobs have been ' +
            'through the queue, six published and one removed, all of them to ' +
            'Facebook Pages. Instagram cannot be published to through the connection ' +
            'we hold, and scheduled public posting to TikTok is not a route this ' +
            'dashboard has.' },

          { name: 'Live platform analytics and shop monitoring', status: 'building',
            body:
            'Post performance now reads itself from Facebook: reach, views, likes, ' +
            'comments and clicks against the published post, re-read on a schedule, ' +
            'with the time of the read kept beside the figure. Account health and ' +
            'the equivalent Instagram and TikTok numbers do not. Some of those ' +
            'figures are not available from the platforms at all — TikTok’s API does ' +
            'not return reach, saves or watch time — and those are shown as not ' +
            'available rather than estimated. Shopee affiliate data is not available ' +
            'to an account of our type.' },

          { name: 'After-hours automatic replies', status: 'building', body:
            'A rule set for the hours nobody is watching the inbox: one away message ' +
            'per conversation per night, plus an answer drawn from a short list of ' +
            'approved questions, in words typed into the settings rather than ' +
            'composed on the spot. The rules are configured and it has not sent one ' +
            'message — the store holds no automatic reply at all. What exists is the ' +
            'rule set, not a record of it running, and I would rather say that than ' +
            'let a configured feature read as a working one.' }
        ] },

      /* ------------------------------------------------------------ 5. workflow */
      { id: 'workflow', title: 'How it supports the daily workflow', basis: 'verified',
        body: [
          'One piece of content moves through the dashboard like this. Every step ' +
          'leaves a dated record, which is what makes the reporting possible at all.'
        ],
        steps: [
          'I build the monthly plan in the calendar — brand, theme, format, platform ' +
          'and posting date.',
          'I assign each item to our content creator with a submission deadline.',
          'He produces it and submits the files against the calendar item, so the ' +
          'plan and the work are the same record.',
          'I review it. I either request a revision with comments, or approve it.',
          'Approving it does not publish it. Approved content for a connected ' +
          'Facebook Page can be published or scheduled from here through the queue; ' +
          'everything else is posted by hand and the live link and real publication ' +
          'date are recorded against the item.',
          'Results are recorded against the same item — read back from the platform ' +
          'where the connection allows it, entered by hand where it does not, and ' +
          'labelled either way — so the plan, the production history and the ' +
          'performance history stay joined.',
          'At the end of the day the report is assembled from those records. I read ' +
          'it, correct anything, and send it.'
        ] },

      /* --------------------------------------------------------- 6. screenshots */
      { id: 'screens', title: 'Screenshots', basis: 'verified', body: [
        'Nine screens. The one above is the Overview: the navigation groups down the ' +
        'left, the counters that decide what gets touched first, the single thing to ' +
        'do first, and the next posts across the brands.',
        'In the gallery below it — Products, where ERP records become marketing work, ' +
        'with per-platform prices and promotion remarks; E-commerce alerts, marked ' +
        'read-only on the screen itself, showing stock and shipping deadlines per ' +
        'platform; the content calendar and the Content Studio, which are the same ' +
        'month seen as a plan and as production work, carrying the planned, published ' +
        'and for-approval states; content analytics, which reports only what was ' +
        'actually measured; SEO Management, which says on its own banner how old its ' +
        'data is; the call-script generator; and the lead register.',
        'These were captured at the end of October, and the interface was rebuilt in ' +
        'late November — a lighter page ground, the opening screen cut to a fraction ' +
        'of its former height, a collapsible icon rail, and two rows taken out of ' +
        'the menu. So they are honest screens of a system that has since moved on, ' +
        'and the sections added since — the customer inbox, the 3D Showroom, the ' +
        'briefing page — are described here but not pictured. New captures are the ' +
        'next job on this case study. I would rather date them than imply they are ' +
        'current.',
        'The clearest sign of that gap is on the first screen: its product counter ' +
        'reads 490, and the catalogue holds 734 today. The counter was right in ' +
        'October. Rather than quietly swap in a newer number next to an older ' +
        'picture, both are here with their dates on them — which is the same rule ' +
        'the dashboard itself follows when its data is stale.',
        'Two of them are worth looking at for what they refuse to do. The analytics ' +
        'screen says “2 of 12 posts reported it” above every figure and “no group yet ' +
        'has enough measurable posts to rank” where a ranking would normally go. The ' +
        'SEO screen leads with a red banner saying the latest report is missing and ' +
        'that the figures below are the last real data, not an estimate. Both are ' +
        'deliberate: a dashboard that fills a gap with a plausible number is worse ' +
        'than one that admits the gap.',
        'Every screenshot is redacted so that no customer or lead record, private ' +
        'report, cost, margin, revenue figure, account identifier or team ' +
        'member’s name is readable. On the lead register that means the names, ' +
        'companies and contact details are destroyed and only the structure remains ' +
        '— how many leads, at what tier, in what follow-up state. The dashboard ' +
        'itself is an internal system on the office network and is not linked from ' +
        'this site.'
      ] },

      /* ----------------------------------------------------------- 7. outcomes */
      { id: 'outcomes', title: 'Verified outcomes', basis: 'verified', body: [
        'What can be counted, counted from the project itself. No performance, ' +
        'time-saving or adoption figures are claimed here, because none has been ' +
        'measured.',
        'Eighteen sections across nine groups, sixteen of them on the menu, with ' +
        'fifty-two tabs inside them and permissions defined per section, per tab, ' +
        'per action and per record scope. 734 products in the ERP-linked catalogue ' +
        'at the most recent sync — 560 listed on the page and 174 hidden as phased ' +
        'out by one shared test — of which 491 of the listed products carry a ' +
        'picture in the dashboard, 412 of those imported from the ERP and the rest ' +
        'taken from the live marketplace listings. Real marketplace listings ' +
        'readable per product across three platforms. Ten e-commerce tabs served by ' +
        'a single ERP call per page load. 286 products in the 3D catalogue over ' +
        'three viewers. 232 completed work items on the briefing page.',
        'The work is held up by its own test suites rather than by inspection, and ' +
        'they are run before anything is treated as working. One finding is worth ' +
        'naming: over 400 passing checks once sat on top of a data shape the ERP ' +
        'does not actually send, because the test fixture and the code had been ' +
        'built from the same written handoff. The real feed was compared field by ' +
        'field, four mismatches were corrected, and every reader now accepts both ' +
        'shapes. A fixture cannot verify the document it came from.',
        'Two findings came out of building the permission model rather than out of ' +
        'testing it, and both were holes rather than bugs. Every uploaded attachment ' +
        '— content drafts, request photos, product pictures — had until then been ' +
        'readable by anyone not logged in at all, which was measured rather than ' +
        'suspected. And a reader that quietly replaced an unreadable store with an ' +
        'empty one had cost a day of content records in October; the fix makes that ' +
        'reader refuse and keep the damaged file instead. The same shape was then ' +
        'looked for across the other stores and found in ten more. Three carry the ' +
        'fix today and the rest are on the list, which is the honest state of it: ' +
        'finding a defect in one place is not the same as having finished with it.'
      ] },

      /* -------------------------------------------------------------- 8. stack */
      { id: 'stack', title: 'Technology', basis: 'verified', body: [
        'Python and Flask on the server, with Jinja2 templates. The front end is ' +
        'plain HTML, CSS and JavaScript with no framework and no build step, and the ' +
        'charts are inline SVG with no charting library — a deliberate choice so any ' +
        'single change is one targeted edit rather than a rebuild.',
        'Data comes from the company ERP over the office network (read-only, two ' +
        'separate keys for two separate feeds), from Notion for the content ' +
        'calendars, from Google Sheets for the expo lead list, and from the Facebook ' +
        'Pages API for the connected accounts and their post figures. The workflow ' +
        'records, permissions and audit trail are local JSON stores. Passwords are ' +
        'hashed; any stored platform token is encrypted at rest; every credential ' +
        'file is excluded from version control.',
        'The two assistants are Python: a desktop application with a Telegram ' +
        'interface, talking to the dashboard through its API with a device token. ' +
        'The conversational half runs a headless Claude Code session per chat, with ' +
        'the session kept on disk so a reply still has its context after a restart, ' +
        'and with its tool access limited to reading, searching and matching files. ' +
        'A local model was tried first and abandoned — the machine had less free ' +
        'disk than the model needed — and that is worth recording because it is the ' +
        'reason the design went the way it did rather than a preference.',
        'Chart colours were checked against a contrast and colour-vision validator ' +
        'rather than chosen by eye, and no data series uses the red, green or amber ' +
        'that mean something else on these screens.'
      ] },

      /* ------------------------------------------------------------- 9. status */
      { id: 'status', title: 'Current development status', basis: 'verified', body: [
        'In daily use: Overview, Marketing, E-commerce, Social Media, Content ' +
        'Creation, SEO Management, Communities & Leads, Team, Kaia, the briefing ' +
        'page, and the consolidated reporting.',
        'Connected and working, but not yet part of the daily round: the customer ' +
        'inbox and the 3D Showroom. Both do what they say; neither has a usage ' +
        'record I would call a habit yet, and I would rather name that than let ' +
        '“live” carry a claim about adoption it has not earned.',
        'In development: the team assistant is installed and has reported, and is ' +
        'not reporting at the moment. The after-hours automatic replies are ' +
        'configured and have never sent a message. Account health and Instagram and ' +
        'TikTok figures are not read from the platforms. Backfilling submission ' +
        'deadlines across the existing calendar items is a one-time run I have not ' +
        'yet made.',
        'Off the menu since November, on my instruction, with nothing deleted: the ' +
        'discount-approval queue and the content planner. A seasonal theme that ran ' +
        'through most of November was removed the same way at the end of it.',
        'Planned or not available: publishing to Instagram is not available through ' +
        'the connection we hold; scheduled public posting to TikTok is not a route ' +
        'this dashboard has; making the four middle content states visible inside ' +
        'Notion would need a schema change on live rows and is a separate decision; ' +
        'a read-only ERP service account would replace the personal login the ' +
        'product-image importer currently uses; Shopee affiliate data is not ' +
        'available to an account of our type.'
      ] },

      /* ----- what only she can confirm. Published nowhere; see the review doc. */
      { id: 'process', title: 'Role and process', basis: 'draft', body: [
        'The project files establish that the structure, the workflow states, the ' +
        'permission model and the reporting spec are your instructions, quoted in ' +
        'the code beside the lines that implement them, and that the build is ' +
        'AI-assisted in your own workspace. The published “My role” section states ' +
        'exactly that and no more.',
        'What the files cannot settle is how you want the split described to an ' +
        'employer — specified and directed, built with AI assistance, or ' +
        'co-developed. Pick the wording you are comfortable defending in an ' +
        'interview and it goes in verbatim.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that a daily publishing commitment is ' +
        'held up by the planning system rather than by effort; that deciding what a ' +
        'dashboard refuses to show is as much of the design as deciding what it ' +
        'shows; and that a test suite built from the same document as the code it ' +
        'tests proves only that you read the document consistently.'
      ] },
      { id: 'removals', title: 'Taking things away', basis: 'draft', body: [
        'Suggested, for your confirmation, because the files show the decisions but ' +
        'not the reasoning: November was mostly subtraction — the opening screen cut ' +
        'to four numbers and two lists, the approval queue and the planner taken off ' +
        'the menu, the seasonal theme removed, two rows hidden without deleting ' +
        'anything. Was that a response to the workspace having grown past what one ' +
        'person could hold, and would you describe it as the thing you learned most ' +
        'from? It is the most interesting pattern in five weeks of changes and the ' +
        'only one I cannot source.'
      ] }
    ]
  },

  /* ------------------------------------------------------------------- social */
  social: {
    title: 'Content operations',
    kind: 'Planning systems',
    brands: 'K-PICK Trading Corp.',
    platform: 'K-PICK Marketing & Operations Dashboard',
    scope: 'Nine working screens',
    lead: 'The planning systems behind the published work: the calendars, the content ' +
          'studio and the records they run on, inside the K-PICK Marketing & ' +
          'Operations Dashboard — which has its own case study.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Nine screens from the K-PICK Marketing & Operations Dashboard: the overview, ' +
        'the product records, the e-commerce alerts, the content calendar and the ' +
        'Content Studio, content analytics, SEO Management, the script generator and ' +
        'the lead register.',
        'They are October captures and the interface was rebuilt in late November, ' +
        'which the dashboard case study goes into. They are the system as it was on ' +
        'the day they were taken, not as it looks this week.',
        'The scope-of-work record places Hub operation at manager level inside the ' +
        'role, covering Products, Pricing Approvals, SEO, Content Studio, Content ' +
        'Calendar, Script Generator, leads, tasks and reporting.'
      ] },
      { id: 'objective', title: 'Why this is in a creative portfolio', basis: 'analysis', body: [
        'Daily publishing across three brand accounts is a scheduling problem before ' +
        'it is a design problem. These screens are what makes a daily cadence ' +
        'survivable: what is due, what is published, what is still an idea.',
        'Showing them is a deliberate choice to present the operations half of the ' +
        'role rather than only the finished artwork.'
      ] },
      { id: 'strategy', title: 'What the screens show', basis: 'analysis', body: [
        'The overview opens the day with the counts that decide what gets touched ' +
        'first; the whole dashboard is taken apart in its own case study.',
        'The calendar is filtered by brand rather than merged into one grid, so the ' +
        'medical schedule with its recurring weekly formats can be read without ' +
        'e-commerce campaign bursts running through it.',
        'The content studio holds ideas and captions before they become scheduled ' +
        'posts, which keeps a backlog separate from a commitment.',
        'The rest are the records the planning runs on rather than the plan itself: ' +
        'the product list the calendar draws from, the stock and shipping alerts that ' +
        'decide what is worth promoting this week, the analytics screen that reports ' +
        'only the posts that were actually measured, the listing checks, the script ' +
        'generator, and the lead register with every identifying detail destroyed. ' +
        'Put together they are the argument that planning is not a calendar on its ' +
        'own — it is a calendar standing on records that have to be true.'
      ] },
      { id: 'process', title: 'Role and process', basis: 'draft', body: [
        'The scope record establishes that the Hub is operated and administered at ' +
        'manager level, and that internal reporting automation is specified and ' +
        'commissioned from within the role.',
        'What is not established is how much of these particular screens were ' +
        'specified by you versus built to someone else’s brief. That distinction ' +
        'matters to a recruiter reading this as product work, so it is worth being ' +
        'exact about.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that a daily publishing commitment is ' +
        'sustained by the planning system rather than by effort, and that building the ' +
        'calendar is part of the creative work rather than overhead.'
      ] }
    ]
  },

  /* ----------------------------------------------------------------- commerce */
  commerce: {
    title: 'Marketplace listings',
    kind: 'Product marketing',
    brands: 'Multiple, via K-PICK storefronts',
    platform: 'Shopee, Lazada, TikTok Shop',
    scope: 'Four live listings shown',
    lead: 'Live marketplace listings, and the catalogue work behind them: variations, ' +
          'thumbnails, A+ descriptions and the stock accuracy that keeps them selling.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Four live Shopee listings are linked from the portfolio: Lotus Biscoff ' +
        'spread, Sungshim insulin syringes, a Hansol cupping set, and Convatec ' +
        'Stomahesive powder.',
        'The scope-of-work record places the catalogue across Shopee, Lazada and ' +
        'TikTok Shop inside the role — creating, editing and withdrawing listings, ' +
        'building variations, producing thumbnails, reconciling against ERP records, ' +
        'and monitoring account health daily.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'A marketplace listing is a conversion surface, not a brochure. The thumbnail ' +
        'wins or loses the click in a grid of competitors; the variation structure ' +
        'decides whether a buyer can find the size they want; the description answers ' +
        'the question that would otherwise become a message to the seller.',
        'The four shown are deliberately unlike each other — a food product, a medical ' +
        'consumable, a wellness device and a clinical supply — which is the range the ' +
        'role actually covers.'
      ] },
      { id: 'audience', title: 'Target audience', basis: 'analysis', body: [
        'Marketplace buyers arrive through search, compare in a grid, and decide on ' +
        'thumbnail and price before they read anything. For the medical items the ' +
        'buyer is often purchasing on specification — gauge, volume, compatibility — ' +
        'where ambiguity costs a return rather than a sale.'
      ] },
      { id: 'strategy', title: 'What the work involves', basis: 'verified', body: [
        'Variations carry sizes, flavours, pack counts and clearance variants, which ' +
        'is what lets one listing serve several buying intentions instead of ' +
        'fragmenting into competing listings.',
        'Thumbnails are produced and positioned, including removing non-compliant ' +
        'marketing text across shops — platform rules on what may appear on a product ' +
        'image are enforced automatically and a violation can suspend a listing.',
        'Listings are reconciled against ERP records and stock confirmation lists, so ' +
        'what is advertised matches what can actually ship.'
      ] },
      { id: 'constraints', title: 'Constraints', basis: 'verified', body: [
        'Platform compliance is a standing daily duty, and listings can be suspended ' +
        'or banned for rule breaches that have to be investigated, corrected and ' +
        'followed through to resolution.',
        'The same medical-device language rules apply here as to published content, ' +
        'which limits what a description may claim regardless of what would sell ' +
        'better.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that marketplace design is constrained ' +
        'design — the grid, the character limits and the image rules are fixed, and ' +
        'the work is finding the clearest possible answer inside them.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'All four linked listings are Shopee. The portfolio claims three storefronts, ' +
        'and a Lazada and a TikTok Shop link would make that visible rather than ' +
        'stated.',
        'A before-and-after on a single listing — thumbnail, variation structure, ' +
        'description — would show the work more directly than a link to the finished ' +
        'page.'
      ] }
    ]
  },

  /* ------------------------------------------------------------------- events */
  events: {
    title: 'Exhibits and conventions',
    kind: 'Event coverage',
    brands: 'Sinocare',
    platform: 'On-site capture, feed and story',
    scope: 'Nine pieces',
    lead: 'On-site brand work: customer engagement, product demonstration, and the ' +
          'content captured while it happens.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Nine pieces documenting exhibit and convention work — customer engagement at ' +
        'the booth, product presentation and demonstration, team support, and content ' +
        'capture during the event.',
        'The scope-of-work record places exhibition duty inside the role: equipment ' +
        'preparation, shot lists, on-site capture, same-day editing and scheduling, ' +
        'recap production, and post-event data encoding.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'Event content has a short shelf life and a double audience: the people at the ' +
        'event, and the much larger group who were not there. Same-day turnaround is ' +
        'what makes the second audience possible.',
        'The images are documentary rather than staged — hands on devices, ' +
        'conversations mid-sentence, a booth in use. That is the evidence that the ' +
        'brand was present and engaged, which a posed photograph does not provide.'
      ] },
      { id: 'audience', title: 'Target audience', basis: 'analysis', body: [
        'Healthcare professionals at a medical expo are a qualified, high-intent ' +
        'audience being met in person. The content is as much a record for the ' +
        'business as a post for the feed — the same expo produced a lead set that was ' +
        'encoded afterwards from paper forms.'
      ] },
      { id: 'decisions', title: 'Capture decisions', basis: 'analysis', body: [
        'The frames are tight on the interaction rather than wide on the stand. A ' +
        'wide booth shot shows a structure; a tight shot of a device being handed over ' +
        'shows the thing the booth was built to make happen.',
        'Available light throughout, with no apparent lighting kit. Exhibition halls ' +
        'are lit badly and inconsistently, and the work takes that as a given rather ' +
        'than fighting it.'
      ] },
      { id: 'challenges', title: 'Challenges', basis: 'analysis', body: [
        'Capturing while also working the booth is the real constraint. These are ' +
        'photographs taken by someone who is also engaging customers and supporting ' +
        'the team, which rules out anything that needs setup time.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that a shot list prepared before the event ' +
        'is what makes same-day editing possible, because the decisions are made ' +
        'before the floor gets busy.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'The set shows the event but not its outcome. A short recap piece — what was ' +
        'demonstrated, who it reached — would let this work argue for its own value ' +
        'rather than only evidencing attendance.'
      ] }
    ]
  },

  /* -------------------------------------------------------------------- print */
  print: {
    title: 'Print production',
    kind: 'Print and exhibition production',
    brands: 'K-PICK · Sinocare',
    platform: 'Physical production, supplier-managed',
    scope: 'Seven products across two brands',
    lead: 'Merchandise and exhibition furniture taken from concept through suppliers ' +
          'to delivery, and rebuilt here as interactive 3D.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Seven produced items: a branded tote in two artwork options, a notebook and ' +
        'pen set, a spray bottle, a health-monitoring booth cart, a pair of roll-up ' +
        'banners, calling cards, and handout flyers.',
        'The scope-of-work record places the full production path inside the role — ' +
        'visual concept, mockup, print-ready files, supplier sourcing, quotation ' +
        'review, production monitoring, quality check and delivery.'
      ] },
      { id: 'objective', title: 'Creative objective', basis: 'analysis', body: [
        'Two different jobs sit in this set. The K-PICK items are giveaway ' +
        'merchandise: objects that carry a brand out of the event and into ordinary ' +
        'use, where the design has to survive being useful.',
        'The Sinocare items are exhibition furniture: a cart and banners that have to ' +
        'establish a brand across a hall and hold up under exhibition lighting, read ' +
        'from several metres, and still work close up when someone reaches the counter.'
      ] },
      { id: 'decisions', title: 'Design decisions', basis: 'analysis', body: [
        'The booth cart puts the brand mark and the category line — blood glucose, ' +
        'uric acid, cholesterol, blood pressure — at standing eye height, with the ' +
        'product row beneath. That ordering works at both distances: the line is ' +
        'readable across a hall, the products reward arriving.',
        'The banners separate one product per stand rather than crowding both onto ' +
        'one, which keeps each legible at the distance a roll-up is actually read ' +
        'from.',
        'The tote carries the brand on a plain ground with the partner marks small ' +
        'and low. A giveaway that reads as advertising gets used less than one that ' +
        'reads as a bag.'
      ] },
      { id: 'challenges', title: 'Challenges', basis: 'verified', body: [
        'Print work fails at the handover, not at the design. The recorded path — ' +
        'mockup, supplier sourcing, quotation review, production monitoring, quality ' +
        'check, delivery — is a sequence of checkpoints where a colour, a substrate or ' +
        'a dimension can go wrong irreversibly once it is on press.',
        'The 3D models in this section were built from supplied mockup photographs. ' +
        'Surfaces no photograph shows are reconstructed and captioned as such on the ' +
        'model itself, rather than being presented as the real artwork.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that print discipline is different from ' +
        'digital discipline — a feed post can be corrected after publishing, a ' +
        'thousand printed totes cannot.',
        'Also worth confirming: what specifically you check at quality control, since ' +
        'that is the most interview-ready detail in this whole section.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'The section shows the delivered objects but not the path described beside ' +
        'them. A single mockup-to-delivery sequence for one product would make the ' +
        'seven-step process visible rather than listed.'
      ] }
    ]
  },

  /* ---------------------------------------------------------------- assistant */
  /* ------------------------------------------------------------------ viewers */
  viewers: {
    title: 'Interactive 3D product viewers',
    kind: 'Interactive product tools',
    brands: 'Three manufacturers, via K-PICK Trading Corp.',
    platform: 'Browser applications, and a section of the K-PICK dashboard',
    scope: 'Three viewers, 286 products',
    lead: 'Three browser viewers built from manufacturers’ catalogues as real 3D ' +
          'geometry — so a product can be turned, opened and operated by someone ' +
          'who has never held one.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'Three interactive viewers covering 286 products across the ranges we ' +
        'distribute: 22 smart door locks and vaults, 214 syringes and needles, and ' +
        '50 surgical access devices. Each product is modelled geometry rather than ' +
        'a photograph, so it can be orbited, taken apart and put back together in a ' +
        'browser.',
        '283 of the 286 are finished. Three are held back and labelled for review ' +
        'rather than quietly shipped, because they are size-and-gauge combinations ' +
        'that do not appear in the source catalogue at all — and a viewer that ' +
        'invents a product the manufacturer does not make is worse than one with a ' +
        'gap in it.',
        'They were built to be opened in front of a customer, which is the ' +
        'constraint that shaped everything else about them.'
      ] },

      { id: 'objective', title: 'Why they exist', basis: 'analysis', body: [
        'A catalogue photograph answers “what does it look like”. These products are ' +
        'bought on distinctions a photograph cannot show: whether a syringe takes a ' +
        'slip fitting or a threaded lock one, what the inside of a vault door ' +
        'carries, how an access device opens. Those are the questions that decide a ' +
        'purchase and the questions a printed page keeps losing.',
        'Two of the rail images on this panel are the clearest case — the same ' +
        'syringe at the same scale, once with a plain tapered connector and once ' +
        'with the threaded collar that locks a needle on. Side by side the ' +
        'difference is obvious in a second. In a catalogue it is a line of text that ' +
        'the reader has to already understand.'
      ] },

      { id: 'strategy', title: 'How the geometry is justified', basis: 'verified',
        body: [
        'The part I am most deliberate about is that each model says how it is known. ' +
        'The source material is a manufacturer’s catalogue and a set of photographs, ' +
        'not a dimensioned drawing, so a lot of what is on screen is a reading of a ' +
        'picture — and the viewer says so, on the part itself. A feature carries a ' +
        'note like “measured off the photo”, or “position follows the manual’s ' +
        'diagram, approximate”, or a page reference to where the catalogue calls it ' +
        'out, so a reader can tell a published dimension from one I solved for.',
        'The same rule covers what the models pretend to do. The door locks run ' +
        'their real documented sequences — a PIN can be typed on the keypad — and ' +
        'the fingerprint reader is labelled as a demonstration that never reads a ' +
        'real fingerprint. The point of saying so on the screen is that a convincing ' +
        'demonstration is exactly the thing a customer would otherwise be entitled ' +
        'to believe.',
        'Where the manufacturer’s range does not contain something we were asked ' +
        'for, that is recorded as absent rather than approximated into existence. ' +
        'Three requested syringe variations are in that category.'
      ] },

      { id: 'constraints', title: 'Built for the room, not the office',
        basis: 'verified', body: [
        'The lock and vault showroom is a single file that makes no network request ' +
        'of any kind — its 3D library is a local copy rather than a link — because ' +
        'the laptop it gets opened on at an exhibition may have no usable wifi, and ' +
        'a product demonstration that fails in front of a customer is worse than no ' +
        'demonstration. It opens from a desktop shortcut with nothing running.',
        'The other two are not yet at that standard and I would rather write that ' +
        'down than claim the set is uniform: the syringe and surgical-access viewers ' +
        'still pull a web font from the internet, so on a dead connection they open ' +
        'and work but fall back to a system typeface. Making them match the lock ' +
        'viewer is a small change I have not made.'
      ] },

      { id: 'stack', title: 'Technology', basis: 'verified', body: [
        'Geometry is modelled in Blender and driven in the browser with Three.js. ' +
        'The viewers are plain HTML, CSS and JavaScript with no framework and no ' +
        'build step, which is what lets the lock showroom be one file.',
        'One production note worth keeping: the renders are made with a ray-traced ' +
        'engine on the graphics card rather than the real-time one, because the ' +
        'real-time renderer crashes when driven headless on this machine. That is a ' +
        'property of the box rather than of the work, and it is written down so the ' +
        'next person does not spend the afternoon I spent finding it.',
        'All three are also published into the dashboard’s 3D Showroom, which drives ' +
        'them through control hooks they already had rather than modifying them, so ' +
        'the viewers stay usable on their own.'
      ] },

      { id: 'outcomes', title: 'Verified outcomes', basis: 'verified', body: [
        'Everything below is a count off the project itself.',
        '286 products across three viewers — 214 syringes and needles, 50 surgical ' +
        'access devices, 22 locks and vaults — of which 283 are finished and 3 are ' +
        'marked for review. 15 door locks and 7 vaults carry both an exterior and an ' +
        'interior model. The lock and vault showroom makes zero network requests.',
        'No adoption figure is claimed. The viewers are published and openable; how ' +
        'often they have been opened in front of a customer is not something the ' +
        'project records, so it is not something I will assert.'
      ] },

      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'The two viewers that still fetch a web font should not, for the reason the ' +
        'lock viewer already does not.',
        'The provenance notes are good on the locks and thinner on the other two ' +
        'ranges. The standard should be the same everywhere, because a note that ' +
        'appears on some parts and not others reads as a claim that the unlabelled ' +
        'ones are certain.'
      ] },

      { id: 'process', title: 'Role and process', basis: 'draft', body: [
        'Needs confirming before this goes live. The project files establish the ' +
        'models, the provenance notes, the offline build and the three products held ' +
        'for review, and this case study is written only from those. What they do ' +
        'not establish is who asked for the viewers and what they were used for in ' +
        'the end — whether this was your idea or a request, and whether a viewer has ' +
        'actually been opened in front of a customer or a supplier yet.',
        'That last one changes the framing of the whole panel: a tool in use and a ' +
        'tool that is ready to be used are different claims, and at the moment it ' +
        'makes only the second.'
      ] }
    ]
  },

  assistant: {
    title: 'Kaia, the desktop assistant',
    kind: 'Software I built',
    brands: 'Personal build, used at K-PICK',
    platform: 'Windows desktop, Telegram, the K-PICK dashboard',
    scope: 'One Python application',
    lead: 'A desktop assistant I designed and built to turn a day of work into a ' +
          'report, without reading anything it should not — and, since October, one ' +
          'I can also hold a conversation with.',
    sections: [
      { id: 'overview', title: 'Project overview', basis: 'verified', body: [
        'A Python desktop application that watches which window is in front, sorts the ' +
        'day into twelve categories, drafts an end-of-day report and pushes it to the ' +
        'K-PICK Marketing & Operations Dashboard. It runs as an animated character on ' +
        'the corner of the screen, and answers on Telegram when I am away from it.',
        'It is the only item in this portfolio that is my own software rather than ' +
        'client work, and it is in a creative portfolio because the hardest decisions ' +
        'in it were about trust and wording rather than about code.'
      ] },
      { id: 'objective', title: 'The problem it solves', basis: 'verified', body: [
        'A daily end-of-day report to management is a standing obligation. Written by ' +
        'hand at the end of a long day it is either slow or vague, and it is the last ' +
        'thing anyone wants to do well.',
        'Kaia makes the report a by-product of the day rather than a task at the end ' +
        'of it.'
      ] },
      { id: 'decisions', title: 'Design decisions', basis: 'verified', body: [
        'The category rules read window titles first and process names second. ' +
        'Without that split a broad match like "chrome" swallows every browser window ' +
        'before the specific rules are read, and the whole day collapses into "web ' +
        'research".',
        'Banking, e-wallets, password managers, job boards, medical and streaming ' +
        'windows are counted but never named. Even the app-time report omits the ' +
        'category name, so "no report ever contains it" stays a rule with no ' +
        'exceptions rather than a promise with a loophole.',
        'The report says "worked on", never "finished". A window title cannot prove a ' +
        'task was completed; only a note added by hand can. The wording is the ' +
        'honesty of the tool.',
        'The version sent to the company group carries no durations at all. What was ' +
        'worked on is the company’s business; how long it took is mine.'
      ] },
      { id: 'conversation', title: 'Giving it something to think with',
        basis: 'verified', body: [
        'In October I added the half that answers. I can message it in English or ' +
        'Tagalog and it replies about the dashboard’s own data, keeps a reminder, or ' +
        'helps with a piece of writing. Its reasoning runs as a separate headless ' +
        'session per conversation, kept on disk so a reply still has its context ' +
        'after a restart — and she gets restarted often, by a health check, a ' +
        'reboot, or me.',
        'The safety design is the list of tools it is given, which is read, search ' +
        'and file-match and nothing else. There is no path from something I type to ' +
        'a command, a file write or a network call, which means the interesting ' +
        'question is not whether it would misbehave but whether it is able to. It ' +
        'proposes and waits: notice, explain, propose, wait for me to authorise, ' +
        'then do it and report back. Silence is not approval, and neither is ' +
        'elapsed time.',
        'Two cost decisions sit in there too, and both exist because a chat turn ' +
        'became a paid call rather than a free local one. There is a daily ceiling ' +
        'that survives a restart, because a cap that forgets when the process dies ' +
        'is not a cap. And a test run is explicitly flagged as one, so that checking ' +
        'the thing works is not itself a bill.',
        'It was meant to run a local model instead. That was abandoned for an ' +
        'unglamorous reason — the machine had less free disk than the model needed — ' +
        'and it is recorded here because it is why the design went this way, rather ' +
        'than a preference I can take credit for.'
      ] },
      { id: 'challenges', title: 'Challenges', basis: 'verified', body: [
        'A tool that watches your screen is only acceptable if its limits are ' +
        'obvious. It reads the window title — the same text already printed on the ' +
        'taskbar — and never the contents of a file, a message or a keystroke.',
        'It also has to know when to stop: three minutes without keyboard or mouse ' +
        'and it stops counting, so idle time is never reported as work.'
      ] },
      { id: 'learnings', title: 'Key learnings', basis: 'draft', body: [
        'Suggested, for your confirmation: that building a tool you have to live with ' +
        'daily is a different discipline from building one you demo — the privacy ' +
        'rules and the conservative wording exist because you are the person the ' +
        'report is about.'
      ] },
      { id: 'improve', title: 'What I would improve', basis: 'analysis', body: [
        'Tracked time is foreground-application time, so shooting on location, expo ' +
        'duty and meetings are invisible to it. Any honest reading of its output has ' +
        'to account for that, and the tool could say so itself in the report rather ' +
        'than leaving the reader to know it.'
      ] }
    ]
  }
};
