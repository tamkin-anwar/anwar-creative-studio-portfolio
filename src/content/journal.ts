// The studio's journal: dated, newest first, and only things that happened.
export type JournalEntry = {
  date: string // ISO, for <time>
  title: string
  body: string
  product?: 'Corres' | 'Artha' | 'Jotfield' | 'Studio'
  link?: { label: string; href: string }
  // The entry's address, /journal/#<date>-<title>, is also its id in the RSS feed. To reword a
  // published title, keep its old address here so links and feed readers don't see a new entry.
  slug?: string
}

/** The entry's anchor on the Newsroom page: 2026-12-15-jotfield-is-in-beta */
export const entryId = (entry: Pick<JournalEntry, 'date' | 'title' | 'slug'>) =>
  entry.slug ??
  `${entry.date}-${entry.title
    .toLowerCase()
    .replace(/[\u2019']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`

export const journal: JournalEntry[] = [
  {
    date: '2026-12-16',
    product: 'Jotfield',
    title: 'Jotfield 1.1: ready before you meet',
    body:
      'Jotfield 1.1 is in beta on iPhone, iPad and Mac. Turn on Before You Meet, and when someone on your calendar today or tomorrow has something open with you, it moves to the top of the list, under that meeting. Give Jotfield a ticket or a booking, as text, a screenshot or a PDF, and it puts the time, place and code at the top of a note and offers to add it to your calendar. Search now finds words inside your photos and PDFs. Hold a line that names someone to write them a short follow-up, which you send yourself. Your calendar, photos and files are read on your device.',
    link: { label: 'Join the beta', href: 'https://testflight.apple.com/join/ZwEux9Pd' },
  },
  {
    date: '2026-12-15',
    product: 'Jotfield',
    title: 'Jotfield is in beta',
    body:
      'Jotfield is now in beta on TestFlight for iPhone, iPad, Mac and Apple Watch, and anyone can join. Everything is free during the beta, sync and sharing included.',
    link: { label: 'Join the beta', href: 'https://testflight.apple.com/join/ZwEux9Pd' },
  },
  {
    date: '2026-12-14',
    product: 'Jotfield',
    title: 'A first look at Jotfield',
    body:
      'Our next app is Jotfield, a notes app that opens on what’s still open. It reads your notes on your device for the lines you meant to come back to, like something you said you’d do, a question you haven’t answered or someone you’re waiting on, and lists them in your own words with the reason each one is there. There’s no cloud AI, and sync is end-to-end encrypted. It’s coming soon to iPhone, iPad, Mac and Apple Watch.',
    link: { label: 'A first look', href: '/#jotfield' },
  },
  {
    date: '2026-12-07',
    product: 'Artha',
    title: 'Every number is real',
    body:
      'We ran an awkward account through every screen of Artha, a loan and its repayments, a work reimbursement, an insurance payout, a car sold, pay advances and money lent to a friend, and fixed what read wrong. Paying back a loan and lending money now come off Safe to spend, and money you borrowed pays only for what went past your budget, so a month no longer reads thousands over or too generous. A reimbursement or an insurance payout asks whether it paid you back for a purchase instead of counting as income. Pay advances from apps like Earnin read as borrowing, a big one-off deposit is asked about sooner, and money you lent can sit in Wealth as owed to you. On the website now, and in the next TestFlight build.',
  },
  {
    date: '2026-12-07',
    product: 'Corres',
    title: 'Dates that hold up when you travel',
    body:
      'A due date an email gives with no time, like “Due date: October 28”, is now kept as that day wherever you are, in the list, in widgets and on Apple Watch. A time written with its zone, like “5 PM PT”, is read in that zone, and when you change time zones Corres moves its days with you. A due day added to Reminders is an all-day reminder. In the TestFlight beta now.',
  },
  {
    date: '2026-12-06',
    product: 'Artha',
    title: 'Loans on Cash flow and in Wealth',
    body:
      'When you spend more than came in, Artha\u2019s Cash flow chart now shows how much of it was borrowed money, as its own band, and only for the part your income didn\u2019t cover. Loans you repaid and money you lent have their own bands too, instead of counting as kept. A loan\u2019s own page can add what you owe to Wealth, so your net worth counts it, and from there open your debt plan already filled in. Repayments bring the balance down on their own. On the website now, and in the next TestFlight build.',
  },
  {
    date: '2026-12-06',
    product: 'Artha',
    title: 'Borrowed money isn\u2019t income',
    body:
      'A loan paid into your account used to count as income in Artha, which made income, what you kept and the forecast read far higher than real life. Now a deposit your bank calls a loan is saved as borrowed, and one that looks like a loan, or is far bigger than what usually comes in, asks \u201cIs this income?\u201d once: yes, borrowed, or your own money. The forecast and \u201cyou usually spend\u201d go by a typical month, so one unusual month no longer skews them. On phones, Cash flow\u2019s chart now runs edge to edge. On the website now, and in the next TestFlight build.',
  },
  {
    date: '2026-12-06',
    product: 'Corres',
    title: 'Snoozed in Gmail or Outlook, snoozed in Corres',
    body:
      'Mail you snoozed in Gmail or Outlook now shows as snoozed in Corres too. It stays out of the inbox, Needs You and Waiting, and is listed under Snoozed with where it was snoozed, until the service brings it back. Unsnooze moves it to the Inbox, and snoozing it again in Corres lets you pick the time. In the TestFlight beta now.',
  },
  {
    date: '2026-12-06',
    product: 'Corres',
    title: 'Corres can be your default mail app',
    body:
      'Apple has approved Corres as a default mail app on iPhone and iPad. Once you choose it in Settings, under Apps, Default Apps, Email, tapping an email address or an email link anywhere opens a new email in Corres, already addressed. Corres\u2019s own Settings has a Default Mail App row that takes you there. It is in the TestFlight beta now, and the Mac has always let you choose Corres in Mail\u2019s settings.',
  },
  {
    date: '2026-11-26',
    product: 'Artha',
    title: 'Artha on iPhone Duo',
    body:
      'On iPhone Duo, Artha now keeps its tabs and the Add button in every pose. Open, Today, Plan and Wealth show two columns that meet at the fold, and cards run to the edge of the display under the side bar while every figure stays clear of it. In the TestFlight beta now.',
  },
  {
    date: '2026-11-26',
    product: 'Corres',
    title: 'The whole display on iPhone Duo, and faster clearing out',
    body:
      'On iPhone Duo, Corres now uses the whole display however you hold it. Closed, the tabs and cards carry on under the side bar, so the clock and the buttons float over your mail instead of standing beside it. Open like a book, the list fills one page and the email the other, and the two meet at the fold. Held upright, the list or the email has the whole display to itself. Folding, unfolding and turning keep the email you had open. Clearing out mail is faster too: tap a sender\u2019s picture to start selecting, or on the Mac tick emails with the circle that appears under the pointer, then delete them all at once. Select can also pick everything read, unread or from one sender.',
  },
  {
    date: '2026-11-19',
    product: 'Artha',
    title: 'Bills opened up, and every purchase on your own day',
    body:
      'Artha’s Cash flow chart now opens bills into the biggest ones, says how much came in, and shows each part’s share, with a tap to focus any band. Plan’s forecast counts whole months, so a month no longer looks tight just because payday has passed, and Scenarios start from the same number. Apple Pay setup now matches iOS 27, says what to check if nothing has arrived, and a purchase paid abroad keeps the local currency and asks once. A purchase logged late in the evening now always counts on your own day. On the website now, and in the next beta build of the apps.',
  },
  {
    date: '2026-11-18',
    product: 'Corres',
    title: 'Empty Trash, and rules that file and forward',
    body:
      'Corres can now delete mail forever and empty Trash or Spam for Outlook, iCloud and other accounts, after asking first. Gmail empties both itself after 30 days. You can select several emails in Trash, Spam, Sent and your labels, with the actions each one calls for. Rules can file mail into a label or folder and forward it from Gmail or Outlook, and the Rules screen lists the filters you already made there. Outlook accounts gain due dates on flags, category colors, Report Spam that reaches Microsoft, and Send Later sent by Outlook itself. In the beta now.',
  },
  {
    date: '2026-11-17',
    product: 'Corres',
    title: 'A verified publisher at Microsoft',
    body:
      'Microsoft has verified Anwar Creative Studio LLC as the publisher of Corres. When you add an Outlook, Hotmail or Microsoft 365 account, Microsoft\u2019s sign-in screen now shows its blue verified badge with the studio\u2019s name, and organizations that only allow apps from verified publishers can add Corres without an exception.',
  },
  {
    date: '2026-11-17',
    product: 'Artha',
    title: 'Meet Artha AI',
    body:
      'Artha’s assistant has a name now, Artha AI, and it opens with questions from your own month instead of the same four for everyone: a category you’re spending more on than last month, a bill that’s due soon, a goal you’re saving for or the trip you’re on. Nothing is sent until you tap one, and it still runs on Anthropic’s Claude and asks before it saves anything. Repayments can be typed in one line too, like “rahim paid me 300”, Activity can be filtered by category, and the screens got calmer: one switch per report, category icons instead of initials, and plainer words throughout. On the website now, and in the Artha beta on TestFlight.',
  },
  {
    date: '2026-11-17',
    product: 'Artha',
    title: 'Where the money went, at a glance',
    body:
      'Cash flow in Artha now draws where the month’s money went: from who paid you, into bills, each kind of spending, your goals and what you kept, with every purchase counted once. Tap a band to see the purchases behind it. On iPhone, a trip can sit on the Lock Screen and in the Dynamic Island while it runs, showing what’s left for today, and Siri can now tell you what a category cost this month, what’s due this week and what’s left for a trip, or split a bill so everyone else’s share is owed to you. Today also remembers which number you like to see first. On the website now, and in the Artha beta on TestFlight.',
  },
  {
    date: '2026-11-16',
    product: 'Artha',
    title: 'Goals that fill themselves',
    body:
      'A savings goal in Artha can now fill on its own. Point it at the transfers you already make to savings, or at a tag like #lisbon, and every matching transfer counts toward it, however it arrived. Artha offers this once, when it sees the same transfer twice. A trip or an event is a goal with an end date: while it runs, Plan shows what’s left and a daily allowance, and its spending comes out of the trip instead of what’s safe to spend this month. And money lent or borrowed, so common over bKash and Nagad, now has a home: type “lent rahim 5000”, and repayments count down what’s left. On the website now, and in the Artha beta on TestFlight.',
  },
  {
    date: '2026-11-16',
    product: 'Artha',
    title: 'Just type it',
    body:
      'Adding a purchase in Artha is now one line. Type “uber 12.50 yesterday” or “৳1,250 shwapno” and Artha fills in the amount, the day, the shop and the category as you type, in every language it speaks, with Bengali, Hindi and Arabic digits too, and no AI. On Android, where most of our users in South Asia are, the installed website now shows up in the Share menu: share a bank text and it opens ready to check and add. After a break of ten days or more, Today offers one way to catch up and then gets out of the way, and Wealth now says how long your cash would last at your usual spending. On the website now, and in the Artha beta on TestFlight.',
  },
  {
    date: '2026-11-16',
    product: 'Corres',
    title: 'No reason to open Gmail or Outlook',
    body:
      'We went through everything people still open Gmail or Outlook for, and brought it into Corres. Snooze now works the way Gmail’s does: the email leaves every tab and comes back at the top when it’s due, and Gmail and Outlook hide it too until then. Replies and forwards keep the original’s formatting and pictures, Find in Email searches inside a long message, and labels and folders can be made, renamed and deleted in Corres. Notifications show who wrote, with their photo from your Contacts or the company’s verified logo, and the ones that matter come through as Time Sensitive. Blocking a sender can now reach into Gmail and Outlook too. There is a new Inbox widget, Shortcuts that find, snooze and count mail, and an Unread list on Apple Watch. In the beta now.',
  },
  {
    date: '2026-11-12',
    product: 'Artha',
    title: 'Never the same money twice',
    body:
      'We found a whole day of purchases in Artha twice. The cause was a slow connection: an import reached Artha, the answer never came back, and pressing Import again saved everything again. Now every statement line keeps a fingerprint, so importing a statement again, or sending it twice, adds nothing, even after you rename or recategorize the first copy, while two real purchases on the same day still both come in. Adding something that looks like one already there asks first, and a Possible duplicates card on Activity finds older doubles for you to remove or keep. Statement import gained Select All, and everyone testing the apps on TestFlight now keeps Artha Pro free for good. On the website now, and in the newest beta build of the apps.',
  },
  {
    date: '2026-11-12',
    product: 'Corres',
    title: 'Pins you can always spot',
    body:
      'A tester told us they could not tell where their pinned mail ended. So every pinned email now carries its pin and a soft tint wherever it appears, and the rest of Primary starts under its own Everything Else heading. Fold the Pinned section and its heading still says who is in it, on iPhone, iPad and Mac. In the beta now.',
  },
  {
    date: '2026-11-12',
    product: 'Corres',
    title: 'A calmer mailbox',
    body:
      'After looking closely at how Gmail, Outlook, Fastmail and Spark lay out a mailbox, Corres stopped repeating itself. Pinned mail now sits only at the top of Primary, and other mailboxes keep your pins in place by date. Needs You leads each email with why it needs you, then the subject. On the Mac, section headings stay at the top as you scroll, and a pinned email always keeps its own row, so clearing out a sender never sweeps it away. In the beta now.',
  },
  {
    date: '2026-11-12',
    product: 'Corres',
    title: 'Proton Mail on the Mac, signed mail you can trust, and calmer settings',
    body:
      'Corres for Mac now works with Proton Mail through Proton Mail Bridge, and asks you to confirm Bridge\u2019s certificate rather than trusting anything blindly. Signed work email shows who signed it once Corres has checked the signature and the sender, on your device. Settings were regrouped so the Daily Brief, rules and snooze times are where you would look for them, and a full review of the app fixed some eighty smaller things, from drafts keeping their attachments to long tables of numbers never slowing Corres down. In the beta now.',
  },
  {
    date: '2026-11-12',
    product: 'Artha',
    title: 'Reports that count what has happened',
    body:
      'Artha’s Reports now stop at today, so a bill due later in the month isn’t counted as spent before it is, and it shows on its own line as still to come. Today’s spent figure works the same way. Income shows who paid you when it’s all in one category, Spending tells you when much of it isn’t sorted yet and offers a quick way to sort it, and Cash flow shows how your net worth moved over the same stretch. The forecast now sets aside the same monthly share as what’s safe to spend, and budget alerts, reminders and emails arrive in the language you use Artha in. On the website now, and in the next beta build of the apps.',
  },
  {
    date: '2026-11-12',
    product: 'Artha',
    title: 'A month that starts on payday',
    body:
      'If you\u2019re paid once a month, Artha can now start your month on payday instead of the 1st: a date you choose, or the last or second-to-last working day, moved earlier when it lands on a weekend, Friday and Saturday weekends included. What\u2019s safe to spend, the pace chart, Plan and the widgets then count to your next payday, while Reports and the month in review stay on calendar months. It\u2019s offered once, only to people it fits, and the switch is in Settings. On the website now, and in the next beta build of the apps.',
  },
  {
    date: '2026-11-11',
    product: 'Artha',
    title: 'Money set aside for the bills that come once a year',
    body:
      'A bill can now repeat every three or six months, once a year or on any cycle up to twelve months, and Artha puts a share of it aside each month, so the month it\u2019s due doesn\u2019t knock your number down. A savings goal can come out of what\u2019s safe to spend the same way. Today now shows one card at a time instead of a stack, Reports has its own tab, and Activity can show the month as a calendar, each day shaded by how it went against an even pace. Money a friend pays back counts against what you spent on them, a #tag in a note gathers a trip or a project, and every way to log spending on its own now sits in one place, with the best one for where you live first. On the website now, and in the next beta build of the apps.',
  },
  {
    date: '2026-11-11',
    product: 'Corres',
    title: 'Go through what needs you, with a reply ready',
    body:
      'Corres can now take you through Needs You one email at a time: reply, mark it handled, snooze or archive it, and the next one opens, until everything is clear. When an email asks you something, a reply in your own style is waiting in it, written on your device and never sent or saved without you. Search understands from:, subject:, before: and the other filters people know from Gmail, and can stay inside the mailbox you are in. Promotions and Updates show one row per sender, and every notification setting now lives on one page. In the beta now.',
  },
  {
    date: '2026-11-11',
    product: 'Corres',
    title: 'Rewrites on the Mac, in your own voice',
    body:
      'Corres for Mac can now rewrite what you wrote: shorter, warmer, more formal or proofread, on your Mac, from the toolbar or the Format menu. It only touches your own words, never the email you\u2019re answering or your signature, and one Undo takes it back. Shorter and warmer keep how you write, on the iPhone too. In older plain-text emails whose lines were cut at a fixed width, the sentence behind a reason in Needs You now comes back whole, in Japanese and Chinese as well as English. In the beta now.',
  },
  {
    date: '2026-11-11',
    product: 'Artha',
    title: 'A month in review, a debt plan and your subscriptions',
    body:
      'At the start of each month Artha now offers a look back: what you spent and kept, how it compared with your budget and a usual month, and where most of it went, with a picture to share that carries no amounts. Plan can now map a way out of debt, highest rate first or smallest balance first, with a slider that shows how much sooner an extra payment gets you there. It also lists your subscriptions with what each costs a year and links to the official page for cancelling the common ones. Wealth now holds the shares, funds and crypto you own, at prices you enter. On the website now, and in the beta apps.',
  },
  {
    date: '2026-11-11',
    product: 'Corres',
    title: 'Starting on the Mac, and names that read right',
    body:
      'Corres for Mac now starts the way the iPhone does: choose your email service, see what Google will show before you sign in, and watch Corres read your newest mail, then see what needs you. Over the first week, one small card a day helps you set it up. Without Pro, Needs You shows how many emails need you and why the first few do. Tap a reason and its sentence is marked in Japanese, Chinese, Korean, Arabic, Hebrew, Bengali and Ukrainian mail too, and mail sent without a name now shows who it\u2019s from, Erie County Water Authority rather than \u201cEcwa\u201d.',
  },
  {
    date: '2026-11-11',
    product: 'Artha',
    title: 'Purchases from your bank\u2019s texts',
    body:
      'Artha can now log a purchase from the text your bank sends, with no bank login and no service in between. A Shortcuts automation hands each text to Artha, and your iPhone checks it first, so anything that isn\u2019t a bank alert never leaves the phone. It works with any bank, including the banks in Bangladesh and India that text every card purchase, set up once on a word your bank\u2019s purchase texts always use, and only the purchase is saved, never the message. Your bank\u2019s alert emails can log purchases too, forwarded to a private Artha address. Stopping a bill in Plan now clears its upcoming copies, renaming one keeps it a single bill, and when Artha asks to use AI it now says Allow or Don\u2019t Allow and names Anthropic\u2019s Claude. In the beta now.',
  },
  {
    date: '2026-11-11',
    product: 'Corres',
    title: 'Needs You in every language',
    body:
      'The sharper Needs You now reads mail in all 29 languages Corres speaks, so a signature request, a failed payment or a bill due comes first whichever language it\u2019s written in, and codes and support replies stay out. Pinned mail on the Mac now sits in its own section that folds away, and a crash some testers saw on opening Corres is fixed.',
  },
  {
    date: '2026-11-10',
    product: 'Artha',
    title: 'Apple Pay logging in a few taps',
    body:
      'Making every Apple Pay purchase log itself used to mean building a Shortcuts automation by hand. On iOS 27, Artha now hands you a ready-made shortcut with everything already connected: add it, turn it on, and pay once. On earlier versions the guide opens Shortcuts in the right place and walks through each step, and it tells you as soon as the first purchase arrives. The new start and setup from a statement are in testing now.',
  },
  {
    date: '2026-11-10',
    product: 'Artha',
    title: 'Start from a bank statement',
    body:
      'Getting started with Artha now asks its three questions before the account, and the account only needs a name, an email and a password. Or drop in up to three bank statements and Artha fills in your pay and bills and brings the transactions in, still with no bank login. You add a first purchase and watch your number move, the first week brings one small thing a day, and a streak of days on pace can be shared as a picture with no amounts on it.',
  },
  {
    date: '2026-11-09',
    product: 'Corres',
    title: 'The first five minutes, and a sharper Needs You',
    body:
      'Starting Corres now shows instead of tells. Choose your email service, watch Corres read your newest mail on your iPhone, see what needs you with the reason for each, then clear a practice email with your own swipe. Notifications are asked for only after that. Needs You was checked against thousands of real emails and retuned, so receipts, codes and support desks stay out and bills, signature requests and deadlines come in. Pinned mail now sits in a section you can fold, so it never pushes new mail down.',
  },
  {
    date: '2026-11-09',
    product: 'Artha',
    title: 'Your real number in about a minute',
    body:
      'Starting Artha no longer means a blank screen. Three quick questions, what you get paid, the bills that repeat and how much you want to keep, and you see what\u2019s safe to spend for the rest of the month, with no bank login. Every question can be skipped, and a Getting started card on Today keeps the rest until it\u2019s done: a first purchase, a statement or Apple Pay, a reminder, an account.',
  },
  {
    date: '2026-11-09',
    product: 'Corres',
    title: 'Ready for 1.0, and made for iPhone Duo',
    body:
      'The build we plan to send to the App Store as 1.0 is with testers. On iPhone Duo, Corres keeps the email\u2019s buttons on the side bar when it\u2019s closed, and puts your mail and the open email either side of the fold when it\u2019s open. Emails have more room to read, tapping a reason in Needs You opens the email with its sentence marked, and trackers stay blocked even after you show images. Its privacy policy now says how long every record is kept and every way to delete it, and a new switch erases Corres\u2019s choices from your iCloud.',
  },
  {
    date: '2026-11-09',
    product: 'Artha',
    title: 'The basics, before anyone has to ask',
    body:
      'Artha now works without a connection, and a purchase you add offline, Apple Pay ones included, goes through once you\u2019re back. Money moving between your own accounts can be marked as a transfer, changing your email waits for a link sent to the new address, and you can sign out of every other device. An evening reminder to log and a Sunday summary are there if you want them. Credits on a card statement now count as money back, the assistant answers from whole months of totals, and the icons and labels read more clearly.',
  },
  {
    date: '2026-11-08',
    product: 'Artha',
    title: 'Made for iPhone Duo, and your own categories',
    body:
      'Unfolded, iPhone Duo shows Artha with a sidebar like an iPad, and any iPhone now turns sideways. Make categories of your own with an emoji, hide every amount with one tap, import several statements at once with an account made from each, and choose light or dark for Artha alone.',
  },
  {
    date: '2026-11-03',
    product: 'Corres',
    title: 'Right to left, and counting properly',
    body:
      'Corres now speaks Polish, Ukrainian, Czech, Romanian, Arabic and Hebrew, twenty-nine languages in all. Arabic and Hebrew read right to left, with swipes that follow your finger, and every language counts the way it should, from Polish few and many to the Arabic dual.',
  },
  {
    date: '2026-11-03',
    product: 'Corres',
    title: 'Twenty-three languages, and a cleaner inbox',
    body:
      'Corres now speaks Italian, Dutch, Swedish, Danish, Norwegian, Turkish, Vietnamese, Indonesian, Traditional Chinese, Canadian French, European Portuguese and British, Australian and Canadian English, and reads bills and deliveries written in them. You can also move everything from a sender to Trash or the archive in one go, with an undo, and sign your mail with your logo.',
  },
  {
    date: '2026-11-02',
    product: 'Corres',
    title: 'The Brief on your Home Screen and your wrist',
    body:
      'The Daily Brief is now a widget on the Home Screen and the Mac desktop, and sits at the top of Apple Watch and on the watch face. Its morning notification no longer skips a day. Dates are read the way the sender writes them, your own last message shows what you asked, and mail is sent over Apple\u2019s own secure connection.',
  },
  {
    date: '2026-11-02',
    product: 'Corres',
    title: 'Every picture, and a Brief that reads your month',
    body:
      'Emails now open the way their sender made them, with the pictures and text that Corres used to miss. The short line at the top of each email was rebuilt and checked against thousands of real emails, and the Daily Brief now reads a month of mail for today\u2019s plans, bills, deliveries and the replies you owe.',
  },
  {
    date: '2026-10-26',
    product: 'Artha',
    title: 'Money the way you write it',
    body:
      'Amounts get their commas as you type, rupees and taka are written in lakhs, and a phone set to Bengali or Hindi can type its own digits. Adding a house you already owned no longer shows as net worth jumping overnight.',
  },
  {
    date: '2026-10-25',
    product: 'Artha',
    title: 'Artha on Apple Watch',
    body:
      'Safe to spend in a pace ring on your wrist, a number pad for a cash purchase, and complications for the watch face. Search now reads months in eight languages, and a refund counts against what it refunds.',
    link: { label: 'Join the beta', href: 'https://testflight.apple.com/join/hj61wEUG' },
  },
  {
    date: '2026-10-25',
    product: 'Corres',
    title: 'Deadlines in every language',
    body:
      'Corres now reads deadlines, receipts, deliveries, sign-in codes and questions in all nine of its languages, follows your region\u2019s weekend for Snooze and Send Later, and shows mail in older Japanese, Chinese and Korean encodings in full. An optional Brief at the top of Needs You lists what\u2019s due today, and Corres for Mac gained Undo Send.',
  },
  {
    date: '2026-10-23',
    product: 'Studio',
    title: 'A proper home for the studio',
    body:
      'anwarcreativestudio.com is now the company site of Anwar Creative Studio: who we are, what we make, how to reach us, and the legal pages to go with it. Artha gained a public front page and its own terms on the same day.',
  },
  {
    date: '2026-10-23',
    product: 'Corres',
    title: 'Thirty-six builds in',
    body:
      'The newest Corres betas keep what you do offline: mail written without signal is kept and sent the moment you are back online, and your moves, snoozes and rules merge between your devices. Search is about ten times faster on a big mailbox.',
  },
  {
    date: '2026-10-22',
    product: 'Corres',
    title: 'Corres on Apple Watch',
    body:
      'Read what needs you on your wrist and reply by voice. Send Later and today’s deliveries also reach the Lock Screen, and Siri can write and send an email in Corres.',
  },
  {
    date: '2026-10-21',
    product: 'Artha',
    title: 'Artha for iPhone, iPad and Mac, in beta',
    body:
      'The native Artha app went to TestFlight, with a Mac version a day later. It opens on what’s safe to spend, and shares one design language with the website.',
    link: { label: 'Join the beta', href: 'https://testflight.apple.com/join/hj61wEUG' },
  },
  {
    date: '2026-10-21',
    product: 'Corres',
    title: 'Nine languages',
    body:
      'Corres now speaks Japanese, Chinese, German, Korean, French, Spanish, Portuguese and Bengali as well as English.',
  },
  {
    date: '2026-10-19',
    product: 'Corres',
    title: 'corres.app, and Corres for Mac',
    body:
      'Corres got its own website, and a native Mac app joined the iPhone and iPad versions on TestFlight.',
    link: { label: 'Visit corres.app', href: 'https://corres.app' },
  },
  {
    date: '2026-10-17',
    product: 'Corres',
    title: 'iCloud Mail and any IMAP account',
    body: 'A new mail engine of our own brings iCloud Mail and other IMAP accounts into the same inbox as Gmail and Outlook.',
  },
  {
    date: '2026-10-12',
    product: 'Corres',
    title: 'Outlook joins Gmail',
    body: 'One mail app across Gmail and Outlook, with every account in a single inbox or one at a time.',
  },
  {
    date: '2026-10-08',
    product: 'Corres',
    title: 'Corres reaches its first testers',
    body: 'The first Corres beta went out on TestFlight, less than three weeks after the first line of code.',
  },
  {
    date: '2026-09-20',
    product: 'Corres',
    title: 'Work on Corres begins',
    body: 'An email app that answers the first question of the morning: which of these need me?',
  },
  {
    date: '2026-01-04',
    product: 'Artha',
    title: 'Artha begins',
    body: 'The first version of Artha, a personal finance dashboard, built because no budgeting app would say how much was safe to spend.',
  },
]
