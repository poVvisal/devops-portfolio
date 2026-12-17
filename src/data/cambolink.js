export const camboLinkCaseStudy = {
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
