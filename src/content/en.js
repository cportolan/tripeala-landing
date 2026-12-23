// English copy. Edit here and run `node src/build.js`.
// Anything in [brackets] must be filled in before publishing.

module.exports = {
  lang: 'en',
  label: 'English',
  paths: { home: 'en/', terms: 'en/terms/', privacy: 'en/privacy/', deletion: 'en/delete-account/', invite: 'invite/en/' },

  invite: {
    title: "You're invited to a trip on Tripeala",
    description: "Open the invitation to see the trip's itinerary, bookings and expenses, all in one place.",
    lead: "Someone added you to their travel group. Once you join, you all see the same trips, bookings and expenses.",
    have: "Already have the app?",
    open: "Open the invitation",
    missing: "Don't have it yet?",
    steps: ["Download Tripeala from Google Play. It's free.", "Go back to the message and tap the link again.", "Create your account or sign in, and we'll add you to the group."],
    store: "Get it on",
    testing: "Tripeala is currently in testing. If Google Play doesn't show it to you, ask the person who invited you to add you as a tester.",
    ios: "For now, Tripeala is only available on Android. Save this link and open it on an Android phone.",
    desktop: "Open this link on your phone to join the group.",
    broken: "Part of this link is missing. Ask the person who invited you to send it again.",
    expiry: "The invitation expires after 7 days."
  },

  ui: {
    nav: { features: 'Features', plans: 'Plans', privacy: 'Privacy' },
    footer: { terms: 'Terms and conditions', privacy: 'Privacy policy', deletion: 'Delete my account', contact: 'Contact', rights: 'All rights reserved.' },
    langSwitch: 'Language',
    draftBanner: 'Draft to be reviewed by a professional. This is not legal advice and must be adapted before the app is published.',
    updated: 'Last updated',
    toc: 'Contents',
    back: 'Back to home'
  },

  home: {
    seoTitle: 'tripeala · Trip planner and travel expense app',
    title: 'tripeala · Your whole trip, in one place',
    description: 'The app to organize your trips: day-by-day itinerary, expenses in any currency, checklist and your world map. Works offline. Coming soon to Android and iOS.',
    nav: { how: 'How it works', themes: 'Themes', plans: 'Plans', faq: 'FAQ', cta: 'Get the app' },
    h1: 'Your whole trip, in <em>one place.</em>',
    lead: 'Itinerary, bookings, expenses in the currency you paid and a map of everywhere you have been. For solo trips, couples or friends.',
    getOn: 'Get it on',
    soonOn: 'Coming soon to',
    soon: 'Not in the stores yet. Follow us and we will let you know on launch day.',
    perks: ['Free to start', 'Works offline', 'Español, português, English'],
    floatOffline: ['No signal?', 'It saves anyway and syncs later.'],
    floatBudget: ['You can spend', 'USD 132', 'per day'],
    ticker: ['Day-by-day itinerary', 'Expenses in USD, EUR, BRL or ARS', 'Works offline', 'Shared checklist', 'Your world map', 'Group expenses, if you want', 'Flight and check-in reminders', 'Export to PDF'],
    howKicker: 'How it works',
    howTitle: 'The whole trip, from idea to home.',
    steps: [
      { label: 'Itinerary', title: 'Your trip, day by day.', text: 'Flights, hotels, cars and tours in their place, in each destination’s local time, with what is left to pay.', shot: 'viaje_atardecer' },
      { label: 'Expenses', title: 'One expense. Three taps.', text: 'Amount, category, done. In the currency you paid, even with no signal.', shot: 'cargargasto_atardecer' },
      { label: 'Budget', title: 'Will the money last?', text: 'See how much you have spent and how much you can spend per day to make it to the end of the trip.', shot: 'gastos_atardecer' },
      { label: 'Checklist', title: 'Forget nothing.', text: 'Make the list of what to pack and do before you leave, and share it with whoever travels with you.', shot: 'checklist_atardecer' },
      { label: 'Stats', title: 'How much, on what, and when.', text: 'Spending by category, person and day, so you know where the money went (and plan the next one better).', shot: 'estadisticas_atardecer' }
    ],
    featKicker: 'Built for real trips',
    featTitle: 'The details that make the difference.',
    features: [
      { icon: 'offline', title: 'Works offline', text: 'Log everything on the plane, on the road or up a mountain. It syncs when you are back online.' },
      { icon: 'fx', title: 'Any currency', text: 'We keep what you paid and show the equivalent in your trip currency, with the day’s rate.' },
      { icon: 'group', title: 'Groups, if you want', text: 'Two of you or ten. Splitting expenses is optional: if you travel as a couple and don’t split, you don’t have to.' },
      { icon: 'bell', title: 'Reminders', text: 'Flights, check-in and pending payments, with the alerts you choose.' },
      { icon: 'pdf', title: 'Everything in PDF', text: 'Itinerary, expenses and checklist in one PDF to print or share.' },
      { icon: 'lang', title: 'Three languages', text: 'English, Spanish and Portuguese. It follows your phone’s language and currency.' }
    ],
    mapKicker: 'My map',
    mapTitle: 'Paint the world.',
    mapText: 'Every country you visit gets painted on your globe, just by adding your trips. Spin it and see everywhere you have been.',
    mapLevels: [['Visited', 'Countries from the trips you have taken.'], ['Planned', 'The ones on your upcoming trips.'], ['To discover', 'Everything still ahead.']],
    themesKicker: 'Themes',
    themesTitle: 'Make it yours.',
    themesText: 'Five themes so the app looks the way you like. Tap one and watch it change.',
    themes: ['Sunset', 'Ocean', 'Jungle', 'Lavender', 'Night'],
    plansKicker: 'Plans',
    plansTitle: 'Start free. Grow when your group grows.',
    plansSub: 'Offline mode, checklist and reminders are in every plan.',
    perMonth: '/mo',
    popular: 'Most popular',
    plans: [
      { name: 'Mochila', tag: 'Free', price: '0', items: ['2 active trips', 'Group of up to 2 people', 'Country map and itinerary PDF', 'Offline, checklist and reminders'] },
      { name: 'Valija', tag: 'Basic', price: '5', featured: true, items: ['Unlimited active trips', 'Groups of up to 6 people', 'Exact-amount splits and global stats', 'All themes and expenses PDF'] },
      { name: 'Trotamundos', tag: 'Complete', price: '15', items: ['Everything in Valija', 'Groups of up to 12 people', 'Unlimited templates and 10 GB of attachments', '“Your year of travel”, your yearly recap'] }
    ],
    plansNote: 'Reference prices in US dollars. Each store charges in your local currency. Subscriptions renew automatically and can be cancelled anytime from Google Play or the App Store.',
    faqKicker: 'FAQ',
    faqTitle: 'What people ask us most.',
    faq: [
      ['Is it free?', 'Yes. The Mochila plan is free forever and covers a couple’s trip. If you want more trips, more people or more features, there are paid plans.'],
      ['Does it work offline?', 'Yes. Everything you log is saved on your phone first and syncs when you are back online.'],
      ['Which currencies can I use?', 'Dollars, euros, reais, Argentine pesos and more. We keep the original amount and show the equivalent in your trip currency. It is only a record: we never connect to your bank.'],
      ['Can I use it with my group?', 'Yes. Invite whoever travels with you and everyone sees the same trip. Splitting expenses is optional.'],
      ['Which languages and phones?', 'English, Spanish and Portuguese, on Android and iOS.'],
      ['When is it coming out?', 'Soon. Follow us and we will tell you the day it hits the stores.'],
      ['What about my data?', 'It is yours. You can delete your account anytime. Our privacy policy explains everything.']
    ],
    socialKicker: 'Follow us',
    socialTitle: 'Tips, destinations and launch news.',
    socialText: 'We share ideas to travel better and you will be the first to know when the app is out.',
    socialSoon: 'Soon',
    ctaTitle: 'Where to next?',
    ctaText: 'tripeala is coming soon to Android and iOS.',
    contactText: 'Questions? Write to'
  },

  terms: {
    title: 'Terms and conditions',
    description: 'Terms and conditions for using the Tripeala app.',
    intro: 'These terms govern your use of the Tripeala mobile app (the “App”) and this website. By creating an account or using the App you agree to these terms. If you do not agree, do not use the App.',
    sections: [
      ['Who we are', `<p>The App is developed and provided by <strong>Tripeala</strong>, an independent project based in Argentina (“Tripeala”, “we”, “us”), listed as the developer on Google Play and the App Store. You can reach us at <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['The service', `<p>Tripeala is a tool to plan and organize trips: create trips, store bookings and attachments, log expenses (online or offline), split costs between travelers if you choose to, build packing lists, get reminders, and mark on a map the places you have visited, plan to visit or want to see.</p><p>The App does not sell tickets or bookings, does not process payments between travelers and is not connected to banks or wallets. Everything recorded in the App is informational and entered by users.</p>`],
      ['Your account', `<ul><li>You can create an account with email and password, with Google or with Apple.</li><li>You must be at least 13 years old. If you are under 18, you need permission from a parent or legal guardian.</li><li>You are responsible for keeping your login confidential and for the information you enter. Let us know if you notice unauthorized use.</li><li>You can delete your account at any time in the App or by following the steps in <a href="{{deletionUrl}}">Delete my account</a>.</li></ul>`],
      ['Travel groups', `<p>You can invite other people to your group. Group members can see and edit that group's trips, bookings, expenses, lists and places according to their role. Before inviting someone, keep in mind they will see that information. The group owner can remove members, and a group's paid subscription benefits all of its members within that group.</p>`],
      ['Plans and subscriptions', `<ul><li>The App has a free plan and paid plans with monthly or yearly subscriptions. The features and limits of each plan are shown in the App before you pay.</li><li>Payments are processed exclusively through Google Play or the App Store, using your store account. We never receive or store your card details.</li><li><strong>Subscriptions renew automatically</strong> at the end of each period unless you cancel at least 24 hours before renewal in your store's subscription settings.</li><li>If there is a free trial, the chosen plan is charged when it ends unless you cancel before then.</li><li>Refunds are handled under Google Play's or Apple's policies. This does not limit any rights you have under the consumer protection laws of your country.</li><li>We may change plan prices or features with advance notice. Price changes apply from the next renewal, and the store may ask you to accept them.</li><li>If you downgrade, we do not delete your data: anything above the free plan's limits becomes read-only.</li></ul>`],
      ['Exchange rates and calculations', `<p>The App shows currency conversions using rates from third-party public sources (for example, DolarAPI). They are indicative, may be delayed or inaccurate, and are not financial advice. Totals, balances and expense splits depend on the data entered by users.</p>`],
      ['Acceptable use', `<p>You may not use the App for illegal activities, to upload content that infringes others' rights, is offensive or contains malware, or to try to access other people's data, overload or breach our systems, or copy or resell the service.</p>`],
      ['Your content', `<p>What you add to the App (trips, expenses, notes, attachments, profile photos) is yours. You grant us a limited, non-exclusive, royalty-free license to store, process and display it solely to provide the service to you and the members of your groups. How we handle your personal data is explained in our <a href="{{privacyUrl}}">Privacy policy</a>.</p>`],
      ['Intellectual property', `<p>The App, its design, brand, logo and code belong to us or are used under license. These terms do not give you any rights to them other than to use the App for personal, non-commercial purposes.</p><p>Place data in the destination search comes from <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> and its contributors, and is available under the Open Database License (ODbL).</p>`],
      ['Availability', `<p>We do our best to keep the App running, but there may be interruptions, bugs or maintenance. Changes made offline are stored on your phone until they sync: if you delete the App or lose your phone before syncing, those changes may be lost. We recommend exporting important trip information to PDF.</p>`],
      ['Liability', `<p>To the extent permitted by law, the App is provided “as is”. We are not responsible for bookings, payments or services purchased from third parties, for decisions made based on the App's exchange rates or calculations, or for indirect losses. Nothing here limits any rights you have under applicable consumer protection laws.</p>`],
      ['Suspension and termination', `<p>You can stop using the App and delete your account whenever you like. We may suspend or close accounts that breach these terms, giving notice where possible. Deleting your account does not automatically cancel a store subscription: cancel it in Google Play or the App Store too.</p>`],
      ['Additional terms for iOS', `<p>If you download the App from the App Store: these terms are between you and us, not Apple. Apple is not responsible for the App or its content, has no obligation to provide maintenance or support, and is not liable for any claims relating to the App (including product liability, legal compliance or intellectual property claims). If the App fails to conform to any applicable warranty, you may notify Apple, and Apple may refund the purchase price, if any. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them. You represent that you are not located in a country subject to a US Government embargo and are not on any US Government list of restricted parties. Apple's <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">standard terms of use</a> also apply.</p>`],
      ['Changes to these terms', `<p>We may update these terms. If a change is significant, we will notify you in the App or by email before it takes effect. If you keep using the App afterwards, you accept the new version.</p>`],
      ['Governing law', `<p>These terms are governed by the laws of Argentina. If you are a consumer, you may bring claims before the courts and consumer protection authorities where you live, and you keep any rights granted by the laws of your country of residence.</p>`],
      ['Contact', `<p>Questions about these terms: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  privacy: {
    title: 'Privacy policy',
    description: 'How the Tripeala app collects, uses, shares and protects your data.',
    intro: 'This policy explains what data the Tripeala app (the “App”) collects, what we use it for, who we share it with and what rights you have. We wrote it in plain language: if anything is unclear, email us.',
    summaryTitle: 'In short',
    summary: ['We do not sell your data or show ads.', 'We do not access your phone\'s GPS location: the map is built from the destinations you add.', 'We never see your card details: payments are processed by Google Play or the App Store.', 'You can export your trips to PDF and delete your account and data at any time.'],
    sections: [
      ['Data controller', `<p><strong>Tripeala</strong>, an independent project based in Argentina and the App's developer on Google Play and the App Store, is responsible for processing your data. Contact: <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['What data we collect', `<div class="tbl"><table><thead><tr><th>Type</th><th>Data</th><th>Source</th></tr></thead><tbody>
<tr><td>Account</td><td>Name, email, password (stored encrypted) or Google or Apple identifier. If you use Apple's “Hide My Email”, we receive a relay address.</td><td>You, Google or Apple</td></tr>
<tr><td>Profile</td><td>Display name, optional photo or avatar, language, default currency, country of residence, theme and notification preferences.</td><td>You and your phone's region settings</td></tr>
<tr><td>Trips and bookings</td><td>Destinations, dates, travelers, bookings, confirmation codes, notes, itineraries and packing lists.</td><td>You and your group</td></tr>
<tr><td>Expenses</td><td>Amount, currency, category, date, description, who paid, how it is split and type of payment method (for example, cash or card). We never ask for card numbers or bank details.</td><td>You and your group</td></tr>
<tr><td>Map places</td><td>Countries and cities from the destinations you add to your trips.</td><td>You and your group</td></tr>
<tr><td>Attachments</td><td>Files you upload, such as vouchers, tickets or confirmations.</td><td>You and your group</td></tr>
<tr><td>Subscription</td><td>Current plan, start and renewal dates, store and purchase identifier. We never receive card details.</td><td>Google Play, App Store and RevenueCat</td></tr>
<tr><td>Technical data</td><td>Push notification token, phone model and operating system, App version, language and region, and error logs.</td><td>Your phone</td></tr>
</tbody></table></div>
<p>What you add is also stored on your phone so the App works offline, and it is removed if you uninstall the App or sign out. If you turn on fingerprint or face unlock when opening the App (under Profile → Security), your phone does the check and also lets you use its PIN or pattern: the App only learns whether it succeeded, and we never receive or store your biometric data.</p>
<p>The App does not access your precise location, contacts, microphone or camera. It only receives the photos and files you choose to upload.</p>`],
      ['How we use it', `<ul><li>Create and maintain your account and sign you in.</li><li>Provide the App's features: store and sync your trips, calculate totals, conversions and balances, show your map and stats, and generate PDFs.</li><li>Share information with the members of the groups you belong to.</li><li>Send the notifications and reminders you turned on.</li><li>Manage your subscription and your plan's limits.</li><li>Answer questions, provide support and send important service notices.</li><li>Keep the App secure, prevent abuse and fix bugs.</li></ul><p>We do not use your data for advertising or commercial profiling, and we do not sell it.</p>`],
      ['Legal basis', `<p>We process your data because it is necessary to provide the service you asked for (performance of a contract), with your consent (for example, for notifications, which you can turn off), to comply with legal obligations, and for our legitimate interest in keeping the App secure and working.</p>`],
      ['Who we share it with', `<p>Only with the members of your travel groups and with providers that help us run the App, who process data on our behalf under confidentiality obligations:</p><ul><li><strong>Supabase</strong>: database, authentication and file storage.</li><li><strong>Google</strong> and <strong>Apple</strong>: sign-in, if you choose to use them, and payment processing in their stores.</li><li><strong>RevenueCat</strong>: subscription status management.</li><li><strong>Expo</strong> (and Google's and Apple's notification services): delivery of push notifications and App updates. To check for an update, the App reports its version, the operating system and a random installation identifier.</li></ul><p><strong>Destination search.</strong> When you search for a destination, your phone directly queries Nominatim, OpenStreetMap's search service, which the OpenStreetMap Foundation runs independently. It receives the text you typed, the App's language and technical connection data such as your IP address. We do not send it your name, your email or your trip data. We recommend not typing personal information into that search. You can read their <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">privacy policy</a>.</p><p>For exchange rates we query public services (for example, DolarAPI) without sending them any personal data. We may also share data if required by law or a competent authority.</p>`],
      ['International transfers', `<p>Some providers store data on servers outside your country (for example, in the United States or the European Union). In those cases we require appropriate safeguards, such as contractual clauses, as required by applicable law.</p>`],
      ['How long we keep it', `<p>For as long as your account is active. If you delete your account, we delete your personal data within 30 days, except what we must keep by law (for example, billing records), which is kept only as long as required. Backups are deleted in their normal cycles, within up to 30 additional days.</p><p>If you were in a group with other people, shared trips and expenses that they still need are kept without your name (for example, as “Former member”).</p>`],
      ['Security', `<p>We use encrypted connections (HTTPS), hashed passwords, per-user and per-group access rules in the database, and restricted access to our systems. No system is completely secure: if we detect an incident affecting your data, we will notify you as required by law.</p>`],
      ['Your rights', `<p>You can access, correct and update your data, ask us to delete it, object to certain uses and request a copy in a portable format. In the App you can correct your data, delete your account and download each trip's itinerary and checklist as a PDF (and expenses too, with the Valija and Trotamundos plans). The PDF is a summary to read or share: if you want a full copy of your data, you can request it for free on any plan. For that and anything else, email <a href="mailto:{{email}}">{{email}}</a> and we will respond within the legal time limits.</p><p>Depending on where you live, you have additional rights under laws such as Argentina's Law 25.326, Brazil's LGPD, the EU GDPR or the California CCPA/CPRA, including the right to complain to your local data protection authority. We do not sell or share personal information for cross-context behavioral advertising.</p>`],
      ['Deleting your account', `<p>You can delete your account and data in the App under <strong>Profile → Security → Delete account</strong>, or by following the steps in <a href="{{deletionUrl}}">Delete my account</a> even if you no longer have the App installed.</p>`],
      ['Children', `<p>The App is not directed at children under 13, and we do not knowingly collect their data. If you are a parent or guardian and believe a child has given us data, email us and we will delete it.</p>`],
      ['Changes to this policy', `<p>If we make significant changes to this policy, we will notify you in the App or by email before they apply. The last updated date is shown above.</p>`],
      ['Contact', `<p>For any privacy questions: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  deletion: {
    title: 'Delete your Tripeala account',
    description: 'How to request deletion of your Tripeala account and associated data.',
    intro: 'You can delete your Tripeala account and data at any time, in the App or from this page even if you no longer have it installed.',
    appTitle: 'In the App',
    appSteps: ['Open Tripeala and sign in.', 'Go to <strong>Profile → Security</strong>.', 'Tap <strong>Delete account</strong> (at the bottom) and confirm by typing the word it asks for.', 'If you are the only owner of a group with other members, you will first need to transfer ownership to another member.'],
    webTitle: 'Without the App',
    webText: 'Email <a href="mailto:{{email}}?subject=Delete%20my%20Tripeala%20account">{{email}}</a> from the address you signed up with, using the subject “Delete my account”. To protect your account, we will ask you to confirm the request from that address. If you signed up with Apple using “Hide My Email”, include the relay address shown in your Apple ID settings.',
    whatTitle: 'What is deleted and what is kept',
    what: ['Your account, profile, personal trips, expenses, marked places, lists, attachments and preferences are deleted.', 'Trips and expenses in groups with other people are kept for them without your name (you appear as “Former member”).', 'Records we are required by law to keep (for example, billing records) are kept only for as long as required.', 'Deletion is completed within 30 days; backups are deleted in their normal cycles.'],
    subTitle: 'Important: your subscription',
    subText: 'Deleting your account does not cancel a subscription purchased in Google Play or the App Store. Cancel it in the store so it does not renew: on Android, Google Play → Payments & subscriptions → Subscriptions; on iPhone, Settings → your name → Subscriptions.'
  }
};
