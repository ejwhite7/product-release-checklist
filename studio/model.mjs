// The launch model: the checklist, the tiering rubric, the asset catalogue, dates, normalization, checks and readiness
// gates. Shared by the studio (browser), the server/CLI (Node) and the exports, so there is one source of truth.

export const ROLE_INFO = {
	DRI: "Owns the launch end to end; runs go/no-go",
	PMM: "Positioning, message house, announcement, enablement",
	PM: "Scope, eligibility, rollout, in-app, changelog",
	ENG: "Flag, instrumentation, rollout and rollback",
	DESIGN: "First-run experience, visuals for assets",
	WEB: "Landing page, site banner",
	CONTENT: "Video, tutorials",
	SOCIAL: "Founder, company and employee posts; creators; community",
	PAID: "Audiences, creative, budgets, search",
	LIFECYCLE: "Announcement email, nudges, winback",
	SUPPORT: "KB, AI support bot, ticket review",
	CS: "Key accounts and feature requesters",
	DATA: "Metric, baseline, dashboard, readouts",
	LEGAL: "Claims review, creator contracts",
	FOUNDER: "Narrative, founder posts (approves, doesn't run)",
};
export const ROLES = ["DRI", "PMM", "PM", "ENG", "DESIGN", "WEB", "CONTENT", "SOCIAL", "PAID", "LIFECYCLE", "SUPPORT", "CS", "DATA", "LEGAL", "FOUNDER"];
export const LAUNCH_STATUS = [["planning", "Planning"], ["building", "Building"], ["go", "Go"], ["launched", "Launched"], ["measuring", "Measuring"], ["closed", "Closed"]];
export const ITEM_STATUS = [["todo", "To do"], ["doing", "In progress"], ["done", "Done"], ["waived", "Waived"], ["na", "N/A"]];
export const ASSET_STATUS = [["todo", "Not started"], ["draft", "Draft"], ["review", "In review"], ["approved", "Approved"], ["live", "Live"]];

export const PHASES = [
	{ id: "decide", label: "Decide", window: "T-30 → T-21" },
	{ id: "narrative", label: "Narrative", window: "T-21 → T-14" },
	{ id: "build", label: "Build assets", window: "T-14 → T-5" },
	{ id: "gonogo", label: "Go / No-go", window: "T-3" },
	{ id: "launch", label: "Launch", window: "T-0" },
	{ id: "amplify", label: "Amplify & adopt", window: "T+1 → T+30" },
	{ id: "measure", label: "Measure & learn", window: "T+7 → T+90" },
];

// The rubric: five factors scored 0–3. Total 11–15 is T1, 6–10 T2, 0–5 T3.
export const RUBRIC = [
	{ id: "reach", label: "Reach", q: "Share of active users who will notice or benefit", levels: ["<5%", "5–25%", "25–60%", ">60%"] },
	{ id: "acquisition", label: "Acquisition story", q: "Would a prospect choose us because of this?", levels: ["No", "Marginal", "Yes, for a niche segment", "Yes, a headline differentiator"] },
	{ id: "revenue", label: "Revenue link", q: "Pricing, upgrade or retention impact", levels: ["None", "Indirect", "Upgrade trigger or retention driver", "New paid SKU or pricing change"] },
	{ id: "behavior", label: "Behavior change", q: "How much must the user learn or do?", levels: ["None (it just works)", "Small", "New workflow", "New mental model"] },
	{ id: "narrative", label: "Competitive / narrative", q: "Does it shift how the market sees us?", levels: ["No", "Parity", "Leapfrogs a competitor", "Category-defining"] },
];
export const TIERS = {
	1: { label: "T1 Flagship", short: "T1", desc: "Full launch, led by the founder. Plan no more than one about every 6 weeks." },
	2: { label: "T2 Notable", short: "T2", desc: "Owned channels, in-app, lifecycle, docs, light social and a paid launch campaign." },
	3: { label: "T3 Minor", short: "T3", desc: "Changelog, KB, tooltip and a support note. Add it to the monthly “What's new”." },
};
export const tierFromScore = (s) => (s >= 11 ? 1 : s >= 6 ? 2 : 3);

// Assets the launch produces. `item` links each to the checklist item it completes.
export const ASSETS = [
	{ id: "founder-announcement", label: "Founder product announcement", tiers: [1, 2], role: "PMM", item: "founder-post", spec: "Outcome-led headline; short personal opening (why we built it); per feature: benefit subhead, 2–4 sentences, [VISUAL] placeholder, who it's for, deep-link CTA; what's next; sign-off." },
	{ id: "announcement-video", label: "Announcement video script & storyboard", tiers: [1, 2], role: "CONTENT", item: "video-script", spec: "Two-column script (what's on screen | what's said) for the hero cut. Hook in the first 2 seconds, one message, one proof moment, one CTA. Shot list per scene (screen capture, founder on camera, AI or b-roll), on-screen text, and notes for the vertical and paid cutdowns. Production details live on the Video tab." },
	{ id: "social-founder", label: "Founder social posts", tiers: [1, 2], role: "SOCIAL", item: "social-founder", spec: "One native post per platform (X thread, LinkedIn, TikTok/IG caption). Video is the hero. Hook in line one. LinkedIn link in the first comment." },
	{ id: "social-company", label: "Company social posts + calendar", tiers: [1, 2], role: "SOCIAL", item: "social-company", spec: "Launch-day posts per platform, then a T-0 → T+14 calendar." },
	{ id: "employee-kit", label: "Employee advocacy kit", tiers: [1], role: "SOCIAL", item: "employee-kit", spec: "3 voice variants (builder, customer-facing, simple share), a per-employee UTM template, and the T-0 Slack nudge." },
	{ id: "creator-brief", label: "Creator / UGC briefs", tiers: [1], role: "SOCIAL", item: "creators", spec: "Separate organic seeding and performance UGC briefs: the one message, 3 hooks, must-show moments, do/don't, #ad disclosure, usage rights and whitelisting, deliverables." },
	{ id: "in-app", label: "In-app announcement", tiers: [1, 2, 3], role: "PM", item: "in-app", spec: "Modal (≤6-word title, 1 sentence, deep-link CTA, Learn more → KB), plus banner, tooltip and ineligible-plan upsell variants. Targeting and frequency cap." },
	{ id: "site-banner", label: "Marketing-site banner", tiers: [1, 2], role: "WEB", item: "banner", spec: "≤12 words, a CTA, an expiry date." },
	{ id: "landing-page", label: "Feature landing page", tiers: [1, 2], role: "PMM", item: "landing-page", spec: "H1, subhead, 3 pillar sections with proof, a demo video slot, FAQ (schema-ready), a CTA for each audience, the target keyword." },
	{ id: "changelog-entry", label: "Changelog entry", tiers: [1, 2, 3], role: "PM", item: "changelog", spec: "Benefit-led title (≤8 words), New / Improved / Fixed, link to the KB." },
	{ id: "kb-article", label: "Knowledge base article", tiers: [1, 2, 3], role: "SUPPORT", item: "kb", spec: "“How to…” title. Eligibility first, numbered steps with [SCREENSHOT] markers, troubleshooting, limitations. One task per article so the AI support bot can answer from it." },
	{ id: "youtube-tutorial", label: "YouTube tutorial", tiers: [1, 2], role: "CONTENT", item: "youtube", spec: "Search-intent title, chapters, a script with on-screen actions, a description with links, a pinned comment." },
	{ id: "webinar", label: "Webinar deep-dive", tiers: [1], role: "PMM", item: "webinar", spec: "Title, 45-minute agenda (story, live demo, Q&A), registration page copy, 3 reminder emails." },
	{ id: "paid-ads", label: "Paid ads by audience", tiers: [1, 2], role: "PAID", item: "paid-creative", spec: "Per audience (prospects / warm engagers / users / churned, excluding users who have adopted the feature): 3 hooks, 2 primary texts, headline, description, CTA, creative concept, format, exclusions. Boost the announcement video to warm audiences first." },
	{ id: "lifecycle", label: "Lifecycle emails", tiers: [1, 2], role: "LIFECYCLE", item: "email-announce", spec: "Announcement email (3 subject lines, preheader, body, CTA). Non-adopter sequence at D+3/D+10/D+21 (use case → proof → friction removal), each exiting on activation. Upgrade nudge. Winback (T1)." },
	{ id: "app-store", label: "App store & push copy", tiers: [1, 2], role: "PM", item: "mobile", spec: "“What's New” (first line ≤170 characters) and push notification copy (title ≤40 characters)." },
	{ id: "support-pack", label: "Support pack", tiers: [1, 2, 3], role: "PMM", item: "support-pack", spec: "2-sentence positioning, eligibility, top 10 FAQ, known limitations and workarounds, 3 macros, escalation path, ticket tag." },
	{ id: "cs-pack", label: "Customer success pack", tiers: [1, 2], role: "PMM", item: "cs-pack", spec: "Talk track per segment, “why this matters for your account”, demo script, objections, and the outreach email to key accounts and feature requesters." },
	{ id: "internal-announcement", label: "Internal announcement", tiers: [1, 2], role: "DRI", item: "internal", spec: "Slack post, all-hands demo outline, internal FAQ." },
];

// The launch video: formats, the deliverables cut from the master, the approvers, and who it's handed off to.
export const VIDEO_FORMATS = [["", "Choose a format"], ["screen-demo", "Screen demo (recorded product UI)"], ["founder", "Founder on camera + product UI"], ["ai-hybrid", "AI-generated shots + product UI"], ["animated", "Motion graphics / animated UI"], ["ugc", "Creator / UGC style"]];
export const VIDEO_DELIVERABLES = [
	{ id: "hero", label: "Hero cut", spec: "16:9 · 60–90s · captions burned in", use: "YouTube, landing page, announcement post, webinar", tiers: [1, 2] },
	{ id: "vertical", label: "Vertical", spec: "9:16 · 30–45s · UI inside safe zones", use: "TikTok, Reels, Shorts, founder and employee social", tiers: [1, 2] },
	{ id: "square", label: "Square", spec: "1:1 · 30s", use: "LinkedIn, X and Facebook feeds", tiers: [1] },
	{ id: "loop", label: "In-app / KB loop", spec: "Silent · 10–20s · MP4 + GIF fallback", use: "In-app modal, KB article, changelog", tiers: [1, 2] },
	{ id: "ads", label: "Paid cuts", spec: "6s, 15s, 30s · 3 hook variants · 9:16, 1:1, 4:5", use: "Meta, TikTok and YouTube ads", tiers: [1, 2] },
	{ id: "captions", label: "Captions & thumbnails", spec: "SRT per cut and language · 2 thumbnail options", use: "Every upload", tiers: [1, 2] },
];
export const VIDEO_APPROVERS = [["PMM", "Message and claims match the message house"], ["FOUNDER", "Voice and narrative"], ["LEGAL", "Claims, music and talent rights"]];
export const VIDEO_HANDOFFS = [
	{ id: "social", role: "SOCIAL", label: "Social & founder", what: "Vertical and square files, captions, post copy per platform, posting order for T-0", tiers: [1, 2] },
	{ id: "employee", role: "SOCIAL", label: "Employee advocacy", what: "Download link and pre-written posts added to the advocacy kit", tiers: [1] },
	{ id: "paid", role: "PAID", label: "Paid media", what: "Ad cuts to spec, hook variants, proof that music and talent are cleared for paid, UTMs", tiers: [1, 2] },
	{ id: "web", role: "WEB", label: "Website", what: "Hero embed and poster frame for the landing page and announcement post", tiers: [1, 2] },
	{ id: "support", role: "SUPPORT", label: "Support / KB", what: "Loop and hero link embedded in the KB article; cross-link from the YouTube tutorial", tiers: [1, 2] },
	{ id: "cs", role: "CS", label: "Customer success", what: "Hero link and a one-line intro for key-account outreach", tiers: [1, 2] },
	{ id: "archive", role: "CONTENT", label: "Archive", what: "Master, project files, raw footage and licenses in the shared drive", tiers: [1, 2] },
];
export const DELIVERABLE_STATUS = [["todo", "Not started"], ["editing", "Editing"], ["review", "In review"], ["ready", "Ready"], ["live", "Live"]];

// The checklist. `due` is days from T-0 (negative = before). `gate` marks a hard go/no-go gate (gate: 1 = T1 only).
const I = (phase, id, tiers, role, due, text, extra = {}) => ({ phase, id, tiers, role, due, text, ...extra });
export const ITEMS = [
	I("decide", "tier", [1, 2, 3], "DRI", -21, "Score the tier with the rubric. Write down the reason for the score."),
	I("decide", "dri", [1, 2, 3], "DRI", -21, "Name one launch DRI. Name an owner for each workstream."),
	I("decide", "calendar", [1, 2], "DRI", -21, "Check the date against the launch calendar. Make sure that no other T1 or T2 launch is within ±7 days. Make sure that the date has no holiday and no billing or pricing change."),
	I("decide", "eligibility", [1, 2, 3], "PM", -21, "Define who can use the feature: plans, platforms, regions, languages and the feature flag."),
	I("decide", "packaging", [1, 2], "PM", -21, "Decide the packaging. Decide what users see when their plan does not include the feature, and how they upgrade."),
	I("decide", "rollout-plan", [1, 2], "PM", -21, "Get approval for the rollout plan. Make sure that all of the announced audience has access by T-0."),
	I("decide", "metric", [1, 2, 3], "DATA", -21, "Before launch, set the main metric and what counts as activation. Set the guardrails and the targets (Measure tab)."),
	I("decide", "baseline", [1, 2], "DATA", -14, "Record a baseline for the job that this feature replaces. Use the last 4 weeks of data."),
	I("decide", "holdout", [1], "DATA", -21, "Get approval for the holdout design. Hold out 5–10% of the lifecycle audience. Set a paid holdout by region or audience."),

	I("narrative", "message-house", [1, 2, 3], "PMM", -14, "Get approval for the message house (Messaging tab).", { gate: true }),
	I("narrative", "evidence", [1, 2], "PMM", -14, "Get customer evidence: beta users, quotes and before-and-after numbers. Get permission to use each one."),
	I("narrative", "name", [1, 2], "PMM", -14, "Check the feature name. Make sure that it is plain, easy to search for, easy to translate and safe to trademark."),
	I("narrative", "founder-angle", [1], "FOUNDER", -14, "Agree on the founder's story: why we built the feature and what it shows about where we are going."),
	I("narrative", "claims", [1, 2], "LEGAL", -7, "Review the claims: performance numbers, AI claims, comparisons with competitors, and the words “free” and “unlimited”."),
	I("narrative", "video-brief", [1, 2], "PMM", -21, "Write the video brief (Video tab). Include the one message, the audience, the format, the length, the channels and the approvers. The format is a screen demo, the founder on camera, AI or a mix."),
	I("narrative", "video-script", [1, 2], "CONTENT", -14, "Get approval for the video script and storyboard. Put the hook in the first 2 seconds. Include one message, one proof point and one CTA."),
	I("narrative", "requesters", [1, 2], "PMM", -14, "Find the users who asked for the feature. Look in the request board, support tags and CS notes. Tell these users first."),

	I("build", "founder-post", [1, 2], "PMM", -5, "Write the founder's launch post. Use the terms of product marketing."),
	I("build", "ui-freeze", [1, 2], "PM", -12, "Freeze the feature UI in a capture environment with realistic demo data. The video and the screenshots use this environment."),
	I("build", "video-production", [1, 2], "CONTENT", -9, "Make the video: screen capture, founder takes, AI shots and voiceover. Get a music license that permits paid use."),
	I("build", "video-review", [1, 2], "PMM", -6, "Close the video review. Get sign-off on the cut from PMM, the founder and legal. Do not do more than 2 rounds."),
	I("build", "video-final", [1, 2], "CONTENT", -5, "Get approval for the video master. Archive it with the project files and the licenses.", { gate: 1 }),
	I("build", "video-cutdowns", [1, 2], "CONTENT", -4, "Make the video cutdowns and captions: vertical, square, in-app loop, paid cuts and SRT files."),
	I("build", "video-thumbnail", [1, 2], "DESIGN", -4, "Make 2 thumbnails for the launch video at 1280×720. Show the outcome and 3–5 words of text that are easy to read on a phone. Pick one. Make cover frames for the vertical and square cuts."),
	I("build", "video-handoff", [1, 2], "CONTENT", -3, "Send the video hand-off packet to social, paid, web, support and CS (Video tab). Give each team its files, captions and specs."),
	I("build", "teaser-motion", [1, 2], "DESIGN", -4, "Optional: make a motion graphic that teases the launch."),
	I("build", "teaser-post", [1, 2], "SOCIAL", -2, "Schedule the teaser post for T-2."),
	I("build", "paid-handoff", [1, 2], "PMM", -3, "When they are ready, send the paid team the marketing assets, the launch video and each vertical's assets."),
	I("build", "landing-page", [1, 2], "WEB", -5, "Get the feature landing page ready to go live. Let search engines index it. Use the target keyword and add FAQ schema."),
	I("build", "banner", [1, 2], "WEB", -5, "Build the marketing-site banner. Set the date when it stops."),
	I("build", "changelog", [1, 2, 3], "PM", -5, "Write the changelog entry for users. Pick and edit the changes. Do not paste raw release notes."),
	I("build", "social-founder", [1, 2], "SOCIAL", -5, "Write the founder's social posts. Get the founder's approval."),
	I("build", "social-company", [1, 2], "SOCIAL", -5, "Write the company posts. Make the content calendar from T-0 to T+14."),
	I("build", "employee-kit", [1], "SOCIAL", -5, "Share the employee advocacy kit. Give each employee a UTM link."),
	I("build", "creators", [1], "SOCIAL", -10, "Send the creator briefs for organic and paid UGC. Get signed disclosure and usage rights."),
	I("build", "community", [1, 2], "SOCIAL", -5, "Plan how to share the launch in communities. Follow the rules of each community."),
	I("build", "in-app", [1, 2, 3], "PM", -5, "Build the in-app announcement. Show it only to eligible users, cap how often it shows, and link it to the feature."),
	I("build", "first-run", [1, 2], "DESIGN", -5, "Design the empty state and the first-run experience in the feature."),
	I("build", "mobile", [1, 2], "PM", -5, "For mobile, write the app store “What's New” text, update the screenshots and plan the push messages."),
	I("build", "kb", [1, 2, 3], "SUPPORT", -3, "Get the knowledge base article ready to publish at T-0. Make sure that the screenshots match production.", { gate: true }),
	I("build", "kb-bot", [1, 2], "SUPPORT", -3, "Add the KB article to the AI support bot. Test the bot with 10 real questions."),
	I("build", "youtube", [1, 2], "CONTENT", -5, "Make the YouTube tutorial. Give it a title that people search for, and add chapters. Link to it from the KB and in-app."),
	I("build", "webinar", [1], "PMM", -5, "Schedule the webinar. Let people sign up from T-0."),
	I("build", "localization", [1], "PMM", -5, "Translate the in-app, KB and lifecycle text into each language that we support."),
	I("build", "audiences", [1, 2], "PAID", -5, "Build the paid audiences: prospects, warm engagers, users and churned users. Exclude users who already use the feature. Check consent and suppression lists."),
	I("build", "paid-creative", [1, 2], "PAID", -5, "Make paid creative for each audience. Plan the boost for the announcement video."),
	I("build", "paid-budget", [1, 2], "PAID", -5, "Get approval for the budget, the flight dates, the kill criteria and the UTM naming rules."),
	I("build", "search", [1, 2], "PAID", -5, "Set up search ads: brand and feature keywords, gaps that competitors leave, and sitelinks."),
	I("build", "email-announce", [1, 2], "LIFECYCLE", -5, "Write the announcement email for eligible users. Do not send it to the holdout."),
	I("build", "nonadopter", [1, 2], "LIFECYCLE", -5, "Set up the non-adopter emails for D+3, D+10 and D+21. Stop the emails when a user activates."),
	I("build", "upgrade-path", [1, 2], "LIFECYCLE", -5, "Set up an upgrade prompt for users who show intent but whose plan does not include the feature."),
	I("build", "winback", [1], "LIFECYCLE", -5, "Set up a winback for churned users who left for a reason that this feature fixes."),
	I("build", "collision", [1, 2], "LIFECYCLE", -5, "Check for collisions. Make sure that frequency caps are set. Make sure that no other message goes to the segment within 48 hours."),
	I("build", "support-pack", [1, 2, 3], "PMM", -3, "Share the support pack: positioning, FAQ, limits, macros, escalation path and ticket tag.", { gate: true }),
	I("build", "cs-pack", [1, 2], "PMM", -5, "Make the CS pack: talk tracks, a key-account list and a demo script."),
	I("build", "partners", [1], "PMM", -5, "Make the kit that partners, affiliates and agencies use to sell the feature."),
	I("build", "press", [1], "PMM", -7, "Contact press or analysts. If the news is big enough, give an embargoed briefing."),
	I("build", "internal", [1, 2], "DRI", -1, "Plan the internal launch: an all-hands demo, a Slack post and an internal FAQ."),
	I("build", "events", [1, 2, 3], "ENG", -7, "Add the events from the tracking plan. Make sure that they work in production.", { gate: true }),
	I("build", "dashboard", [1, 2], "DATA", -3, "Build the launch dashboard. Show each step: exposure → discovery → first use → activation → retained."),
	I("build", "utms", [1, 2], "DATA", -3, "Test the UTMs and deep links from every asset."),

	I("gonogo", "readiness", [1, 2, 3], "DRI", -3, "Do the readiness review. The DRI resolves or waives each blocker."),
	I("gonogo", "rollout-ready", [1, 2], "ENG", -3, "Make sure that the feature is at the agreed rollout %, error rates are normal and the kill switch works.", { gate: true }),
	I("gonogo", "rollback-comms", [1, 2], "PMM", -3, "Write the rollback messages for the status page and in-app.", { gate: 1 }),
	I("gonogo", "run-of-show", [1], "DRI", -3, "Write the run of show with owners. Open a war-room channel."),

	I("launch", "flag-live", [1, 2, 3], "ENG", 0, "Make the feature live for the announced audience before anything public goes out."),
	I("launch", "vip-notify", [1], "CS", 0, "Tell key accounts and the users who asked for the feature directly, 1 hour before the public launch."),
	I("launch", "social-sequence", [1, 2], "SOCIAL", 0, "Post in this order within 60 minutes: founder post, company post, employee posts."),
	I("launch", "youtube-launch-video", [1, 2], "CONTENT", 0, "Upload the hero cut to YouTube as unlisted by T-1. Make it public at T-0. Add a title that people search for, a description with UTM links, chapters and SRT captions. Add the chosen thumbnail, the end screen and a pinned comment. Add the video to the launch playlist. Send the link to web, KB and CS."),
	I("launch", "publish-owned", [1, 2], "PMM", 0, "Publish the announcement. Turn on the in-app and site banners. Send the email."),
	I("launch", "publish-docs", [1, 2, 3], "PM", 0, "Publish the changelog. Make the KB article live. Post the support pack for the support team."),
	I("launch", "paid-launch-campaign", [1, 2], "PAID", 0, "Start the launch campaign with the launch ad creative and one ad set for each audience. Prospects: all, minus engaged audiences and customers. Warm engagers: engaged audiences, minus users. Users: current users. Churned: former users. In each ad set, exclude users who already use the feature. Set the objective to a custom conversion on the first step of feature use. Boost the announcement video to warm engagers first."),
	I("launch", "war-room", [1, 2], "DRI", 0, "In the war room, monitor errors, support volume, social replies and the dashboard."),

	I("amplify", "replies", [1, 2], "SOCIAL", 2, "For 48 hours, reply to every comment on the founder and company posts."),
	I("amplify", "feedback-prompt", [1, 2], "PM", 3, "Show a 1-question feedback prompt in the product after the second use."),
	I("amplify", "lifecycle-check", [1, 2], "LIFECYCLE", 7, "Make sure that the non-adopter emails are running. Check how many emails arrive and how many people unsubscribe."),
	I("amplify", "ticket-review", [1, 2], "SUPPORT", 7, "Review tickets each week. Send confusion to docs or UX, and send bugs to the backlog."),
	I("amplify", "video-performance", [1, 2], "DATA", 7, "Read the video results for each cut: hook retention, completion, click-through and activations. Replace weak paid cuts."),
	I("amplify", "webinar-held", [1], "PMM", 10, "Hold the webinar. Cut the recording into clips."),
	I("amplify", "creator-waves", [1], "SOCIAL", 14, "Publish creator content in waves. Move the best posts into paid."),
	I("amplify", "second-wave", [1, 2], "PMM", 14, "Publish a second wave: a customer story and a “you asked, we answered” post."),
	I("amplify", "retire-banners", [1, 2], "WEB", 21, "Remove the banner after its end date. Turn off the in-app announcement."),

	I("measure", "t7", [1, 2, 3], "DATA", 7, "At T+7, compare exposure and first use with the target. Find the cause of the biggest drop-off."),
	I("measure", "retro", [1, 2], "DRI", 14, "Hold the retro. Agree on changes to the checklist (Retro tab)."),
	I("measure", "t30", [1, 2], "DATA", 30, "At T+30, report on activation, holdout lift, each channel, the guardrails and the support load."),
	I("measure", "t90", [1], "DATA", 90, "At T+90, report retention and revenue impact. Decide to invest more, change the feature or stop it."),
];
// What each item waits on: the items that must be done first. A Linear sync turns each pair into a "blocks" relation.
// Per launch, `items.<id>.after` (or a custom item's `after`) replaces the default list.
export const AFTER = {
	calendar: ["tier"],
	packaging: ["eligibility"],
	"rollout-plan": ["eligibility"],
	baseline: ["metric"],
	holdout: ["metric"],

	"message-house": ["tier", "eligibility", "packaging", "evidence", "name", "founder-angle"],
	claims: ["message-house"],
	"video-brief": ["tier"],
	"video-script": ["video-brief", "message-house"],

	"founder-post": ["message-house", "founder-angle"],
	"video-production": ["video-script", "ui-freeze"],
	"video-review": ["video-production", "claims"],
	"video-final": ["video-review"],
	"video-cutdowns": ["video-final"],
	"video-thumbnail": ["video-final"],
	"video-handoff": ["video-cutdowns", "video-thumbnail"],
	"teaser-motion": ["message-house", "ui-freeze"],
	"teaser-post": ["teaser-motion"],
	"paid-handoff": ["video-cutdowns", "founder-post", "landing-page"],
	"landing-page": ["message-house", "ui-freeze"],
	banner: ["landing-page"],
	changelog: ["message-house"],
	"social-founder": ["founder-post"],
	"social-company": ["message-house"],
	"employee-kit": ["social-company"],
	creators: ["message-house"],
	community: ["message-house"],
	"in-app": ["message-house", "eligibility"],
	"first-run": ["ui-freeze"],
	mobile: ["message-house", "ui-freeze"],
	kb: ["message-house", "ui-freeze"],
	"kb-bot": ["kb"],
	youtube: ["message-house", "ui-freeze"],
	webinar: ["message-house"],
	localization: ["in-app", "email-announce", "nonadopter"],
	audiences: ["eligibility"],
	"paid-creative": ["message-house", "claims"],
	"paid-budget": ["audiences"],
	search: ["message-house", "landing-page"],
	"email-announce": ["message-house", "eligibility"],
	nonadopter: ["email-announce", "events"],
	"upgrade-path": ["packaging", "email-announce"],
	winback: ["email-announce"],
	collision: ["email-announce", "nonadopter", "upgrade-path", "winback"],
	"support-pack": ["message-house", "kb"],
	"cs-pack": ["message-house"],
	partners: ["message-house"],
	press: ["message-house", "evidence"],
	internal: ["support-pack", "cs-pack"],
	events: ["metric"],
	dashboard: ["metric", "events"],
	utms: ["landing-page", "in-app", "email-announce"],

	readiness: ["message-house", "video-final", "kb", "support-pack", "events", "rollout-ready", "rollback-comms"],
	"rollout-ready": ["rollout-plan", "events"],
	"rollback-comms": ["message-house"],
	"run-of-show": ["dri"],

	"flag-live": ["readiness", "rollout-ready"],
	"vip-notify": ["flag-live", "requesters", "cs-pack"],
	"social-sequence": ["flag-live", "social-founder", "social-company", "employee-kit", "video-handoff"],
	"youtube-launch-video": ["flag-live", "video-cutdowns", "video-thumbnail"],
	"publish-owned": ["flag-live", "founder-post", "landing-page", "banner", "in-app", "email-announce", "collision"],
	"publish-docs": ["flag-live", "changelog", "kb", "support-pack"],
	"paid-launch-campaign": ["flag-live", "audiences", "paid-creative", "paid-budget", "paid-handoff"],
	"war-room": ["flag-live", "run-of-show", "dashboard"],

	replies: ["social-sequence"],
	"feedback-prompt": ["flag-live"],
	"lifecycle-check": ["publish-owned", "nonadopter"],
	"ticket-review": ["publish-docs"],
	"video-performance": ["youtube-launch-video", "social-sequence", "paid-launch-campaign"],
	"webinar-held": ["webinar"],
	"creator-waves": ["creators", "flag-live"],
	"second-wave": ["evidence", "publish-owned"],
	"retire-banners": ["publish-owned"],

	t7: ["flag-live", "dashboard"],
	retro: ["t7"],
	t30: ["t7"],
	t90: ["t30"],
};
for (const i of ITEMS) i.after = AFTER[i.id] ?? [];
export const itemById = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

// The launch context a task carries to Linear, beyond the overview every task gets. Each block pulls from the brief or
// the message house; empty blocks are left out. Defaults come from the item's role, `CTX_ITEMS` overrides them, and
// `items.<id>.ctx` (or a custom item's `ctx`) overrides both for one launch.
export const CTX_BLOCKS = [
	["pillars", "Pillars and proof"],
	["audience", "Who it's for, before and after"],
	["words", "Words to use and avoid"],
	["ctas", "CTAs by audience"],
	["objections", "Objections and answers"],
	["limits", "Limits"],
	["eligibility", "Eligibility and pricing"],
	["quotes", "Customer quotes"],
	["metric", "Success metric"],
	["video", "Video brief"],
];
export const CTX_ROLES = {
	DRI: [],
	PMM: ["pillars", "audience", "words", "objections", "limits"],
	PM: ["audience", "eligibility", "limits"],
	ENG: ["eligibility", "metric"],
	DESIGN: ["pillars", "audience", "words"],
	WEB: ["pillars", "audience", "words", "ctas"],
	CONTENT: ["pillars", "audience", "words"],
	SOCIAL: ["pillars", "words", "ctas", "quotes"],
	PAID: ["pillars", "audience", "ctas", "eligibility"],
	LIFECYCLE: ["audience", "words", "ctas", "eligibility"],
	SUPPORT: ["eligibility", "objections", "limits"],
	CS: ["pillars", "objections", "limits", "ctas"],
	DATA: ["metric"],
	LEGAL: ["pillars", "quotes", "limits"],
	FOUNDER: ["pillars", "audience"],
};
export const CTX_ITEMS = {
	"video-brief": ["pillars", "audience", "video"],
	"video-script": ["pillars", "audience", "words", "video"],
	"video-production": ["video", "words"],
	"video-review": ["pillars", "words", "limits", "video"],
	"video-final": ["video"],
	"video-cutdowns": ["video", "ctas"],
	"video-thumbnail": ["pillars", "words", "video"],
	"video-handoff": ["video", "ctas"],
	"youtube-launch-video": ["pillars", "words", "ctas", "video"],
	"video-performance": ["metric", "video"],
	"teaser-motion": ["pillars", "words"],
	"ui-freeze": ["eligibility"],
	claims: ["pillars", "quotes", "limits"],
	press: ["pillars", "audience", "quotes"],
	"rollout-plan": ["eligibility"],
	"rollback-comms": ["limits", "eligibility"],
	"vip-notify": ["pillars", "ctas", "quotes"],
	"feedback-prompt": ["metric", "audience"],
	"second-wave": ["pillars", "quotes"],
	internal: ["pillars", "audience", "objections", "limits"],
	events: ["metric"],
};
export const ctxDefault = (id, role) => CTX_ITEMS[id] ?? CTX_ROLES[role] ?? [];

// --- Dates (ISO yyyy-mm-dd, computed in UTC so they never shift with the timezone) ---
const D = (iso) => new Date(`${iso}T00:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);
export const today = () => new Date().toISOString().slice(0, 10);
export const validDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s ?? "") && !Number.isNaN(D(s).getTime());
export function addDays(s, n) {
	const d = D(s);
	d.setUTCDate(d.getUTCDate() + n);
	return iso(d);
}
export const daysBetween = (a, b) => Math.round((D(b) - D(a)) / 864e5);
// Due dates before T-0 move back to the Friday when they land on a weekend; after T-0 they move forward to Monday.
export function weekday(s, forward) {
	let d = D(s);
	while ([0, 6].includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + (forward ? 1 : -1));
	return iso(d);
}
export const tLabel = (n) => (n === 0 ? "T-0" : n < 0 ? `T${n}` : `T+${n}`);
export const fmtDate = (s) => (validDate(s) ? D(s).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }) : "—");

// --- The launch document ---
const str = (v, max = 20000) => (v == null ? "" : String(v)).slice(0, max);
const bool = (v) => v === true;
const oneOf = (v, opts, d) => (opts.some(([k]) => k === v) ? v : d);
const arr = (v) => (Array.isArray(v) ? v : []);
export const newId = () => `l_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const slugify = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "launch";

export const STAGES = [
	["eligible", "Eligible", "Active user on an eligible plan/platform in the window"],
	["exposed", "Exposed", "Saw any launch touchpoint (in-app, email open, ad impression)"],
	["discovered", "Discovered", "Opened the feature surface"],
	["first_use", "First use", "Completed the core action once"],
	["activated", "Activated", "Core value action within the activation window (the primary metric)"],
	["retained", "Retained use", "Used again in weeks 2–4"],
];
export const DEFAULT_GUARDRAILS = ["Support tickets tagged to the feature per 1k exposed", "Error rate on the feature surface", "Unsubscribe rate on launch emails", "Overall product engagement (cannibalization)"];
const defaultEvents = (slug) => {
	const s = slug.replace(/-/g, "_");
	return [
		["launch_touchpoint_viewed", "Any launch surface rendered", "launch_id, channel, variant"],
		["launch_touchpoint_clicked", "A launch CTA clicked", "launch_id, channel, variant"],
		[`${s}_opened`, "Feature surface opened", "entry_point (in_app_modal, email, kb, nav, …)"],
		[`${s}_core_action`, "Core value action completed (rename it)", "domain-specific"],
		[`${s}_paywall_viewed`, "Ineligible user hit the gate", "plan"],
	].map(([name, trigger, props]) => ({ name, trigger, props, staging: false, prod: false }));
};

export function newLaunch(name = "Untitled launch", t0 = addDays(today(), 35)) {
	return normalize({ id: newId(), name, t0: weekday(t0, true), createdAt: new Date().toISOString() }).launch;
}

// Fill every field with a well-typed value so the studio, Claude and the exports can rely on the shape.
export function normalize(raw) {
	const errors = [];
	if (!raw || typeof raw !== "object") return { launch: null, errors: ["Launch must be a JSON object"] };
	const r = raw;
	if (r.t0 && !validDate(r.t0)) errors.push(`t0 "${r.t0}" isn't a yyyy-mm-dd date`);
	const slug = slugify(r.slug || r.name);
	const b = r.brief ?? {};
	const t = r.tier ?? {};
	const m = r.message ?? {};
	const me = r.measure ?? {};
	const items = {};
	const customIds = new Set(arr(r.custom).map((c) => c?.id).filter(Boolean));
	// Dependencies name other items (default or custom), never the item itself.
	const ids = (list, self) => [...new Set(list.filter((x) => typeof x === "string" && x !== self && (itemById[x] || customIds.has(x))))].slice(0, 30);
	const ctxKeys = (list) => [...new Set(list.filter((x) => CTX_BLOCKS.some(([k]) => k === x)))];
	const rawItems = { ...(r.items ?? {}) };
	if (rawItems.video && !rawItems["video-final"]) rawItems["video-final"] = rawItems.video;
	for (const [k, v] of Object.entries(rawItems)) {
		if (!itemById[k] && !arr(r.custom).some((c) => c.id === k)) continue;
		items[k] = { status: oneOf(v?.status, ITEM_STATUS, "todo"), owner: str(v?.owner, 120), due: validDate(v?.due) ? v.due : "", evidence: str(v?.evidence, 2000), note: str(v?.note, 4000) };
		// A default item can be reworded, moved to another phase or role, or removed from this launch.
		if (itemById[k]) {
			if (str(v?.text, 400).trim()) items[k].text = str(v.text, 400).trim();
			if (ROLES.includes(v?.role)) items[k].role = v.role;
			if (PHASES.some((p) => p.id === v?.phase)) items[k].phase = v.phase;
			if (v?.removed === true) items[k].removed = true;
			if (Array.isArray(v?.after)) items[k].after = ids(v.after, k);
			if (Array.isArray(v?.ctx)) items[k].ctx = ctxKeys(v.ctx);
		}
		if (str(v?.context, 2000).trim()) items[k].context = str(v.context, 2000).trim();
	}
	const assets = {};
	for (const [k, v] of Object.entries(r.assets ?? {})) {
		if (!ASSETS.some((a) => a.id === k)) continue;
		assets[k] = { status: oneOf(v?.status, ASSET_STATUS, "todo"), owner: str(v?.owner, 120), link: str(v?.link, 2000), body: str(v?.body, 60000), updatedBy: str(v?.updatedBy, 40) };
	}
	const scores = {};
	for (const f of RUBRIC) scores[f.id] = Number.isInteger(t.scores?.[f.id]) && t.scores[f.id] >= 0 && t.scores[f.id] <= 3 ? t.scores[f.id] : null;
	const reasons = {};
	for (const f of RUBRIC) reasons[f.id] = str(t.reasons?.[f.id], 400);
	const stages = Object.fromEntries(STAGES.map(([k]) => [k, Object.fromEntries(["baseline", "t7", "t30", "a7", "a30", "a90"].map((c) => [c, str(me.stages?.[k]?.[c], 40)]))]));
	const launch = {
		schema: 1,
		id: str(r.id, 64),
		name: str(r.name, 160) || "Untitled launch",
		slug,
		status: oneOf(r.status, LAUNCH_STATUS, "planning"),
		t0: validDate(r.t0) ? r.t0 : addDays(today(), 35),
		dri: str(r.dri, 120),
		// The overview every task carries to Linear. Empty means the message house one-liner (or the brief's first line).
		context: str(r.context, 2000),
		rollout: { full: r.rollout?.full === false ? false : r.rollout?.full === true ? true : null, note: str(r.rollout?.note, 1000) },
		brief: {
			description: str(b.description, 6000),
			persona: str(b.persona, 1000),
			job: str(b.job, 1000),
			alternative: str(b.alternative, 1000),
			evidence: str(b.evidence, 4000),
			plans: str(b.plans, 400),
			platforms: str(b.platforms, 400),
			regions: str(b.regions, 400),
			pricing: str(b.pricing, 1000),
			pricingDecided: bool(b.pricingDecided),
			outcome: str(b.outcome, 400),
			risks: str(b.risks, 4000),
			links: str(b.links, 2000),
		},
		tier: { scores, reasons, override: [1, 2, 3].includes(t.override) ? t.override : null, overrideReason: str(t.overrideReason, 1000) },
		items,
		custom: arr(r.custom).filter((c) => c && c.id && c.text).map((c) => ({ id: str(c.id, 64), phase: PHASES.some((p) => p.id === c.phase) ? c.phase : "build", text: str(c.text, 400), role: ROLES.includes(c.role) ? c.role : "DRI", due: Number.isInteger(c.due) ? c.due : -5, after: ids(arr(c.after), c.id), ...(Array.isArray(c.ctx) ? { ctx: ctxKeys(c.ctx) } : {}) })),
		message: {
			status: m.status === "approved" ? "approved" : "draft",
			approvedAt: str(m.approvedAt, 40),
			featureName: str(m.featureName, 120),
			oneLiner: str(m.oneLiner, 200),
			elevator: str(m.elevator, 800),
			promise: str(m.promise, 400),
			pillars: arr(m.pillars).slice(0, 5).map((p) => ({ claim: str(p?.claim, 400), proof: str(p?.proof, 800), approved: bool(p?.approved) })),
			forWho: str(m.forWho, 600),
			notFor: str(m.notFor, 600),
			before: str(m.before, 600),
			after: str(m.after, 600),
			objections: arr(m.objections).slice(0, 10).map((o) => ({ q: str(o?.q, 400), a: str(o?.a, 1000) })),
			useWords: str(m.useWords, 600),
			avoidWords: str(m.avoidWords, 600),
			limits: str(m.limits, 1500),
			ctas: { prospect: str(m.ctas?.prospect, 200), customer: str(m.ctas?.customer, 200), ineligible: str(m.ctas?.ineligible, 200), churned: str(m.ctas?.churned, 200) },
			quotes: str(m.quotes, 3000),
		},
		assets,
		measure: {
			primary: str(me.primary, 400),
			activation: str(me.activation, 800),
			window: str(me.window, 40) || "14 days",
			eligibleCount: str(me.eligibleCount, 40),
			stages,
			events: (Array.isArray(me.events) ? me.events : defaultEvents(slug)).slice(0, 40).map((e) => ({ name: str(e?.name, 120), trigger: str(e?.trigger, 400), props: str(e?.props, 400), staging: bool(e?.staging), prod: bool(e?.prod) })),
			guardrails: (Array.isArray(me.guardrails) ? me.guardrails : DEFAULT_GUARDRAILS.map((metric) => ({ metric }))).slice(0, 12).map((g) => ({ metric: str(g?.metric, 300), baseline: str(g?.baseline, 40), threshold: str(g?.threshold, 40), actual: str(g?.actual, 40) })),
			holdout: str(me.holdout, 40),
			utm: str(me.utm, 600) || `utm_source={platform}&utm_medium={owned|paid|social|email|inapp|employee|creator}&utm_campaign=launch_${slug.replace(/-/g, "_")}&utm_content={variant}`,
			channels: arr(me.channels).slice(0, 20).map((c) => ({ channel: str(c?.channel, 80), exposed: str(c?.exposed, 20), discovered: str(c?.discovered, 20), activated: str(c?.activated, 20), cost: str(c?.cost, 20) })),
			readouts: Object.fromEntries(["7", "30", "90"].map((k) => [k, { verdict: oneOf(me.readouts?.[k]?.verdict, [["", ""], ["on_track", ""], ["behind", ""], ["ahead", ""]], ""), recommendation: str(me.readouts?.[k]?.recommendation, 40), notes: str(me.readouts?.[k]?.notes, 8000), at: str(me.readouts?.[k]?.at, 40) }])),
		},
		feedback: {
			at: str(r.feedback?.at, 40),
			summary: str(r.feedback?.summary, 4000),
			items: arr(r.feedback?.items).slice(0, 60).map((f) => ({ severity: ["blocker", "high", "medium", "info"].includes(f?.severity) ? f.severity : "medium", area: str(f?.area, 60), text: str(f?.text, 1200), fix: str(f?.fix, 1200), owner: str(f?.owner, 60), item: str(f?.item, 64), resolved: bool(f?.resolved) })),
		},
		video: normalizeVideo(r.video),
		people: arr(r.people).filter((x) => x && x.id && (x.name || x.email)).slice(0, 60).map((x) => ({ id: str(x.id, 64), name: str(x.name, 120), email: str(x.email, 200).trim().toLowerCase(), title: str(x.title, 120), capacity: str(x.capacity, 40), linearUserId: str(x.linearUserId, 64) })),
		staffing: Object.fromEntries(ROLES.map((k) => [k, arr(r.people).some((x) => x?.id && x.id === r.staffing?.[k]) ? r.staffing[k] : ""]).filter(([, v]) => v)),
		sync: { linear: normalizeLinear(r.sync?.linear) },
		// The portal project a hosted launch belongs to (the GrowthCast client portal). Empty for local launches.
		project: { id: str(r.project?.id, 128), name: str(r.project?.name, 160) },
		retro: { outcome: str(r.retro?.outcome, 2000), worked: str(r.retro?.worked, 6000), didnt: str(r.retro?.didnt, 6000), gaps: str(r.retro?.gaps, 6000), benchmarks: str(r.retro?.benchmarks, 4000) },
		createdAt: str(r.createdAt, 40),
		updatedAt: str(r.updatedAt, 40),
	};
	return { launch, errors };
}

function normalizeVideo(x) {
	const v = x ?? {};
	const approvers = Object.fromEntries(VIDEO_APPROVERS.map(([role]) => [role, { status: ["pending", "approved", "changes"].includes(v.approvers?.[role]?.status) ? v.approvers[role].status : "pending", note: str(v.approvers?.[role]?.note, 1000), at: str(v.approvers?.[role]?.at, 40) }]));
	return {
		format: VIDEO_FORMATS.some(([k]) => k === v.format) ? v.format : "",
		length: str(v.length, 40),
		hook: str(v.hook, 400),
		concept: str(v.concept, 3000),
		talent: str(v.talent, 400),
		music: str(v.music, 400),
		tools: str(v.tools, 400),
		rights: { music: bool(v.rights?.music), talent: bool(v.rights?.talent), paid: bool(v.rights?.paid) },
		approvers,
		rounds: arr(v.rounds).slice(0, 12).map((x) => ({ at: str(x?.at, 40), link: str(x?.link, 1000), reviewer: str(x?.reviewer, 120), decision: ["changes", "approved", ""].includes(x?.decision) ? x.decision : "", notes: str(x?.notes, 6000) })),
		master: str(v.master, 1000),
		archive: str(v.archive, 1000),
		deliverables: Object.fromEntries(VIDEO_DELIVERABLES.map((d) => [d.id, { status: oneOf(v.deliverables?.[d.id]?.status, DELIVERABLE_STATUS, "todo"), link: str(v.deliverables?.[d.id]?.link, 1000), captions: bool(v.deliverables?.[d.id]?.captions) }])),
		handoff: Object.fromEntries(VIDEO_HANDOFFS.map((h) => [h.id, { sent: bool(v.handoff?.[h.id]?.sent), link: str(v.handoff?.[h.id]?.link, 1000) }])),
	};
}

function normalizeLinear(x) {
	const o = x ?? {};
	const issues = {};
	for (const [k, v] of Object.entries(o.issues ?? {})) if (v?.id) issues[str(k, 64)] = { id: str(v.id, 64), identifier: str(v.identifier, 40), url: str(v.url, 400), state: str(v.state, 40), syncedAt: str(v.syncedAt, 40) };
	const milestones = {};
	for (const [k, v] of Object.entries(o.milestones ?? {})) if (PHASES.some((p) => p.id === k) && v) milestones[k] = str(v, 64);
	// "<blocker key>><blocked key>" → the Linear relation id the sync made for that dependency.
	const relations = {};
	for (const [k, v] of Object.entries(o.relations ?? {})) if (/^[^>]+>[^>]+$/.test(k) && v) relations[str(k, 140)] = str(v, 64);
	return { teamId: str(o.teamId, 64), teamName: str(o.teamName, 120), projectId: str(o.projectId, 64), projectUrl: str(o.projectUrl, 400), syncedAt: str(o.syncedAt, 40), pulledAt: str(o.pulledAt, 40), milestones, issues, relations };
}

// --- Derived values ---
export function tierScore(l) {
	const vals = RUBRIC.map((f) => l.tier.scores[f.id]);
	return { total: vals.reduce((a, v) => a + (v ?? 0), 0), complete: vals.every((v) => v != null) };
}
export function tierOf(l) {
	if (l.tier.override) return l.tier.override;
	const { total, complete } = tierScore(l);
	return complete ? tierFromScore(total) : null;
}
// Until the launch is scored, show the T1 superset so nothing is hidden.
export const effectiveTier = (l) => tierOf(l) ?? 1;

// Who's accountable for an item: an explicit owner that names someone on the roster, else whoever is staffed on its role.
export const personById = (l, id) => l.people.find((p) => p.id === id) ?? null;
export function ownerOf(l, role, owner = "") {
	const o = owner.trim().toLowerCase();
	if (o) return l.people.find((p) => p.name.toLowerCase() === o || p.email === o) ?? null;
	return personById(l, l.staffing[role]);
}

// An item's own dependency list for this launch: the launch's edit, else the default.
export const afterOf = (l, id) => {
	const c = l.custom.find((x) => x.id === id);
	return c ? c.after : Array.isArray(l.items[id]?.after) ? l.items[id].after : (itemById[id]?.after ?? []);
};
export const ctxOf = (l, id) => {
	const c = l.custom.find((x) => x.id === id);
	const own = c ? c.ctx : l.items[id]?.ctx;
	return Array.isArray(own) ? own : ctxDefault(id, l.items[id]?.role || c?.role || itemById[id]?.role);
};
// Dependencies on items this launch doesn't have (another tier, or removed) pass through to what those items wait on,
// so the chain never breaks. Returns the direct ones and the passed-through ones separately.
function resolveAfter(l, id, present, seen = new Set([id]), depth = 0) {
	const direct = [];
	const through = [];
	for (const p of afterOf(l, id)) {
		if (seen.has(p)) continue;
		seen.add(p);
		if (present.has(p)) (depth ? through : direct).push(p);
		else through.push(...resolveAfter(l, p, present, seen, depth + 1).all);
	}
	return { direct, through: through.filter((p) => !direct.includes(p)), all: [...new Set([...direct, ...through])] };
}
// A dependency loop in this launch, as a list of item ids, or null.
export function dependencyCycle(l, override = {}) {
	const after = (id) => override[id] ?? afterOf(l, id);
	const all = [...ITEMS.map((i) => i.id), ...l.custom.map((c) => c.id)];
	const state = {};
	const visit = (id, path) => {
		if (state[id] === 2) return null;
		if (state[id] === 1) return [...path.slice(path.indexOf(id)), id];
		state[id] = 1;
		for (const p of after(id)) {
			const loop = visit(p, [...path, id]);
			if (loop) return loop;
		}
		state[id] = 2;
		return null;
	};
	for (const id of all) {
		const loop = visit(id, []);
		if (loop) return loop;
	}
	return null;
}

export function itemsFor(l) {
	const tier = effectiveTier(l);
	const custom = l.custom.map((c) => ({ ...c, tiers: [1, 2, 3], custom: true }));
	const list = [...ITEMS, ...custom]
		// Gates can't be removed: waive them instead, with a reason.
		.filter((i) => i.tiers.includes(tier) && !(l.items[i.id]?.removed && !(i.gate === true || (i.gate === 1 && tier === 1))));
	const present = new Set(list.map((i) => i.id));
	const resolved = Object.fromEntries(list.map((i) => [i.id, resolveAfter(l, i.id, present)]));
	// A passed-through dependency that another dependency already waits on is redundant, so it's dropped.
	const memo = {};
	const ancestors = (id, path = new Set()) => {
		if (memo[id]) return memo[id];
		if (path.has(id)) return new Set();
		path.add(id);
		const a = new Set();
		for (const p of resolved[id]?.all ?? []) {
			a.add(p);
			for (const x of ancestors(p, path)) a.add(x);
		}
		path.delete(id);
		return (memo[id] = a);
	};
	const afterIn = (id) => {
		const { direct, through } = resolved[id];
		const kept = [...direct, ...new Set(through)];
		return kept.filter((p) => direct.includes(p) || !kept.some((q) => q !== p && ancestors(q).has(p)));
	};
	const out = list
		.map((i) => {
			const st = l.items[i.id] ?? { status: "todo", owner: "", due: "", evidence: "", note: "" };
			const planned = weekday(addDays(l.t0, i.due), i.due > 0);
			const due = st.due || planned;
			const open = !["done", "waived", "na"].includes(st.status);
			const gate = i.gate === true || (i.gate === 1 && tier === 1);
			const person = ownerOf(l, st.role || i.role, st.owner);
			const { removed, after: _after, ctx: _ctx, ...edits } = st;
			return { ...i, ...edits, def: i, edited: !!(st.text || st.role || st.phase || st.after || st.ctx), gate, planned, due, open, overdue: open && due < today(), person, ownerName: person?.name || st.owner || "", issue: l.sync.linear.issues[i.id] ?? null, after: afterIn(i.id), ctx: ctxOf(l, i.id), context: st.context || i.context || "" };
		})
		.sort((a, b) => PHASES.findIndex((p) => p.id === a.phase) - PHASES.findIndex((p) => p.id === b.phase) || a.due.localeCompare(b.due));
	// What each item still waits on (open dependencies) and what it blocks.
	const byId = Object.fromEntries(out.map((i) => [i.id, i]));
	for (const i of out) {
		i.waitingOn = i.after.filter((p) => byId[p]?.open);
		i.blocks = out.filter((x) => x.after.includes(i.id)).map((x) => x.id);
	}
	return out;
}
export const assetsFor = (l) => ASSETS.filter((a) => a.tiers.includes(effectiveTier(l))).map((a) => ({ ...a, ...(l.assets[a.id] ?? { status: "todo", owner: "", link: "", body: "" }) }));

export function progress(l) {
	const items = itemsFor(l);
	const counted = items.filter((i) => i.status !== "na");
	const done = counted.filter((i) => ["done", "waived"].includes(i.status)).length;
	return { total: counted.length, done, pct: counted.length ? Math.round((100 * done) / counted.length) : 0, overdue: items.filter((i) => i.overdue).length, items };
}

const VANITY = /\b(view|views|impression|impressions|click|clicks|ctr|awareness|reach|open rate|opens|likes|followers|engagement rate|traffic|visits)\b/i;
// The studio's own lint: what the kickoff and readiness skills would flag. severity: error | warn | info.
export function checks(l, others = []) {
	const out = [];
	const add = (severity, area, text, item) => out.push({ severity, area, text, item });
	const tier = tierOf(l);
	const days = daysBetween(today(), l.t0);
	if (!tier) add("warn", "Brief", "Score the tier. Until then the checklist shows every T1 item.");
	const loop = dependencyCycle(l);
	if (loop) add("error", "Checklist", `Dependency loop: ${loop.join(" → ")}. Remove one of these dependencies.`, loop[0]);
	const listed = itemsFor(l);
	const byId = Object.fromEntries(listed.map((i) => [i.id, i]));
	for (const i of listed) {
		const late = i.open ? i.after.filter((p) => byId[p].open && byId[p].due > i.due) : [];
		if (late.length) add("warn", "Checklist", `“${i.text.slice(0, 60)}” is due ${fmtDate(i.due)}, before ${late.map((p) => `“${byId[p].text.slice(0, 40)}” (${fmtDate(byId[p].due)})`).join(", ")}, which it waits on.`, i.id);
	}
	if (!l.dri.trim()) add("error", "Brief", "No launch DRI. One person has to own the launch.");
	else if (/founder|ceo/i.test(l.dri)) add("warn", "Brief", "The DRI looks like the founder. Founders approve; someone else should run the launch.");
	if (l.rollout.full === false) add("error", "Brief", "Rollout won't reach 100% of the announced audience by T-0. Narrow the announcement or move the date.", "rollout-plan");
	if (l.rollout.full == null) add("warn", "Brief", "Confirm whether 100% of the announced audience has access at T-0.", "rollout-plan");
	if (!l.brief.pricingDecided && days < 14 && days > -1) add("error", "Brief", `Pricing / packaging is undecided ${days} days out.`, "packaging");
	if (tier === 1 && !l.brief.evidence.trim()) add("error", "Brief", "A T1 with no customer evidence. Find proof before committing founder and paid attention.", "evidence");
	if (!l.measure.primary.trim()) add("warn", "Measure", "No primary success metric yet.", "metric");
	else if (VANITY.test(l.measure.primary) && !/activat/i.test(l.measure.primary)) add("error", "Measure", "The primary metric reads like a vanity metric. Measure activation, not exposure.", "metric");
	if (!l.measure.activation.trim()) add("warn", "Measure", "Define activation: the smallest repeatable action that delivers the value.", "metric");
	if (l.measure.events.length && !l.measure.events.some((e) => /entry_point/.test(e.props))) add("warn", "Measure", "No event carries entry_point, so adoption can't be attributed to channels.", "events");
	if (tier === 1 && !l.measure.holdout.trim()) add("warn", "Measure", "T1 with no holdout. Lifecycle and paid lift won't be measurable.", "holdout");
	if (l.message.status !== "approved" && days <= 14) add(days <= 7 ? "error" : "warn", "Messaging", "Message house isn't approved yet.", "message-house");
	l.message.pillars.forEach((p, i) => p.claim && !p.proof.trim() && add("warn", "Messaging", `Pillar ${i + 1} has no proof. Add a number, quote or demo moment, or cut it.`, "message-house"));
	if (l.message.featureName && /[A-Z]{2,}[a-z]*\d|v\d|_|^[a-z]+[A-Z]/.test(l.message.featureName)) add("warn", "Messaging", "The feature name looks like internal jargon.", "name");
	for (const o of others) {
		if (o.id === l.id || !o.t0 || o.status === "closed") continue;
		const ot = o.tier ?? 3;
		if (ot <= 2 && (tier ?? 1) <= 2 && Math.abs(daysBetween(o.t0, l.t0)) <= 7) add("warn", "Calendar", `“${o.name}” (T${ot}) launches ${fmtDate(o.t0)}, within 7 days.`, "calendar");
	}
	if ((tier ?? 1) <= 2) {
		const v = l.video;
		const its = Object.fromEntries(itemsFor(l).map((i) => [i.id, i]));
		if (!v.format && days <= 21) add("warn", "Video", "No video format chosen. The brief is due now.", "video-brief");
		if (v.rounds.length >= 3 && v.rounds.at(-1)?.decision !== "approved") add("warn", "Video", `${v.rounds.length} review rounds and still no approval. Lock the script or cut scope.`, "video-review");
		if (its["ui-freeze"]?.open && !its["video-production"]?.open) add("warn", "Video", "Production is marked done before the UI froze. Recheck the capture against the final UI.", "ui-freeze");
		if (its["ui-freeze"]?.overdue && its["video-production"]?.open) add("error", "Video", "UI isn't frozen and production is due. The video will show unfinished UI or slip.", "ui-freeze");
		const pending = VIDEO_APPROVERS.filter(([r]) => v.approvers[r].status !== "approved").map(([r]) => r);
		if (its["video-review"] && today() >= its["video-review"].due && pending.length) add("warn", "Video", `Video sign-off still pending from ${pending.join(", ")}.`, "video-review");
		if ((tier === 1 || tier === 2) && v.deliverables.ads.status !== "todo" && !v.rights.paid) add("error", "Video", "Paid cuts are in progress but music and talent aren't cleared for paid use.", "video-final");
		if (days <= 5 && days >= 0 && !["ready", "live"].includes(v.deliverables.hero.status)) add("error", "Video", `Hero cut isn't ready ${days} days before launch.`, "video-final");
	}
	const w = workload(l);
	const unstaffed = w.roles.filter((r) => !r.person && r.open);
	if (l.people.length && unstaffed.length) add("warn", "Staffing", `Nobody staffed for ${unstaffed.map((r) => `${r.role} (${r.open})`).join(", ")}.`);
	else if (!l.people.length && (tier ?? 1) <= 2) add("info", "Staffing", "Add the team on the Staffing tab so every item has a named owner.");
	for (const p of w.people) {
		if (w.openTotal >= 10 && p.open / w.openTotal > 0.4 && p.roles.length > 1) add("warn", "Staffing", `${p.name} owns ${p.open} of ${w.openTotal} open items (${p.roles.join(", ")}). Spread the load.`);
		if (p.peakWeek && p.peakWeek.count >= 8) add("warn", "Staffing", `${p.name} has ${p.peakWeek.count} items due the week of ${fmtDate(p.peakWeek.week)}.`);
	}
	if (l.sync.linear.projectId && l.people.some((p) => w.people.find((x) => x.id === p.id)?.open && !p.email)) add("info", "Staffing", "Some owners have no email, so their Linear issues will be unassigned.");
	const p = progress(l);
	if (p.overdue) add("warn", "Checklist", `${p.overdue} item${p.overdue > 1 ? "s are" : " is"} overdue.`);
	return out;
}

// Hard gates: any failing one means NO-GO.
export function readiness(l) {
	const items = itemsFor(l);
	const by = Object.fromEntries(items.map((i) => [i.id, i]));
	const ok = (id) => !by[id] || ["done", "waived"].includes(by[id].status);
	const gates = [
		{ id: "rollout", label: "Feature at the agreed rollout for the announced audience", ok: ok("rollout-ready") && l.rollout.full !== false, item: "rollout-ready" },
		{ id: "events", label: "Primary-metric events verified in production", ok: ok("events") && l.measure.events.filter((e) => e.name).every((e) => e.prod), item: "events" },
		{ id: "docs", label: "KB article and support pack ready and shared with support", ok: ok("kb") && ok("support-pack"), item: "kb" },
		{ id: "message", label: "Message house approved", ok: l.message.status === "approved", item: "message-house" },
	];
	if (effectiveTier(l) <= 2) gates.push({ id: "video", label: "Launch video approved, hero cut ready", ok: ok("video-final") && ["ready", "live"].includes(l.video.deliverables.hero.status), item: "video-final" });
	if (effectiveTier(l) === 1) gates.push({ id: "rollback", label: "Rollback comms drafted", ok: ok("rollback-comms"), item: "rollback-comms" });
	const blockers = items.filter((i) => ["decide", "narrative", "build", "gonogo"].includes(i.phase) && i.open && i.id !== "readiness");
	const waived = items.filter((i) => i.status === "waived");
	const redTeam = l.feedback.items.filter((f) => f.severity === "blocker" && !f.resolved);
	const verdict = gates.some((g) => !g.ok) || redTeam.length || blockers.length ? "no-go" : waived.length ? "go-waivers" : "go";
	return { gates, blockers, waived, redTeam, verdict };
}
// Per-person load across this tier's checklist and assets, plus roles the plan needs that nobody holds.
export function workload(l) {
	const items = itemsFor(l);
	const assets = assetsFor(l);
	const week = (d) => addDays(d, -((new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7));
	const people = l.people.map((p) => {
		const mine = items.filter((i) => i.person?.id === p.id);
		const open = mine.filter((i) => i.open);
		const weeks = {};
		for (const i of open) weeks[week(i.due)] = (weeks[week(i.due)] ?? 0) + 1;
		const peak = Object.entries(weeks).sort((a, b) => b[1] - a[1])[0] ?? null;
		return {
			...p,
			roles: ROLES.filter((r) => l.staffing[r] === p.id),
			items: mine,
			open: open.length,
			done: mine.length - open.length,
			overdue: open.filter((i) => i.overdue).length,
			assets: assets.filter((a) => (a.owner ? a.owner.toLowerCase() === p.name.toLowerCase() : l.staffing[a.role] === p.id)).length,
			peakWeek: peak ? { week: peak[0], count: peak[1] } : null,
		};
	});
	const needed = [...new Set(items.map((i) => i.role))];
	const roles = needed.map((r) => ({ role: r, person: personById(l, l.staffing[r]), items: items.filter((i) => i.role === r).length, open: items.filter((i) => i.role === r && i.open).length }));
	const unassigned = items.filter((i) => !i.person);
	return { people, roles, unassigned, openTotal: items.filter((i) => i.open).length };
}

export const VERDICT = { go: "GO", "go-waivers": "GO WITH WAIVERS", "no-go": "NO-GO" };

// A short listing row, used by the portfolio and collision checks.
export const summary = (l) => {
	const p = progress(l);
	return { id: l.id, name: l.name, status: l.status, t0: l.t0, tier: tierOf(l), dri: l.dri, pct: p.pct, overdue: p.overdue, updatedAt: l.updatedAt, project: l.project };
};
