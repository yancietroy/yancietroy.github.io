import { assetPath } from "@/lib/assetPath";

// Every claim here must trace to ../troy-job-search/profile.md, the résumé, or the
// grocerybudget / ringrise repos. Metrics: approved durable ones only (see CLAUDE.md).

/** "archive": kept and reachable by URL, but not listed on the home page or in the sitemap (2026-12-18). */
export type ProjectGroup = "product" | "work" | "more" | "archive";

export interface Theme {
  /** Band background. Keep it deep: the site is dark and bright bands glare. */
  bg: string;
  /** Text on the band */
  fg: string;
  /** Accent used for rules and links on the band */
  accent: string;
  /** Soft tint for image frames on light pages */
  soft: string;
}

export interface Shot {
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
  /** A single phone screen: shown three to a row instead of two */
  phone?: boolean;
  /** Full-bleed artwork that should fill its frame (cropped) rather than sit inside it */
  bleed?: boolean;
}

export interface Decision {
  title: string;
  body: string;
}

export interface DeepDiveSection {
  heading: string;
  body: readonly string[];
  shots?: readonly Shot[];
}

/** A long-form story about one feature, shown between the decisions and the screens. */
export interface DeepDive {
  title: string;
  intro: string;
  sections: readonly DeepDiveSection[];
}

export interface PortfolioProject {
  slug: string;
  /** One short approved stat for the home page card */
  highlight?: string;
  name: string;
  group: ProjectGroup;
  /** One sentence: what it is, in plain words */
  summary: string;
  role: string;
  period?: string;
  platform: string;
  builtWith?: string;
  theme: Theme;
  cover: Shot;
  /** Home card slides after the cover. Defaults to the first regular-width gallery shots. */
  preview?: readonly Shot[];
  /** Approved, durable proof points */
  proof: readonly string[];
  /** The situation, in two to four sentences */
  context: string;
  /** What Troy owned */
  scope: readonly string[];
  decisions: readonly Decision[];
  gallery: readonly Shot[];
  /** How it was built, for things Troy built himself */
  build?: string;
  deepDive?: DeepDive;
  links?: readonly { label: string; href: string }[];
}

const img = (slug: string, file: string) => assetPath(`/work/${slug}/${file}`);

export const projects: readonly PortfolioProject[] = [
  {
    slug: "grocerybudget",
    highlight: "30,000+ users",
    name: "GroceryBudget",
    group: "product",
    summary: "A grocery budgeting app that shows what a trip costs while you're still in the aisle.",
    role: "Solo designer and builder: product design, build and growth",
    period: "Live since 2025",
    platform: "iOS and Android",
    builtWith: "React Native, Expo, TypeScript, Firebase",
    theme: { bg: "#0b5d45", fg: "#f2fbf5", accent: "#7fd6a0", soft: "#dcefe2" },
    cover: { src: img("grocerybudget", "hero-v18.webp"), alt: "Three GroceryBudget screens: weekly insights, an active cart and a trip recap", caption: "Insights, an active cart, and a trip recap." },
    proof: [
      "30,000+ users on the App Store and Google Play",
      "Reached #1 in US App Store search for “grocery budget”",
    ],
    context:
      "Budgeting apps tell you what you spent after you've spent it. In the store, people keep a running total in a calculator or the notes app, which one early reviewer called going “back and forth.” GroceryBudget puts the budget, the running total and what's left on the same screen as the list, so the decision happens at the shelf, not at the register.",
    scope: ["Product strategy", "UX and UI", "Design system", "Build and releases", "Pricing and paywall", "Analytics and experiments", "App Store optimization", "Marketing site"],
    decisions: [
      {
        title: "Design for one hand in the aisle",
        body: "Budget, spent and remaining stay pinned at the top of every cart. Items are grouped by category and checked off with a thumb. Everything else waits until the trip is over.",
      },
      {
        title: "Offline is the default",
        body: "Supermarkets have bad signal. The list lives on the phone and syncs through Firebase when a connection comes back, so the app never stalls mid-trip.",
      },
      {
        title: "Make adding items almost free",
        body: "Typing every item and price is the tedious part of any list app. Voice entry, AI price-tag scanning and receipt scanning mean a whole trip can be logged from one photo.",
      },
      {
        title: "Grow with data, not more features",
        body: "Cohort analysis showed most installs came from a market that rarely paid. I moved acquisition to the US, rebuilt the paywall and tested pricing in RevenueCat and PostHog. Conversion to paid went up 9x.",
      },
    ],
    gallery: [
      { src: img("grocerybudget", "store-screenshots-v18.webp"), alt: "Six App Store screenshots for GroceryBudget", caption: "The App Store screenshot set. I design and test these as part of the product.", wide: true },
      { src: img("grocerybudget", "add-items.webp"), alt: "The add-items sheet next to the camera scanning a potato chips shelf label", caption: "Scan a shelf label, say the list out loud, or paste it in. Prices fill in." },
      { src: img("grocerybudget", "receipt-scan.webp"), alt: "A receipt being scanned and the parsed list of 47 items", caption: "Receipt scanning turns a 47-item receipt into a reviewed trip." },
      { src: img("grocerybudget", "cart.webp"), alt: "An active cart with budget, spent and remaining", caption: "The cart, built for a thumb and a glance.", phone: true },
      { src: img("grocerybudget", "insights-v18.webp"), alt: "Weekly insights with total spent and recent carts", caption: "Insights show where the money went, week by week.", phone: true },
      { src: img("grocerybudget", "price-memory.webp"), alt: "Rice prices at three stores, with the cheapest marked", caption: "Price memory: what an item cost at each store.", phone: true },
      { src: img("grocerybudget", "marketing-site.webp"), alt: "The grocerybudget.app home page", caption: "grocerybudget.app, which I also design, write and run.", wide: true },
    ],
    deepDive: {
      title: "Three paywall tests, and why I shipped the ones that looked worse",
      intro:
        "After the onboarding and paywall redesign, I ran three tests on what to give away and how hard to push for the sale. Each had a pre-set rule for what would count as a win, so I couldn't talk myself into a result after the fact.",
      sections: [
        {
          heading: "Before: a feature tour",
          body: [
            "In March 2026 onboarding was four swipeable slides with a slogan each (\"Every grocery trip, planned and budgeted\", \"Your spending and savings, all in one place\") ending on Get Started. The slides explained features, but none of them said what Premium adds or how a trial works.",
          ],
          shots: [
            { src: img("grocerybudget", "onboarding-old-1.webp"), alt: "Old onboarding slide one: three budget cards and the line Every grocery trip, planned and budgeted", caption: "March 2026: slide one of a four-slide tour.", phone: true },
            { src: img("grocerybudget", "onboarding-old-4.webp"), alt: "Old onboarding slide four: total spent card, store price comparison and a Get Started button", caption: "Slide four of the old tour.", phone: true },
          ],
        },
        {
          heading: "After: the paywall explains the trial",
          body: [
            "The paywall now opens on a short video of the app being used in a real aisle, then answers the three questions people have before a trial: what do I get today, when will I be reminded, and what happens after. A Free vs Premium table and a simple savings chart sit below, and the price and button stay pinned at the bottom.",
          ],
          shots: [
            { src: img("grocerybudget", "paywall-now.webp"), alt: "Current paywall: app video in a supermarket aisle, Start a Free 7-Day Trial, a Today and Day 5 timeline, and a pinned Redeem your free week button", caption: "The paywall today: the app in an aisle, then the trial timeline.", phone: true },
            { src: img("grocerybudget", "paywall-plans.webp"), alt: "Lower paywall: Free vs Premium feature table and a chart of spending with and without GroceryBudget", caption: "Further down: what's free, what's Premium, and why it pays for itself.", phone: true },
          ],
        },
        {
          heading: "Free scans: does scarcity sell?",
          body: [
            "The theory was that removing the free label and receipt scans would push more people to pay. It did the opposite. Without the free scans, purchases per onboarded user fell from 15.5% to 9.9% (p ≈ 0.049).",
            "Paywall views were the same in both groups, 89% vs 91%. So scarcity didn't put the paywall in front of more people. It only stopped them using the feature that sells the app. I kept the free scans.",
          ],
        },
        {
          heading: "Free trial or no trial",
          body: [
            "On the yearly plan, no trial converted at 2.26% and the trial at 2.07%. At about two conversions a day, significance was out of reach, so I set a deadline up front and agreed to call it on direction. No trial shipped.",
          ],
        },
        {
          heading: "Hard or soft paywall",
          body: [
            "A hard paywall in onboarding brought 17% more payers (3.50% vs 2.98%), and more early revenue per customer. It looked like a win.",
            "But the difference was noise (p ≈ 0.52), it missed the +50% bar I set before starting, and day-7 retention was 59% lower. Most people who hit the hard wall and started a trial abandoned it. Trading the app's long-term users for a noisy bump wasn't worth it, so the soft paywall shipped.",
          ],
          shots: [
            { src: img("grocerybudget", "pricing-tests.webp"), alt: "Three result cards: free scans 15.5% vs 9.9%, no trial 2.26% vs trial 2.07%, hard paywall 3.50% vs soft 2.98%", caption: "The three tests and what shipped. Green is the variant that shipped.", wide: true },
          ],
        },
        {
          heading: "What I built from it",
          body: [
            "Three in four trials in the hard-paywall group were abandoned. So the paywall now shows a timeline of what happens and when, a reminder goes out on day five before the trial ends, and an exit survey asks people who close the paywall why, split by variant, so the next test starts from their reasons instead of my guesses.",
          ],
        },
      ],
    },
    build:
      "Designed in Figma and built in React Native and Expo with TypeScript and Firebase, with Claude Code doing the typing: I make the product and design calls, and I can take a design all the way to a shipped release myself. Scanning runs on the Gemini API behind Firebase Cloud Functions. I run the whole pipeline: analytics in PostHog, subscriptions in RevenueCat, releases to both stores, and the content site.",
    links: [{ label: "grocerybudget.app", href: "https://www.grocerybudget.app/" }],
  },
  {
    slug: "fifi",
    highlight: "Live on the App Store",
    name: "Fifi",
    group: "product",
    summary: "An iPhone alarm that rings like a call. Pick up, and a character reads you your morning.",
    role: "Solo designer and builder: product design and build",
    period: "Live since 2026",
    platform: "iOS",
    builtWith: "Expo, Swift, Firebase, Gemini",
    theme: { bg: "#06182e", fg: "#fff9d9", accent: "#ffee98", soft: "#0b2545" },
    cover: { src: img("fifi", "cover.webp"), alt: "Fifi waving beside the line “The alarm with something to say”", caption: "The alarm with something to say.", bleed: true },
    preview: [
      { src: img("fifi", "cast.webp"), alt: "Five of Fifi's ten characters on a windowsill", caption: "Ten voices. Pick who wakes you.", bleed: true },
      { src: img("fifi", "what-arrives.webp"), alt: "A call screen with weather, a reminder and headlines around it", caption: "Weather, headlines and the note you left yourself.", bleed: true },
      { src: img("fifi", "different-ways.webp"), alt: "Fifi Noir in a trench coat on the phone", caption: "Different ways to wake you up.", bleed: true },
    ],
    proof: [
      "Live on the App Store",
      "Ten characters, each with their own voice and script",
      "Built on AlarmKit, so the alarm rings with no signal",
    ],
    context:
      "An alarm's job ends the second you silence it. Then the phone already in your hand pulls you into whatever loaded first. Fifi keeps going: once the alarm stops, a character is on the line with the weather, a few headlines and any voice note you left yourself.",
    scope: ["Product strategy", "Interaction design", "Character and art direction", "Onboarding and paywall", "iOS build", "Voice and AI pipeline"],
    decisions: [
      {
        title: "Reliability over theatre",
        body: "CallKit would have shown a more literal incoming-call screen, but it needs a server to send a VoIP push. AlarmKit rings from the phone itself. An alarm that depends on a network isn't an alarm, so AlarmKit won.",
      },
      {
        title: "Ten characters, one dependable call",
        body: "Every caller follows the same structure: greeting, voice note, weather, news, sign-off. Voice, script and art make each one feel different. Every part is a switch, so the call is only as long as your morning.",
      },
      {
        title: "Let people hear it before they pay",
        body: "A phone call from a cartoon cat is an unfamiliar idea. Voice auditions and a full sample call come before the subscription screen, so people decide after they've heard it.",
      },
    ],
    gallery: [
      { src: img("fifi", "store-screenshots.webp"), alt: "Six App Store screenshots for Fifi", caption: "The App Store screenshot set.", wide: true },
      { src: img("fifi", "call-morning.webp"), alt: "Fifi on the call screen saying “Good morning, Troy. It's Tuesday!”", caption: "Pick up, and the briefing starts with your name.", phone: true },
      { src: img("fifi", "call-sergeant.webp"), alt: "A drill-sergeant caller in a home gym saying “Rain until noon. Take an umbrella.”", caption: "Another caller, another room. Same briefing, in character.", phone: true },
      { src: img("fifi", "streak.webp"), alt: "The Your mornings screen showing a one-day streak", caption: "Every morning you pick up counts toward a streak.", phone: true },
      { src: img("fifi", "what-arrives.webp"), alt: "A call screen with weather, a reminder and headlines around it", caption: "What arrives: a hello, your forecast and headlines, then your own voice note." },
      { src: img("fifi", "how-it-works.webp"), alt: "Four steps beside the Edit alarm screen", caption: "Set the time, pick a sound, choose who calls, edit the briefing." },
      { src: img("fifi", "cast.webp"), alt: "Five of Fifi's ten characters on a windowsill", caption: "Ten callers, each with their own voice and script.", wide: true, bleed: true },
      { src: img("fifi", "note.webp"), alt: "The Record a voice screen with a cat holding a recorder", caption: "Record a voice note for yourself, and it plays in the call." },
      { src: img("fifi", "different-ways.webp"), alt: "Fifi Noir in a trench coat on the phone", caption: "A warm hello, a whisper or a drill sergeant." },
    ],
    build:
      "An Expo app with Swift for AlarmKit, Live Activities and the Dynamic Island. Briefings come from Firebase Cloud Functions: Gemini writes each character's script and ElevenLabs or Cartesia voices it. There are no accounts, so App Check with App Attest keeps strangers off the API. RevenueCat runs the subscription and PostHog the analytics.",
    links: [{ label: "callfifi.app", href: "https://callfifi.app/" }],
  },
  {
    slug: "velaro",
    highlight: "Design system adopted platform-wide",
    name: "Velaro",
    group: "work",
    summary: "Inbox, AI chatbots, workflow automation and reporting for a customer-engagement platform.",
    role: "Product Designer",
    period: "Nov 2023 to May 2026",
    platform: "Web, B2B SaaS",
    theme: { bg: "#0f2554", fg: "#f3f8ff", accent: "#bcd6ff", soft: "#e6effd" },
    cover: { src: img("velaro", "cover.webp"), alt: "Velaro's chatbot settings, reports, workflow builder and inbox", caption: "Chatbot settings, reporting, the workflow builder and the agent inbox." },
    proof: [
      "Owned design from Figma spec to release for the inbox, chat widget and admin",
      "Built the Tailwind-based design system used across the platform",
      "Wrote the requirements and acceptance criteria, and reviewed builds against Figma",
    ],
    context:
      "Velaro lets support teams answer live chat, SMS, WhatsApp and calls from one place, with AI chatbots handling the first reply. I joined as a product designer and owned core surfaces from Figma through release, working with engineering every day. Over time my role grew to cover requirements, acceptance criteria, QA and integrations. I worked alongside another product designer and reported to Velaro's director of CX; the screens on this page are ones I designed or co-designed. Velaro didn't share product metrics with its design contractors, so this case study shows decisions and shipped work rather than numbers.",
    scope: ["Agent inbox", "Chat window and Chat Window Designer", "AI chatbot builder and knowledge training", "Visual workflow builder", "IVR and sentiment analysis", "Reporting and SLA", "Admin and settings", "Design system"],
    decisions: [
      {
        title: "Design the system, not the screen",
        body: "The chatbot builder, workflow builder and IVR are tools people configure, so most of the work was mapping states, branches and failures before drawing anything. What happens when the bot can't answer? It hands off to a person, triggered by phrases the admin controls.",
      },
      {
        title: "Replacing a builder nobody wanted to use",
        body: "The workflow builder I inherited looked like software from the early 2000s and was hard to follow: admins couldn't tell what a workflow would do until it ran. I redesigned it as a visual canvas where every trigger, message, branch and question is a block you can read top to bottom, with logs that show every run, including the ones that failed and why.",
      },
      {
        title: "Show the result next to every setting",
        body: "The Chat Window Designer and chatbot builder keep a live preview beside each control. An admin changing a color, a greeting or a WhatsApp option sees what their customer will see, without publishing to find out.",
      },
      {
        title: "One component library for old and new",
        body: "Legacy pages and new features had drifted apart. I built and maintained a Tailwind-based design system that engineering adopted across the platform, so new work and old pages converged on the same parts.",
      },
    ],
    deepDive: {
      title: "Teaching a support bot when to stop talking",
      intro:
        "Velaro's AI chatbot answers the first message on a customer's website, SMS or WhatsApp. I co-designed, with one other designer, how admins train it, how they check what it learned, and what happens when it doesn't know the answer.",
      sections: [
        {
          heading: "The problem",
          body: [
            "A bot that answers wrong is worse than no bot. Admins didn't trust AI answers they couldn't see, and customers got stuck when the bot guessed. We needed three things: easy ways to feed the bot good content, a way to check what it learned, and a clean exit to a person when it's out of its depth.",
          ],
        },
        {
          heading: "Research and benchmarks",
          body: [
            "I benchmarked how Intercom, Tidio, SleekFlow and Freshchat handle bot training and handoff, and read up on how support teams actually use chatbots and where customers give up on them. Most tools made training easy and review hard, and handoff often meant starting over. Those became the two things we wouldn't do.",
            "From there I brainstormed directions, mapped the flows, and took them through several rounds of review with my manager before anything went to engineering.",
          ],
        },
        {
          heading: "Every state gets a designed answer",
          body: [
            "Before drawing screens I listed the states a conversation can be in: the bot knows the answer, it doesn't, a person is being connected, nobody is free yet, and the agent joins. Each one needed its own design, not a generic error.",
            "When the bot doesn't know, it says so and offers a person instead of guessing. The agent joins the same thread and sees the whole conversation, so the customer never repeats themselves. If nobody is free, the queue offers email, a call, WhatsApp, Messenger or SMS instead of a dead wait.",
          ],
          shots: [
            { src: img("velaro", "chatbot-states.webp"), alt: "Five chat window states: bot greeting, bot can't answer, connecting, in queue with other channels, agent joins the same thread", caption: "The five states, from the bot's greeting to an agent picking up the same thread.", wide: true },
          ],
        },
        {
          heading: "Training it, and checking what AI writes",
          body: [
            "Admins train the bot from a website, sitemap, files, FAQs or plain text, all in one tab, with a table showing what's trained and what's still processing. AI can draft FAQ answers from that content, but nothing trains until a person has edited or deleted each one.",
          ],
          shots: [
            { src: img("velaro", "chatbot-training.webp"), alt: "The chatbot Training tab with data sources and a table of trained data and processing status", caption: "One Training tab for every source, with the status of each one." },
            { src: img("velaro", "ai-faq-review.webp"), alt: "AI-generated FAQ answers, each with edit and delete, above Regenerate and Upload and Train", caption: "AI drafts the answers. A person approves them before the bot learns." },
          ],
        },
        {
          heading: "Measuring it",
          body: [
            "Bot reports split conversations into resolved, transferred and abandoned, and compare bot and agent ratings, so a team can see where the bot helps and where it should hand off sooner.",
          ],
          shots: [
            { src: img("velaro", "chatbot-reports.webp"), alt: "AI chatbot report with resolution, transfer and abandonment rates and bot resolution versus agent handover", caption: "Resolution, transfer and abandonment, and how often the bot hands over.", wide: true },
          ],
        },
        {
          heading: "Shipping it",
          body: [
            "I wrote the requirements and acceptance criteria for each state, worked with engineering during the build, reviewed builds against the Figma states and QA'd the flows before release. The chatbot shipped as part of Velaro's platform on the website widget, SMS and WhatsApp.",
          ],
        },
      ],
    },
    gallery: [
      { src: img("velaro", "inbox.webp"), alt: "The agent inbox with conversation list, thread and customer details", caption: "The agent inbox: every channel in one list, with notes, tags and pre-chat answers beside the thread.", wide: true },
      { src: img("velaro", "ai-chatbot.webp"), alt: "AI chatbot training sources and agent handoff settings", caption: "Training the AI chatbot on a site, files or text, and setting when it hands off to a person." },
      { src: img("velaro", "workflow-builder.webp"), alt: "A visual workflow with a start trigger, message, branch and question", caption: "The visual workflow builder." },
      { src: img("velaro", "workflow-logs.webp"), alt: "Workflow logs with enrolled, active, completed and failed counts and a run timeline", caption: "Workflow logs: every run, including the ones that failed and why." },
      { src: img("velaro", "templates-and-deployment.webp"), alt: "Workflow templates, reporting and the deployment snippet", caption: "Workflow templates for common jobs, and the deployment step." },
      { src: img("velaro", "chat-window-designer.webp"), alt: "Chat Window Designer tabs for appearance, widgets, channels and settings", caption: "The Chat Window Designer, with a live preview beside every setting.", wide: true },
      { src: img("velaro", "chat-window.webp"), alt: "Chat window states: agent joined, bot handoff and SMS fallback", caption: "Customer-facing chat window states, including handoff and moving to SMS." },
      { src: img("velaro", "omnichannel-bot.webp"), alt: "The same chatbot greeting in Messenger, the Velaro widget and WhatsApp", caption: "One bot flow, running in Messenger, the website widget and WhatsApp." },
      { src: img("velaro", "reports.webp"), alt: "Agent and team performance reports", caption: "Agent and team reporting: volume, handle time, response and resolution.", wide: true },
      { src: img("velaro", "agent-availability.webp"), alt: "Agent availability timeline showing online and offline hours per agent", caption: "Agent availability by the hour, so a manager can see coverage gaps at a glance.", wide: true },
    ],
  },
  {
    slug: "allie",
    highlight: "Research to Figma specs",
    name: "Allie",
    group: "work",
    summary: "Performance dashboards and team tools for allied-health clinic owners.",
    role: "Product Designer at GrowthBox",
    period: "Jun to Nov 2023",
    platform: "Web and mobile web",
    theme: { bg: "#241d5e", fg: "#f6f4ff", accent: "#c9c3ff", soft: "#eeecfb" },
    cover: { src: img("allie", "cover.webp"), alt: "Allie's clinic dashboard on a laptop and a phone", caption: "The clinic dashboard on desktop and mobile." },
    proof: [
      "Designed core workflows for clinic managers, from research to Figma specs",
      "Dashboards, practitioner tools, timesheets and integrations",
      "Desktop first, with full mobile layouts",
    ],
    context:
      "Clinic owners had their numbers split across a practice-management system and their accounting software. Allie, built by GrowthBox, pulls them into one place: revenue, appointments, new clients and cancellations against weekly targets, for the clinic and for each practitioner. I designed the product's core workflows, working from user research to the Figma specs engineering built from.",
    scope: ["Clinic dashboard", "Practitioner profiles", "Notes and actions", "Data view and weekly targets", "Timesheets", "Cliniko and Xero integrations", "Mobile layouts"],
    decisions: [
      {
        title: "Every number sits next to its target",
        body: "Each metric shows the actual figure, the weekly average and the target, with a trend line. In the data view, cells turn red or green against target, so a manager can scan a month in seconds.",
      },
      {
        title: "Coaching lives next to the data",
        body: "Managers write mentoring notes and turn them into actions for a practitioner, tracked on the same profile as that practitioner's numbers. The conversation and the evidence stay together.",
      },
      {
        title: "Built for a desk, ready for a phone",
        body: "Owners aren't always at a desk. Every dashboard card collapses into a single-column mobile layout without losing its target or trend.",
      },
    ],
    gallery: [
      { src: img("allie", "clinic-dashboard.webp"), alt: "Clinic selector and revenue dashboard", caption: "Choosing a clinic, then the revenue dashboard against target.", wide: true },
      { src: img("allie", "practitioner-views.webp"), alt: "Practitioner actions, dashboard, data table and timesheet", caption: "One practitioner's actions, dashboard, data and timesheet.", wide: true },
      { src: img("allie", "actions-and-notes.webp"), alt: "Mentoring notes beside a practitioner's action list", caption: "Mentoring notes become actions, and completing one closes the loop." },
      { src: img("allie", "mobile-and-targets.webp"), alt: "Mobile dashboard, data table and weekly targets", caption: "Mobile dashboard, the data view and weekly targets." },
      { src: img("allie", "mobile-and-integrations.webp"), alt: "Practitioner list, clinic list and Cliniko and Xero integrations on mobile", caption: "Practitioner comparisons, multiple clinics, and Cliniko and Xero connections.", wide: true },
      { src: img("allie", "setup-connected.webp"), alt: "Account setup with Cliniko and Xero both connected", caption: "Setup: connect Cliniko for appointments and Xero for money. Both steps show what's connected before you go on." },
      { src: img("allie", "targets-panel.webp"), alt: "A practitioner dashboard with the weekly targets panel open", caption: "The Figma working file behind the dashboard: targets edit in a side panel without leaving the numbers." },
      { src: img("allie", "team-comparison.webp"), alt: "Team list with revenue, rebooking and cancellation bars per practitioner", caption: "The whole team on one screen. Bars turn amber or red when someone drifts from target." },
      { src: img("allie", "mentoring-notes.webp"), alt: "A practitioner's action list next to an open mentoring note", caption: "A mentoring note open beside the actions it created." },
      { src: img("allie", "invite-role.webp"), alt: "Invite user modal explaining what a practitioner can see", caption: "Inviting someone says what their role can see before you send it." },
      { src: img("allie", "permissions.webp"), alt: "Permissions table of metrics against clinic leader, mentor and practitioner roles", caption: "Owners choose which metrics each role can see." },
    ],
  },
  {
    slug: "family-hub",
    name: "Family hub",
    group: "archive",
    summary: "A shared family calendar, chore chart and grocery list for a kitchen wall display and phones.",
    role: "Product Designer (design test)",
    period: "2026",
    platform: "Wall display and iOS",
    theme: { bg: "#2a241c", fg: "#fbf6ee", accent: "#9fdcb5", soft: "#f3ece0" },
    cover: { src: img("family-hub", "wall-today.webp"), alt: "The Today view on a wall display: schedule, chores, groceries and to-dos", caption: "Today, on the wall." },
    proof: ["One system across a wall display, phone and standby", "Every family member has a colour that follows them everywhere"],
    context:
      "A design test for a family-calendar product. A family's day lives in a few places at once: the school run, the dentist, who still has chores left, what's missing from the fridge. The brief was a screen that sits in the kitchen and a phone app that keeps everyone on the same page.",
    scope: ["Wall display", "Phone app", "Chores and rewards", "Standby and night mode"],
    decisions: [
      {
        title: "Readable from across the kitchen",
        body: "The clock, the next event and each person's colour are the biggest things on the wall. Details like notes and locations only show for the event that's up next.",
      },
      {
        title: "A colour per person",
        body: "Maya is green and Leo is amber on every event, chore and progress bar, on the wall and on the phone, so nobody has to read a name to know whose it is.",
      },
      {
        title: "Chores kids want to finish",
        body: "Each chore earns stars toward a goal the kid picked, like a pool day or choosing movie night. Progress bars show how close they are.",
      },
    ],
    gallery: [
      { src: img("family-hub", "wall-week.webp"), alt: "Week view with each day's events colour-coded by person", caption: "The week at a glance, today highlighted.", wide: true },
      { src: img("family-hub", "wall-chores.webp"), alt: "Chore columns for Maya, Leo, Dad and Mom with stars and check marks", caption: "Chores per person, with stars toward each kid's goal.", wide: true },
      { src: img("family-hub", "phone-today.webp"), alt: "Phone home screen with the next event and kids' chore progress", caption: "On the phone: what's next, and how the kids are doing.", phone: true },
      { src: img("family-hub", "phone-chores.webp"), alt: "Phone chores list with progress toward star goals", caption: "Checking off chores from the phone.", phone: true },
      { src: img("family-hub", "standby-night.webp"), alt: "Night standby screen with the clock and tomorrow's first event", caption: "Standby at night: the time and tomorrow's first event.", phone: false },
    ],
  },
  {
    slug: "marketing-sites",
    name: "Marketing sites",
    group: "archive",
    summary: "Marketing sites for Allie and for UWAI, an Australian membership app for gift-card savings.",
    role: "UX/UI Designer",
    platform: "Web",
    theme: { bg: "#4a1f12", fg: "#fff6f1", accent: "#ffd2bf", soft: "#fdebe3" },
    cover: { src: img("marketing-sites", "allie-landing.webp"), alt: "Allie's marketing home page", caption: "Allie's home page." },
    proof: ["Two sites, two very different audiences", "Landing, feature, pricing and about pages"],
    context:
      "Allie had to make a dense analytics product feel manageable to clinic owners. UWAI had to sell a savings membership to shoppers in a few seconds. Same job, opposite ends: make the value clear fast, then point to one action.",
    scope: ["Information architecture", "Page layouts", "Messaging hierarchy", "Visual design"],
    decisions: [
      {
        title: "Show the product, not adjectives",
        body: "Allie's feature pages lead with real dashboard, notes, timesheet and data-view screens, so a clinic can judge whether it fits before booking a demo.",
      },
      {
        title: "Sell the saving in one look",
        body: "UWAI's hero puts a real gift card and its discounted price on screen, with the brands members already shop at right below.",
      },
    ],
    gallery: [
      { src: img("marketing-sites", "allie-features.webp"), alt: "Allie feature pages for notes, timesheets, dashboards and data view", caption: "Allie's feature pages.", wide: true },
      { src: img("marketing-sites", "allie-pricing.webp"), alt: "Allie pricing page", caption: "Allie pricing." },
      { src: img("marketing-sites", "uwai-landing.webp"), alt: "UWAI landing page with a Coles gift card offer", caption: "UWAI's landing page." },
      { src: img("marketing-sites", "uwai-about.webp"), alt: "UWAI about page and brand refresh", caption: "UWAI's about page and brand refresh.", wide: true },
    ],
  },
  {
    slug: "earlier-work",
    name: "Earlier work",
    group: "archive",
    summary: "E-commerce sites and app concepts from my internship and UX training.",
    role: "UI/UX Designer",
    platform: "Web and mobile",
    theme: { bg: "#2b2f36", fg: "#f4f5f7", accent: "#aab3c2", soft: "#eceef1" },
    cover: { src: img("earlier-work", "nifty.webp"), alt: "Nifty e-commerce site concept", caption: "Nifty, an e-commerce concept." },
    proof: ["GoCommerce internship", "Coursera UI/UX certification"],
    context: "Work from my GoCommerce internship and UI/UX coursework.",
    scope: ["E-commerce", "Mobile app concepts", "Visual design"],
    decisions: [],
    gallery: [
      { src: img("earlier-work", "gluta-c.webp"), alt: "Gluta-C skincare website revamp", caption: "Gluta-C, a skincare e-commerce revamp." },
      { src: img("earlier-work", "soundcore.webp"), alt: "Soundcore product site concept", caption: "Soundcore, a product site concept." },
      { src: img("earlier-work", "seatmi.webp"), alt: "SeatMi cinema booking app screens", caption: "SeatMi, a cinema seat-booking app." },
    ],
  },
] as const;

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const projectsIn = (group: ProjectGroup) => projects.filter((project) => project.group === group);
