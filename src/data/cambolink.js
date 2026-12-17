const CAMBOLINK_EN = {
  id: 'cambolink21',
  title: 'CamboLink21: Bus Booking App Redesign',
  shortSummary:
    'Mobile UX redesign for bus riders in Cambodia. Fixes missing boarding tickets and VPN crash screens while wiring up buried support and 10% app promos.',
  figmaUrl:
    'https://www.figma.com/design/bhcJsnlLDDzGht82IDOJX6/Case-Study---Cambolink21---Pov-Visal?node-id=467-91',
  tags: ['Figma', 'Design Systems', 'WCAG AA 4.5:1', 'Usability Testing', 'Mobile UX'],
  metrics: [
    { label: 'Android 15 audit', value: '10 issues (3 Sev-4)' },
    { label: 'User research', value: '5 interviews + 1 live obs' },
    { label: 'Primary CTA contrast', value: '8.2:1 Lime + Ink' },
    { label: 'Touch target floor', value: '44-48px across 3 flows' },
  ],
  screens: [
    {
      id: 'home',
      title: 'Home screen & route search',
      caption: 'Khmer/English greeting puts 44px route search, 8.2:1 Lime CTA, and destination cards above the fold.',
      src: '/cambolink/home.png',
    },
    {
      id: 'tickets',
      title: 'Active tickets & offline QR',
      caption: 'Dedicated 48px Tickets tab opens an offline-saved pass with seat 14A, Gate 04, and QR code CL21-88492.',
      src: '/cambolink/tickets.png',
    },
    {
      id: 'support',
      title: 'Customer support modal',
      caption: 'Lists daily support hours (5:00 AM - 11:00 PM), 24/7 urgent hotline, Phnom Penh HQ address, and FAQ fallback.',
      src: '/cambolink/support.png',
    },
    {
      id: 'offers',
      title: 'Offers & 10% app promos',
      caption: 'Direct promo cards for PCHUMBEN10 (10% off) and CAMBOPASS3 (12,000 KHR) with 1-tap apply buttons.',
      src: '/cambolink/offers.png',
    },
    {
      id: 'case-study-cover',
      title: 'Case study deck cover (01 / 14)',
      caption: 'Opening sheet of the 14-page Figma case study covering scope, WCAG AA contrast targets, and three flows.',
      src: '/cambolink/case-study-cover.png',
    },
  ],
  sections: [
    {
      step: '01',
      heading: 'Audit and core problems',
      body: 'An Android 15 audit on Sep 11, 2026 found 10 usability issues across three walkthroughs. Three Severity-4 blockers broke search and boarding.',
      bullets: [
        'Empty home search froze the route dropdown until the app restarted.',
        'VPN traffic triggered raw Cloudflare HTML pages. The Tickets tab returned raw <!DOCTYPE html> with no offline pass.',
        'Route titles mixed hardcoded Khmer and English, empty searches showed fake Available rows, and translucent checkout buttons overlapped content.',
      ],
    },
    {
      step: '02',
      heading: 'User research',
      body: 'Five adult rider interviews in Phnom Penh (Sep 5-26, 2026) and one live iPhone observation showed why loyal Cambolink riders still book on RedBus.',
      bullets: [
        'Riders treat base fares as average. They book direct only when the 10% app promo and ABA or ACLEDA checkout work cleanly.',
        'Vanishing post-payment tickets forced riders to call customer service right before boarding.',
        'During live observation, the rider tapped a quick Siem Reap destination chip right away instead of typing the route.',
      ],
    },
    {
      step: '03',
      heading: 'Design system and WCAG AA contrast',
      body: 'Built an 8pt baseline grid (4 columns, 16px margin, 20px gutter) with Instrument Sans, Inter, and Kantumruy Pro for Khmer text. Every color pair meets WCAG AA (>= 4.5:1).',
      bullets: [
        'Replaced failing legacy green (#17A36A at 3.24:1) with Lime #92C947 and Ink #181818 (8.2:1).',
        'Set action text on white to #117E52 (5.08:1) and replaced failing red (#ED3636 at 4.05:1) with #CC2424 (5.37:1).',
        'Set buttons, inputs, and the 4-tab bottom bar (Home, Tickets, Routes, Account) to 44-48px tap targets.',
      ],
    },
    {
      step: '04',
      heading: 'Three redesigned flows',
      body: 'Every task path ships with an explicit empty or offline fallback so riders never hit a blank dead end.',
      bullets: [
        'Active tickets: Offline-saved boarding card with seat, gate, QR pass (CL21-88492), support link, and a Browse Routes empty state.',
        'Support hub: Fixed the mislabeled Account header, renamed the Support row to Help & Contact Support, and added 5:00 AM - 11:00 PM live hours plus a 24/7 urgent line.',
        'Promotions: Replaced the unlinked grey Home banner with a clickable 10% Pchum Ben card wired to 1-tap Copy & Apply for PCHUMBEN10.',
      ],
    },
    {
      step: '05',
      heading: 'Usability test and limits',
      body: 'A moderated think-aloud test on Nov 11, 2026 caught two defects that were fixed before handoff. UI changes alone cannot solve backend blocks.',
      bullets: [
        'Fixed the dead Home promo banner by linking it straight to PCHUMBEN10 with 1-tap apply.',
        'Fixed support discovery by correcting the Account header and surfacing support hours plus an after-hours FAQ.',
        'Open limits: Cloudflare VPN blocks and server ticket-sync lag require backend fixes. Next tests need 3-5 bus riders on weak cellular signal plus full ABA/ACLEDA KHR checkout.',
      ],
    },
  ],
};

const CAMBOLINK_KM = {
  ...CAMBOLINK_EN,
  title: 'CamboLink21៖ ការរចនាឡើងវិញកម្មវិធីកក់សំបុត្រឡានក្រុង',
  shortSummary:
    'ការរចនា UX លើទូរស័ព្ទសម្រាប់អ្នកដំណើរឡានក្រុងនៅកម្ពុជា ដើម្បីដោះស្រាយបញ្ហាបាត់សំបុត្រ ការគាំងពេលប្រើ VPN ការលាក់ទំនាក់ទំនងជំនួយ និងប្រូម៉ូសិនបញ្ចុះតម្លៃ 10%។',
  metrics: [
    { label: 'ការត្រួតពិនិត្យ Android 15', value: '10 បញ្ហា (កម្រិតធ្ងន់ 3)' },
    { label: 'ការស្រាវជ្រាវអ្នកប្រើប្រាស់', value: 'សម្ភាសន៍ 5 នាក់ + សង្កេតផ្ទាល់ 1' },
    { label: 'កម្រិតពណ៌ប៊ូតុងចម្បង', value: '8.2:1 Lime + Ink' },
    { label: 'ទំហំប៊ូតុងចុចអប្បបរមា', value: '44-48px លើលំហូរទាំង 3' },
  ],
  screens: [
    {
      id: 'home',
      title: 'អេក្រង់ដើម និងការស្វែងរកផ្លូវ',
      caption: 'ការស្វាគមន៍ពីរភាសា ដាក់ប្រអប់ស្វែងរក 44px ប៊ូតុង Lime 8.2:1 និងកាតគោលដៅនៅលើអេក្រង់ដំបូង។',
      src: '/cambolink/home.png',
    },
    {
      id: 'tickets',
      title: 'សំបុត្រសកម្ម និង QR គ្មានអ៊ីនធឺណិត',
      caption: 'ផ្ទាំង Tickets ទំហំ 48px បើកសំបុត្រដែលរក្សាទុកក្រៅបណ្តាញ មានលេខកៅអី 14A, Gate 04 និង QR កូដ CL21-88492។',
      src: '/cambolink/tickets.png',
    },
    {
      id: 'support',
      title: 'ផ្ទាំងទំនាក់ទំនងសេវាបម្រើអតិថិជន',
      caption: 'បង្ហាញម៉ោងបម្រើប្រចាំថ្ងៃ (5:00 ព្រឹក - 11:00 យប់) លេខបន្ទាន់ 24/7 អាសយដ្ឋានស្នាក់ការភ្នំពេញ និងសំណួរញឹកញាប់។',
      src: '/cambolink/support.png',
    },
    {
      id: 'offers',
      title: 'ការផ្តល់ជូន និងប្រូម៉ូសិន 10% ក្នុងកម្មវិធី',
      caption: 'កាតប្រូម៉ូសិនផ្ទាល់សម្រាប់ PCHUMBEN10 (បញ្ចុះ 10%) និង CAMBOPASS3 (12,000 រៀល) ដោយចុចប្រើតែម្តង។',
      src: '/cambolink/offers.png',
    },
    {
      id: 'case-study-cover',
      title: 'ទំព័រក្របករណីសិក្សា (01 / 14)',
      caption: 'ទំព័រដំបូងនៃករណីសិក្សា Figma 14 ទំព័រ ដែលសង្ខេបវិសាលភាព គោលដៅកម្រិតពណ៌ WCAG AA និងលំហូរទាំង 3។',
      src: '/cambolink/case-study-cover.png',
    },
  ],
  sections: [
    {
      step: '01',
      heading: 'ការត្រួតពិនិត្យ និងបញ្ហាស្នូល',
      body: 'ការត្រួតពិនិត្យលើ Android 15 ថ្ងៃ 11 កញ្ញា 2026 រកឃើញបញ្ហាប្រើប្រាស់ 10 កន្លែង ក្នុងនោះមានបញ្ហាកម្រិតធ្ងន់ 3 ដែលរំខានការស្វែងរក និងការឡើងឡាន។',
      bullets: [
        'ការស្វែងរកទទេធ្វើឱ្យប្រអប់ជ្រើសរើសផ្លូវគាំង រហូតដល់បិទបើកកម្មវិធីវិញ។',
        'ការប្រើ VPN បង្ហាញកូដ HTML របស់ Cloudflare ហើយផ្ទាំង Tickets បង្ហាញ <!DOCTYPE html> ដោយគ្មានសំបុត្រក្រៅបណ្តាញ។',
        'ឈ្មោះផ្លូវលាយឡំខ្មែរនិងអង់គ្លេស ការស្វែងរកទទេបង្ហាញជួរ Available ក្លែងក្លាយ ហើយប៊ូតុងទូទាត់ជាន់លើអក្សរ។',
      ],
    },
    {
      step: '02',
      heading: 'ការស្រាវជ្រាវអ្នកប្រើប្រាស់',
      body: 'ការសម្ភាសន៍អ្នកដំណើរ 5 នាក់នៅភ្នំពេញ (5-26 កញ្ញា 2026) និងការសង្កេតផ្ទាល់លើ iPhone បង្ហាញមូលហេតុដែលអតិថិជននៅតែទៅកក់លើ RedBus។',
      bullets: [
        'អ្នកដំណើរគិតថាតម្លៃធម្មតាប្រហាក់ប្រហែលគ្នា ដូច្នេះពួកគេកក់ផ្ទាល់លុះត្រាតែប្រូម៉ូសិន 10% និងការទូទាត់ ABA ឬ ACLEDA ដំណើរការរលូន។',
        'សំបុត្រដែលបាត់បន្ទាប់ពីបង់ប្រាក់ បង្ខំឱ្យអ្នកដំណើរទូរស័ព្ទទៅសេវាអតិថិជនមុនពេលឡើងឡាន។',
        'ក្នុងការសង្កេតផ្ទាល់ អ្នកប្រើប្រាស់ចុចលើប៊ូតុងគោលដៅសៀមរាបភ្លាមៗ ជំនួសឱ្យការវាយឈ្មោះផ្លូវ។',
      ],
    },
    {
      step: '03',
      heading: 'ប្រព័ន្ធរចនា និងកម្រិតពណ៌ WCAG AA',
      body: 'រៀបចំប្រព័ន្ធ Grid 8pt (4 ជួរឈរ, margin 16px, gutter 20px) ដោយប្រើ Instrument Sans, Inter និង Kantumruy Pro សម្រាប់អក្សរខ្មែរ។ គូពណ៌ទាំងអស់ឆ្លងកាត់ WCAG AA (>= 4.5:1)។',
      bullets: [
        'ប្តូរពណ៌បៃតងចាស់ (#17A36A កម្រិត 3.24:1) មក Lime #92C947 ជាមួយអក្សរ #181818 (8.2:1)។',
        'កំណត់អក្សរសកម្មភាពលើផ្ទៃសទៅ #117E52 (5.08:1) និងប្តូរពណ៌ក្រហមចាស់ (#ED3636 កម្រិត 4.05:1) ទៅ #CC2424 (5.37:1)។',
        'កំណត់ប៊ូតុង ប្រអប់បញ្ចូល និងរបារខាងក្រោម 4 ផ្ទាំង (Home, Tickets, Routes, Account) ឱ្យមានទំហំចុច 44-48px។',
      ],
    },
    {
      step: '04',
      heading: 'លំហូរទាំង 3 ដែលបានរចនាឡើងវិញ',
      body: 'គ្រប់លំហូរការងារមានទំព័រទទេ ឬទំព័របម្រុងក្រៅបណ្តាញច្បាស់លាស់ ដើម្បីកុំឱ្យអ្នកដំណើរជាប់គាំង។',
      bullets: [
        'សំបុត្រសកម្ម៖ កាតឡើងឡានក្រៅបណ្តាញ មានកៅអី Gate, QR (CL21-88492) តំណជំនួយ និងប៊ូតុងរកផ្លូវពេលគ្មានសំបុត្រ។',
        'មជ្ឈមណ្ឌលជំនួយ៖ កែចំណងជើង Account ប្តូរឈ្មោះជួរជំនួយទៅ Help & Contact Support និងបន្ថែមម៉ោងបម្រើ 5:00 ព្រឹក - 11:00 យប់ ព្រមទាំងលេខបន្ទាន់ 24/7។',
        'ប្រូម៉ូសិន៖ ប្តូរផ្ទាំងប្រផេះដែលចុចមិនបាន មកជាកាតភ្ជុំបិណ្ឌបញ្ចុះ 10% ដែលចុចចម្លង និងប្រើកូដ PCHUMBEN10 ភ្លាមៗ។',
      ],
    },
    {
      step: '05',
      heading: 'ការសាកល្បងប្រើប្រាស់ និងដែនកំណត់',
      body: 'ការសាកល្បងជាមួយអ្នកប្រើប្រាស់ថ្ងៃ 11 វិច្ឆិកា 2026 រកឃើញបញ្ហា 2 ដែលបានកែមុនបញ្ចប់។ ការកែ UI តែឯងមិនអាចដោះស្រាយបញ្ហា Backend បានទេ។',
      bullets: [
        'ដោះស្រាយផ្ទាំងប្រូម៉ូសិនដែលចុចមិនបាន ដោយភ្ជាប់ផ្ទាល់ទៅកូដ PCHUMBEN10 ចុចប្រើតែម្តង។',
        'កែលម្អការស្វែងរកជំនួយ ដោយកែចំណងជើង Account និងបង្ហាញម៉ោងបម្រើ រួមជាមួយ FAQ ក្រៅម៉ោង។',
        'ដែនកំណត់នៅសល់៖ ការរារាំង VPN របស់ Cloudflare និងភាពយឺតយ៉ាវនៃការធ្វើសមកាលកម្មសំបុត្រត្រូវការកែ Backend។ ការសាកល្បងបន្ទាប់ត្រូវធ្វើជាមួយអ្នកដំណើរ 3-5 នាក់លើសេវាខ្សោយ និងការទូទាត់ ABA/ACLEDA ជាប្រាក់រៀល។',
      ],
    },
  ],
};

export function getCamboLinkCaseStudy(lang) {
  return lang === 'km' ? CAMBOLINK_KM : CAMBOLINK_EN;
}
