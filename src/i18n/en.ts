// English text for both sites. uz.ts and ru.ts must have the same shape (the
// Dict type below), so a missing translation is a type error, not a blank.
// Numbers that also live in src/data (minutes, prices, field count) are passed
// in as arguments so every language shows the same figures.

import type { ProTrial, TeamFacts } from '../data/ilvol';
import { formatNumber } from './format';

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const num = (n: number) => formatNumber(n, 'en');
const seats = (n: number) => `${n} ${n === 1 ? 'seat' : 'seats'}`;
/** "Pro, Max and Team". */
const andList = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : (xs[0] ?? ''));

/** What the FAQ answers that quote plan figures are given. */
export interface FaqFacts {
  team: TeamFacts;
  /** The Pro trial code and its length (proTrial in src/data/ilvol.ts). */
  trial: ProTrial;
  /** Names of the plans that include RingCentral, in this language. */
  ringCentralPlans: string[];
  /** Names of the plans whose loads go to the user's Telegram, in this language. */
  telegramPlans: string[];
}
/** `more` is a link under the answer: the Privacy Policy unless `link` says otherwise. */
export type FaqItem = { q: string; a: string | ((f: FaqFacts) => string); more?: string; link?: 'team' | 'ringcentral' };

export const en = {
  common: {
    language: 'Language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    breadcrumb: 'Breadcrumb',
    msBadge: { label: 'Get it from Microsoft', small: 'Get it from', big: 'Microsoft' },
    sendLink: {
      shareText: 'IlvolAI: broker calls to driver-ready loads. Open this on your Windows PC to install it.',
      mailSubject: 'IlvolAI for Windows',
      leadStrong: 'On your phone?',
      lead: 'IlvolAI installs on a Windows PC. Send yourself the link and open it there.',
      telegram: 'Send via Telegram',
      email: 'Email me the link',
      copy: 'Copy link',
      copied: 'Copied',
      copyFailed: 'Copy failed',
    },
  },

  // The app's load fields (FIELD_DEFS in the app), in the app's order.
  fields: {
    driverLocation: 'Driver Location',
    pickupLocation: 'Pickup Location',
    pickupDateTime: 'Pickup Date/Time',
    pickupType: 'Pickup Type',
    pickupWindow: 'Pickup Window',
    stops: 'Stops',
    deliveryLocation: 'Delivery Location',
    deliveryDateTime: 'Delivery Date/Time',
    deliveryType: 'Delivery Type',
    deliveryWindow: 'Delivery Window',
    commodity: 'Commodity',
    equipmentType: 'Equipment Type',
    rate: 'Rate',
    miles: 'Miles',
    deadheadMiles: 'Deadhead Miles',
    weight: 'Weight',
    trailerInstructions: 'Trailer Instructions',
    additionalNotes: 'Additional Notes',
  },

  ilvol: {
    meta: {
      title: 'IlvolAI — broker calls to driver-ready loads',
      description: 'IlvolAI listens to your broker call, fills in pickup, stops, delivery, rate and weight as they talk, and hands you a clean message for your driver. For Windows.',
    },
    header: {
      parentAria: 'Loyaltee home',
      how: 'How it works',
      features: 'Features',
      plans: 'Plans',
      team: 'Teams',
      guides: 'Guides',
      faq: 'FAQ',
      contact: 'Contact',
      download: 'Download',
      mainNav: 'Main',
      mobileNav: 'Mobile',
    },
    footer: {
      tagline: 'Broker calls in, driver-ready loads out. Built for dispatchers in Uzbekistan working US lanes.',
      product: 'Product',
      contact: 'Contact',
      company: 'Company',
      privacy: 'Privacy',
      terms: 'Terms',
      legal: 'System audio capture may be subject to call-recording laws. You are responsible for ensuring all parties consent.',
      // "© 2026 IlvolAI · a Loyaltee product", with "Loyaltee" as a link between the two parts.
      productOfBefore: 'a ',
      productOfAfter: ' product',
      replay: 'Replay intro',
    },
    hero: {
      pill: 'For dispatchers booking US freight from Uzbekistan',
      titleA: 'Hear the load.',
      titleB: 'Send the load.',
      lede: 'IlvolAI listens to your broker call, writes down pickup, stops, delivery, rate and weight while the broker talks, and hands you a clean message for your driver. Shows how sure it is about every field.',
      download: 'Download for Windows',
      requirements: 'Windows 10/11 · x64',
      facts: (freeMinutes: number) => [`Free plan: ${freeMinutes} talk minutes a month`, 'No card to start', "Pay in so'm with Payme or Click"],
      mockStatus: 'Listening · System audio',
      fieldsAria: 'Load fields',
      lowConfidence: 'Low confidence, check this',
      moreFields: (n: number) => `+ ${n} more fields`,
      driverMessage: 'Message for driver',
      copied: 'Copied',
    },
    works: {
      aria: 'Works with',
      label: 'Captures calls from the apps you already dial with',
      anyMic: 'Any mic',
    },
    how: {
      eyebrow: 'How it works',
      title: 'One call. Three moves.',
      steps: [
        { tag: 'Start capture', title: 'Pick up the broker call', body: 'Hit the orb before or during the call. Choose your mic, or system audio to hear the broker straight from your dialer.' },
        { tag: 'Live extraction', title: 'Watch the load fill in', body: 'The transcript streams as they talk and the fields fill themselves: lanes, dates, windows, rate, weight, equipment, notes.' },
        { tag: 'Copy for driver', title: 'Send it in one paste', body: 'Fix anything flagged, press Copy on the driver message, and paste a clean load message into Telegram, WhatsApp or SMS.' },
      ],
    },
    features: {
      eyebrow: 'Features',
      title: 'Built for the dispatch desk, not the meeting room.',
      chipMic: 'Microphone',
      chipSystem: 'System audio',
      micTitle: 'Mic or system audio',
      micBody: 'Repeat the details into your mic, or let IlvolAI hear the broker directly from RingCentral, Zoom or Teams. Live transcription starts in seconds.',
      fieldsTitle: (n: number) => `${n} load fields, multi-stop included`,
      fieldsBody: 'Pickup and delivery windows, live unload or drop and hook, trailer instructions, lumpers. A load with four stops comes out as four stops.',
      widgetTitle: 'A mic that floats over your calls',
      widgetBody: 'At rest the widget is just a mic above your other windows. Hover it for load details, Settings, the app or close. Load details opens the whole load right there, with the mic docked at the bottom.',
      historyTitle: 'History and your numbers',
      historyBody: 'Every load you captured, searchable, with stats on lanes, equipment and rates.',
      teamTitle: 'Team console',
      teamBody: 'Add dispatchers, share one pool of talk minutes, and see who captured what.',
      teamMore: 'How Team works',
      accentTitle: 'Your colour, your desk',
      accentBody: 'The app opens in IlvolAI violet. Switch the accent to any of eight presets or type your own hex.',
      accentAria: 'Accent colour',
      // Same order as `accents` in src/data/ilvol.ts.
      accentNames: ['IlvolAI violet', 'Ilvol green', 'Teal', 'Sky', 'Indigo', 'Rose', 'Amber', 'Graphite'],
      payTitle: "Pay in so'm",
      payBody: 'Subscribe or top up with Payme or Click. Your plan updates by itself once the payment clears.',
      telegramTitle: 'Every load in your Telegram',
      telegramBody: (plans: string[]) => `After each call, our bot sends the driver message to your own Telegram, so the load is on your phone too. Connect it once in the app's Settings. Included with ${andList(plans)}.`,
    },
    confidence: {
      eyebrow: 'Confidence on every field',
      title: 'It tells you what to double-check.',
      body: 'Broker speech is fast and messy. Every field gets a percentage. Anything under 70% is flagged for review before it reaches your driver, and every value stays editable.',
      hi: '80–100% · solid',
      med: '50–79% · check it',
      lo: 'under 50% · ask again',
      aria: 'Load fields with their confidence',
    },
    // Testimonials (components/Testimonials.astro). The quotes themselves stay in
    // the words their authors wrote; only this frame is translated.
    proof: {
      eyebrow: 'From the desk',
      title: 'What dispatchers say.',
      logosAria: 'Dispatch offices using IlvolAI',
      quoteOpen: '“',
      quoteClose: '”',
    },
    plans: {
      eyebrow: 'Plans',
      title: "Priced in so'm. Counted in minutes.",
      solo: { label: 'For you', note: 'One dispatcher' },
      team: { label: 'For teams', note: 'A dispatch office sharing one pool of minutes' },
      swipe: 'Swipe to see every plan →',
      note: "Upgrade any time and pay the new plan's full price. A downgrade waits until the end of the period you already paid for.",
      teamNote: (minSeats: number) => `Team is priced per seat, for at least ${seats(minSeats)}; the app shows your office's total before you pay.`,
      // "Questions before you choose? Write to <email> or message us on <Telegram>."
      contactBefore: 'Questions before you choose? Write to ',
      contactMiddle: ' or message us on ',
      contactTelegram: 'Telegram',
      contactAfter: '.',
      // The 14-day Pro trial (proTrial in src/data/ilvol.ts); the code is shown next to `code`.
      trial: {
        title: (days: number) => `Try Pro free for ${days} ${days === 1 ? 'day' : 'days'}`,
        code: 'Code',
        steps: 'Download the app, sign up and enter the code, or redeem it later from the plan picker or Settings.',
        terms: ['No card or payment method needed', 'Nothing is charged when the trial ends', 'Your account goes back to Free unless you choose a plan', 'One trial per account', 'The Telegram bot is not part of the trial'],
      },
      units: {
        forever: 'UZS · forever',
        month: 'UZS / month',
        minute: 'UZS / minute',
        seatMonth: 'UZS / seat / month',
      },
      names: {
        free: { name: 'Free', tagline: 'Try IlvolAI', cta: 'Start free' },
        starter: { name: 'Starter', tagline: 'Solo dispatcher basics', cta: 'Choose Starter' },
        pro: { name: 'Pro', tagline: 'Full-time dispatcher', cta: 'Choose Pro' },
        max: { name: 'Max', tagline: 'The busiest desk', cta: 'Choose Max' },
        payg: { name: 'Pay as you go', tagline: 'Only pay for what you use', cta: 'Top up' },
        teamPro: { name: 'Team', tagline: 'A dispatch office on one plan', cta: 'How Team works' },
        teamPayg: { name: 'Team PAYG', tagline: 'Flexible team billing', cta: 'Top up' },
      },
      features: {
        minutesMonth: (n: number) => `${num(n)} talk minutes / month`,
        minutesSeatPool: (n: number) => `${num(n)} talk minutes per seat, one shared pool`,
        allFields: (n: number) => `All ${n} load fields`,
        noCard: 'No card to start',
        noDailyLimit: 'No daily limit',
        ringCentral: 'RingCentral integration',
        telegram: 'Each load sent to your Telegram',
        micAndSystem: 'Mic and system audio capture',
        noCommitment: 'No monthly commitment',
        topUpFrom: (n: number) => `Top up from ${num(n)} minutes`,
        topUpAny: 'Top up any amount',
        neverExpire: 'Minutes never expire',
        billedForSeats: (n: number) => `Billed for ${seats(n)} or more`,
        adminConsole: 'Admin console: members, roles, usage',
        officeBalance: 'One balance for the whole office',
        upToMembers: (n: number) => `Up to ${num(n)} members`,
      },
    },
    // The Team section (RON-141). Every figure comes from the catalogue (TeamFacts).
    team: {
      eyebrow: 'Team',
      title: 'One plan for the whole dispatch office.',
      lede: (f: TeamFacts) => `Your dispatchers share one pool of talk minutes, the owner sees who used what, and the office pays one bill. ${num(f.pricePerSeat)} UZS a seat a month, for ${seats(f.minSeats)} or more${f.ringcentral ? ', RingCentral included' : ''}.`,
      seatTitle: 'What a seat is',
      seatBody: (f: TeamFacts) => `Every person in your organization: the owner, admins and dispatchers, plus anyone you have invited who has not joined yet. Each seat adds ${num(f.minutesPerSeat)} talk minutes a month to the pool.`,
      minTitle: (f: TeamFacts) => `${seats(f.minSeats)} minimum`,
      minBody: (f: TeamFacts) => `Team is billed for at least ${seats(f.minSeats)}, so the smallest Team bill is ${num(f.office.total)} UZS a month, with ${num(f.office.pool)} minutes in the pool. An office of ${f.biggerOffice} pays for ${f.biggerOffice}.`,
      poolTitle: 'How the pool works',
      poolBody: (f: TeamFacts) => `Whoever is on the phone spends from the one pool, so a busy dispatcher can talk well past ${num(f.minutesPerSeat)} minutes while a quieter one uses less. Someone who joins mid-month captures straight away from the same pool; the pool grows at your next payment.`,
      consoleTitle: 'The admin console',
      consoleItems: [
        'Invite dispatchers and remove them',
        'Make someone an admin',
        'See the pool, and the loads each seat captured this month',
        'Loads captured for the company stay with the company',
      ],
      rcTitle: 'RingCentral for every seat',
      rcBody: 'Each dispatcher connects their own RingCentral login once. After that, the capture starts and stops with the call, and the caller is saved with the load.',
      rcLink: 'Connect RingCentral',
      billTitle: 'One bill',
      billBody: "The office pays once a month, in so'm with Payme or Click. Nobody on the team needs a plan of their own.",
      compareCaption: 'Pro for each dispatcher, or one Team plan',
      compareWhat: 'What',
      compareSolo: 'Pro, per dispatcher',
      compareTeam: 'Team',
      compare: (f: TeamFacts) => [
        { what: 'Price', solo: `${num(f.pro.price)} UZS / month each`, team: `${num(f.pricePerSeat)} UZS / seat / month, ${seats(f.minSeats)} or more` },
        { what: 'Talk minutes', solo: `${num(f.pro.minutes)} each, and unused minutes stay with that person`, team: `${num(f.minutesPerSeat)} per seat, in one pool the whole office draws from` },
        { what: 'A new dispatcher', solo: 'Buys a plan of their own', team: 'Covered the day they join, from the same pool' },
        { what: 'Usage', solo: 'Each person sees their own minutes', team: 'The console shows the pool and what each seat used this month' },
        { what: 'RingCentral', solo: f.pro.ringcentral ? 'Included' : 'Not included', team: f.ringcentral ? 'Included for every seat' : 'Not included' },
        { what: 'Paying', solo: 'Every dispatcher pays for their own plan', team: 'One payment for the office, in so’m with Payme or Click' },
      ],
      exampleTitle: (f: TeamFacts) => `Example: a ${f.office.seats}-dispatcher office`,
      examplePer: (f: TeamFacts) => `UZS / month · ${seats(f.office.seats)} × ${num(f.pricePerSeat)}`,
      // "<b>2,250</b> talk minutes in one pool": the number goes in bold between the two parts.
      examplePool: (n: number) => ({ before: '', after: ` talk ${n === 1 ? 'minute' : 'minutes'} in one pool` }),
      exampleBody: (f: TeamFacts) => {
        const o = f.office;
        const rest = o.others === 1
          ? `, and the other dispatcher ${num(o.quiet)}`
          : o.others > 1 ? `, and the other ${o.others} dispatchers ${num(o.quiet)} minutes each` : '';
        const vsPro = o.busyOutgrowsPro ? ` On ${o.seats} Pro plans (${num(f.pro.total)} UZS), the first would have stopped at ${num(f.pro.minutes)}.` : '';
        return `Say one dispatcher works the night board and talks ${num(o.busy)} minutes this month${rest}. That fits.${vsPro}`;
      },
      startTitle: 'Start a team',
      // "<Download IlvolAI> and sign up.": the first part links to the download section.
      startDownload: 'Download IlvolAI',
      startDownloadAfter: ' and sign up.',
      // The app is in English, so its menu names (Plans) stay in English.
      startSteps: ['Create your organization in the app and invite your dispatchers.', 'Choose Team under Plans. The app shows the total for your seats before you pay.'],
      // "Would you rather set it up together? Write to <email> or message us on <Telegram>."
      contactBefore: 'Would you rather set it up together? Write to ',
      contactMiddle: ' or message us on ',
      contactAfter: '.',
    },
    download: {
      eyebrow: 'Download',
      title: 'Your next call is the first test.',
      lede: (freeMinutes: number) => `Install IlvolAI, sign up, and get ${freeMinutes} talk minutes a month on the free plan. Updates install themselves.`,
      // "IlvolAI v0.9.0 installer": the version is filled in between the two parts.
      installerBefore: 'IlvolAI ',
      installerAfter: 'installer',
      requirements: ['Windows 10 or 11, 64-bit', 'Internet connection', 'Headset or mic', 'macOS: later'],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Before you install',
      // `more` links to the Privacy Policy unless `link` says otherwise. The answers
      // about audio, retention and access describe what the app does and match the Privacy Policy.
      items: [
        { q: 'Is recording the broker legal?', a: 'System audio capture may be subject to call-recording laws. You are responsible for ensuring all parties consent. Microphone capture, where you repeat the details yourself, avoids the question.' },
        { q: 'What counts as a talk minute?', a: 'Time the mic is listening, counted from when you start a capture to when you stop it. Pressing the mic costs nothing on its own, and there is no daily limit. If your minutes run out mid-call, the call still finishes; only the next capture waits for a top-up or a new month.' },
        { q: 'How do I pay?', a: 'In so’m, through Payme or Click, from inside the app. Your plan switches over by itself once the payment is confirmed.' },
        { q: 'Is my call audio recorded or stored?', a: 'No. While a capture is running, the app streams the audio live to Deepgram, the speech-to-text service we use, and gets the words back. The app does not save the audio on your PC, and we do not keep recordings on our servers. It only listens while you have a capture running.', more: 'Privacy Policy' },
        { q: 'What do you keep from a call, and for how long?', a: 'The transcript of each call and the load fields taken from it are saved in your account, so you can find them in History. They stay for as long as your account exists, and you can delete any load yourself. If you delete your account, the loads you captured outside a company are deleted with it. Loads captured for a company stay with the company.', more: 'Privacy Policy, section 6' },
        { q: 'Who can read my transcripts?', a: 'Your account can read its own loads, and no other account can. If you use IlvolAI through a company, the company’s owners and admins can also see the loads captured for the company. To fill in the fields and score the call, the transcript text (not the audio) is sent to the language model service named in the Privacy Policy.', more: 'Privacy Policy, section 3' },
        { q: 'Can I try Pro before paying?', a: (f) => `Yes. Enter the code ${f.trial.code} when you sign up, or later from the plan picker or Settings, for ${f.trial.days} ${f.trial.days === 1 ? 'day' : 'days'} of Pro. You do not add a card or any payment method, and nothing is charged when the trial ends: your account simply goes back to Free unless you choose a plan yourself. Buying Pro during the trial keeps the days you have left. One trial per account.` },
        { q: 'Can IlvolAI send my loads to Telegram?', a: (f) => `Yes, on ${andList(f.telegramPlans)}. Connect your Telegram once in the app's Settings, and after each call our bot sends you the load's driver message, the same text you copy for your driver. On the Team plan each dispatcher connects their own Telegram and gets only their own loads. Team PAYG, the Pro trial and other plans given with a promo code do not include it.` },
        { q: 'Can I fix a wrong field?', a: 'Yes. Every field is editable before you copy, and low-confidence fields are flagged so you know where to look.' },
        { q: 'Does it work on Mac?', a: 'Not yet. IlvolAI runs on Windows 10 and 11 today, and a macOS build is planned.' },
        { q: 'Does my whole team need their own plan?', a: (f) => `No. A Team plan is bought once for your organization, at ${num(f.team.pricePerSeat)} UZS a seat a month, for at least ${seats(f.team.minSeats)}. Every member, the owner included, is a seat, and everyone draws from one shared pool of ${num(f.team.minutesPerSeat)} talk minutes a seat.`, more: 'How Team works', link: 'team' },
        { q: 'What happens when we add a dispatcher mid-month?', a: 'They can capture straight away, from the pool you already paid for. The pool grows at your next payment, which covers everyone in the organization then, invited people included.' },
        { q: 'Which plans include RingCentral?', a: (f) => f.ringCentralPlans.length
          ? `The integration comes with ${andList(f.ringCentralPlans)}. On the other plans you can still capture a RingCentral call through system audio or your mic. What the integration adds is a capture that starts and stops with the call by itself, and the caller saved with the load.`
          : 'No plan includes it at the moment. You can still capture a RingCentral call through system audio or your mic.', more: 'Connect RingCentral', link: 'ringcentral' },
      ] as FaqItem[],
    },
  },

  guides: {
    metaTitle: 'Guides — IlvolAI',
    metaDescription: 'Step-by-step how-to guides for IlvolAI, written for dispatchers.',
    titleSuffix: 'IlvolAI guides',
    eyebrow: 'How-to',
    title: 'Guides',
    lede: 'Short, step-by-step help for dispatchers. No tech background needed.',
    guideEyebrow: 'How-to guide',
    forAudience: (audience: string) => `For ${lowerFirst(audience)}`,
    updated: 'Updated',
    lastUpdated: 'Last updated',
    toc: 'On this page',
    stuckTitle: 'Still stuck?',
    stuckBody: 'Send us a message and we will help you get connected.',
    stuckCta: 'Message us on Telegram',
    fallback: '',
  },

  legal: {
    privacy: { title: 'Privacy Policy', description: 'What IlvolAI collects, why, who processes it, and the choices you have.' },
    terms: { title: 'Terms of Service', description: 'The agreement between you and IlvolAI for the desktop app and its online services.' },
    // Shown above a document that has no translation yet. Empty in English.
    fallback: '',
  },

  loyaltee: {
    meta: {
      title: 'Loyaltee — logistics, made easier',
      description: 'Loyaltee automates the everyday work behind logistics, so carriers, brokers and dispatchers spend less time chasing updates and more time moving freight.',
    },
    introSub: 'Route loading',
    nav: { flow: 'The flow', products: 'Products', who: "Who it's for", founder: 'Founder', contact: 'Get in touch', main: 'Main', mobile: 'Mobile' },
    hud: { statusLabel: 'Status update', statusValue: 'Sent to broker · on time', nextLabel: 'Next check call', nextValue: 'Handled automatically' },
    hero: {
      kicker: 'Logistics, made easier',
      titleA: 'Move faster.',
      titleB: 'Work smarter.',
      lede: 'Loyaltee automates the everyday work behind logistics, so carriers, brokers and dispatchers spend less time chasing updates and more time moving freight.',
      products: 'See our products',
      how: 'How we think about it',
    },
    // Same order as the ticker colours in src/data/loyaltee.ts.
    ticker: ['Broker call captured', 'Driver offer sent', 'Pickup confirmed', 'Status update sent', 'ETA shared with broker', 'POD attached'],
    flow: {
      kicker: '/ The flow',
      title: 'Every load runs the same road.',
      lede: "Pick a stop to see where time leaks out of a load's life, and what Loyaltee takes off your plate there.",
      aria: 'Stages of a load',
      stop: 'Stop',
      pain: 'Where the time goes',
      fix: 'With Loyaltee',
      ilvolLink: 'Done here by ilvolAI →',
      // Same order as `stages` in src/data/loyaltee.ts.
      stages: [
        { name: 'Booked', head: 'The broker call',
          pain: 'Lane, dates, windows, rate and weight arrive by voice, fast, while you type into three places at once. Details slip and the driver gets a half-written offer.',
          fix: 'The call is captured and turned into a structured load as the broker talks, with every field scored so you know what to confirm before you hang up.' },
        { name: 'Dispatched', head: 'Getting it to the driver',
          pain: 'Rewriting the same load into a message the driver will actually read, then answering the questions it didn’t cover.',
          fix: 'One clean driver-ready message, in the format your drivers already use. Copy, paste into Telegram or WhatsApp, done.' },
        { name: 'Picked up', head: 'Proof it left',
          pain: 'Waiting for the driver to confirm pickup, then relaying it to the broker by hand, often more than once.',
          fix: 'Pickup confirmations collected from the driver and passed to the broker without someone sitting in the middle.' },
        { name: 'In transit', head: 'The check-call loop',
          pain: 'Updaters spend whole shifts asking drivers for locations and retyping ETAs to brokers who ask again an hour later.',
          fix: 'Status updates on a schedule, sent before the broker has to chase them. Your updaters handle the exceptions, not the routine.' },
        { name: 'Delivered', head: 'Closing the stop',
          pain: 'Delivery times, lumper receipts and POD photos scattered across chats and inboxes.',
          fix: 'Delivery details gathered in one place, attached to the load, ready for the broker the moment the trailer is empty.' },
        { name: 'Paid', head: 'Getting paid',
          pain: 'Invoices waiting on paperwork nobody can find, and days lost between delivery and billing.',
          fix: 'Paperwork complete when the load closes, so billing starts the same day instead of the same week.' },
      ],
    },
    approach: {
      kicker: '/ The Loyaltee approach',
      title: 'Reliable by design.',
      lede: 'Helpful technology should feel like a capable teammate, not another system to manage.',
      // Same order as the pixel icons in src/data/loyaltee.ts.
      principles: [
        { t: 'Be available when it matters.', b: 'Freight moves at 3 a.m. and on Sundays. The tools that support it should too.' },
        { t: 'Make every workflow faster.', b: 'Every automation is measured against one question: does the person at the desk finish sooner?' },
        { t: 'Earn trust through reliability.', b: 'Brokers, carriers and drivers depend on the update arriving. Boring and dependable beats clever.' },
      ],
    },
    products: {
      kicker: '/ Products',
      title: 'Tools that ride along.',
      available: 'Available now · Windows',
      body: 'Listens to your broker call, fills in the load as they talk, and hands you a clean message for your driver. Every field shows how sure it is.',
      visit: 'Visit ilvolAI',
      demoAria: 'Example capture',
      // The broker speaks English on US loads, so the quote stays in English in every language.
      demoPickup: 'Pickup',
      demoDelivery: 'Delivery',
      demoEquipment: 'Equipment',
      demoRate: 'Rate · Needs review',
      nextKicker: 'Next on the road',
      nextTitle: 'In the shop.',
      nextBody: "The next Loyaltee tool is being built with the same people ilvolAI was built for. Tell us which part of your day you'd automate first.",
      nextCta: 'Suggest a tool',
    },
    who: {
      kicker: "/ Who it's for",
      title: 'Four seats. One desk.',
      audiences: [
        { label: 'For carriers', title: 'Keep every load moving.', body: 'Automate updates, cut the back-and-forth, and give brokers the visibility they need without slowing your team down.', items: ['Automated status updates', 'Faster load booking', 'Less manual follow-up'] },
        { label: 'For brokers', title: 'Stay ahead of every update.', body: 'Keep loads, carriers and customers aligned with less chasing and more control.', items: ['Real-time load visibility', 'Cleaner communication', 'Reliable workflows'] },
        { label: 'For dispatchers', title: 'Book it while they talk.', body: 'ilvolAI turns the broker call into a driver-ready offer, so you can move to the next load before the last one goes cold.', items: ['Call-to-load capture', 'Confidence on every field', 'One-paste driver messages'] },
        { label: 'For owners', title: 'See the whole desk.', body: 'Know how your dispatchers spend their day and grow the operation without growing the busywork.', items: ['Team usage at a glance', 'Shared plans and quotas', 'Fewer missed updates'] },
      ],
    },
    founder: {
      kicker: '/ About the founder',
      title: 'Built by someone who knows the flow.',
      rolesAria: 'Roles before Loyaltee',
      roles: ['Updater', 'Update manager', 'Dispatcher', 'Broker', 'Founder'],
      quote: "“I'm Biloliddin Sodiqjonov. Before Loyaltee, I worked across logistics as an updater, update manager, dispatcher and broker. I saw where time was lost, and how much faster every flow could be.”",
      lede: 'Loyaltee comes from that firsthand experience: practical automation for the people doing the work every day.',
      name: 'Biloliddin Sodiqjonov',
      role: 'Founder, Loyaltee',
    },
    contact: { kicker: "/ Let's connect", titleA: 'Make logistics', titleB: 'feel lighter.' },
    footer: {
      tagline: 'Automation for the people moving things forward.',
      company: 'Company',
      contact: 'Contact',
      products: 'Products',
      store: 'Microsoft Store',
      replay: 'Replay intro ▸',
    },
  },
};

export type Dict = typeof en;
