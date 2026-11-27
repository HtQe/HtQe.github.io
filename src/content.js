// All visible text lives here. `null` links render as plain text until filled.
import { lang } from './lang.js';
import { ar } from './content.ar.js';

const en = {
  name: 'Huthaifa Eneizat',
  subtitle: 'Flutter developer. SaaS founder. I turn ideas into products that run.',
  ui: {
    title: 'Huthaifa Eneizat — Flutter Developer & SaaS Founder | Amman, Jordan',
    nav: [['idea', 'Idea'], ['experience', 'Experience'], ['proof', 'Proof'], ['contact', 'Contact']],
    labels: { about: 'About', idea: 'Idea', experience: 'Experience', proof: 'Achievements', certs: 'Certifications', education: 'Education', contact: 'Contact' },
    caseStudy: 'Case study', before: 'Before', shipped: 'Shipped', certificates: 'certificates', programs: 'programs', email: 'Email',
    arrow: '→', chat: 'CHAT', switchTo: 'عربي', sound: ['SOUND ON', 'SOUND OFF'],
  },
  hero: {
    copy: {
      c1: ['Flutter developer.', 'SaaS founder.', 'I turn ideas into', 'products that run.'],
      c2: ['Start with the problem,', 'not the screen.'],
      c3: ['Based', 'in Amman,', 'Jordan'],
      c4: ['Business and code', 'in one head.'],
    },
    badges: ['Flutter', 'Firebase', 'AWS Certified', 'SaaS Founder', 'Amman, Jordan'],
  },

  about: {
    // <b> words are the keywords the eye should catch first
    statement: 'Most of what I build starts before the code: <b>the problem, the business, the people</b> who will use it. I build with <b>Flutter and Firebase</b>, and I run <b>my own SaaS</b>.',
    // [number, label]
    stats: [['3', 'Awards in 2026'], ['7', 'Certificates'], ['2', 'Roles today'], ['1', 'SaaS founded']],
  },

  idea: {
    title: 'Idea → Product',
    // [num, step, keyword (always visible), detail (shown on hover/focus)]
    steps: [
      ['01', 'Understand', 'Problem first', 'Start with the problem, not the screen. Before design or code, I map how the business actually works.'],
      ['02', 'Define', 'Business + code', "I've built and run my own product, so I build what the market needs, not just what's possible."],
      ['03', 'Design', 'Built for MENA', 'Designed around how people in Jordan and the MENA region actually work.'],
      ['04', 'Build', 'Built to last', 'Flutter, Firebase, AWS and AI-agent-assisted development. Clean data models and cloud-ready backends, so products grow without a rewrite.'],
      ['05', 'Launch', 'Ship small', 'A working first version beats a perfect plan. Ship, learn, repeat.'],
    ],
  },

  experience: {
    title: 'Experience',
    gymini: {
      name: 'GYMini',
      role: 'Founder & CTO',
      period: 'Jan 2026 → present',
      // [chip, hover detail]
      before: [
        ['One club only', 'A large, hand-built program made for a single club.'],
        ['Not SaaS', "It didn't solve the club's core business problem."],
        ['No manager level', 'Everything sat with the reception.'],
      ],
      after: 'SaaS platform',
      // [tag, step, keyword, detail]
      journey: [
        ['01', 'Re-architect', 'Web + mobile', 'I split the product between web and mobile, based on what each user needs.'],
        ['02', 'Listen', 'Club visits', 'I visited several clubs until the real requirements were clear, then distributed the value between owners, trainers, and members.'],
        ['03', 'Brand', 'Identity + tone', 'Identity, target audience, marketing tone, and how we talk to each client.'],
        ['04', 'Fund', 'Test funding', 'I secured the funding needed for the testing phase.'],
        ['05', 'Partner', 'Business side', 'I brought in a partner to own the business side, so I could focus fully on technology.'],
        ['06', 'Refine', 'Every screen', 'I re-studied every screen to ask whether it gives each type of user the right feeling and the right message.'],
      ],
      // [big, label, hover detail]
      facts: [
        ['100s', 'Gyms in Jordan', 'Hundreds of gyms across Jordan, concentrated in Amman.'],
        ['AR', 'Renewal reminders', 'Automated Arabic reminders reach gym members, which pushes owners to keep their subscriptions active and reduces churn.'],
        ['Live', 'Market testing', 'Currently being tested in the market.'],
      ],
      // photos: [['/gymini/1.jpg', 'caption', 'alt text (optional)'], ...]  files go in public/gymini/
      photos: [],
    },
    tulips: {
      name: 'Tulips Technologies',
      role: 'Mobile Application Developer',
      timeline: [
        ['Nov 2025', 'Intern', 'Started', ''],
        ['Feb 2026', 'Full-time', 'Present', '', true],
      ],
      points: ['Flutter apps for clients in Jordan', 'Database design + Firebase backends', 'App screens and UI/UX', 'Sprint coordination, Jira verification'],
      shipped: ['Booking and queue management app', 'Branded mobile game'],
      // photos: [['/tulips/1.jpg', 'caption'], ...]  files go in public/tulips/
      photos: [],
    },
  },

  achievements: {
    title: 'Achievements',
    // [rank, title, org, hover detail, photo path in /public (optional)]
    items: [
      ['1st', 'Seed In-Kind Funding Competition', 'Amman · 2026', 'First place among the competing ventures. Supported by Enabel and the European Union, implemented by Partners for Good.', '/seed-competition.webp'],
      ['Winner', 'Jordan Innovation', 'Leaders of Tomorrow · 2026', '', '/jordan-innovation.jpg'],
      ['Selected', 'Nashama, 4th cohort', 'Ministry of Youth · 2026', '', '/nashama.webp'],
    ],
  },

  certifications: {
    title: 'Certifications',
    // [name, date, verification url (TODO), hover detail, badge image url]
    groups: [
      { org: 'AWS', items: [['Certified Cloud Practitioner', 'Jul 2026', 'https://www.credly.com/badges/cc5abeec-f3be-4c0e-82a6-4db30ca7a441/linked_in', 'Valid to Jul 2029.', 'https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/linkedin_thumb_image.png']] },
      {
        org: 'IBM · Coursera',
        items: [
          ['Flutter and Dart', 'Oct 2026', null],
          ['Git and GitHub', 'Oct 2026', null, 'Getting Started with Git and GitHub.'],
          ['Software Engineering', 'Aug 2026', null, 'Introduction to Software Engineering.'],
        ],
      },
      { org: 'Meta · Coursera', items: [['UX/UI Design', 'Jan 2026', null, 'Principles of UX/UI Design.']] },
      {
        org: 'HTU',
        items: [
          ['Programming Zero to Hero', 'Oct 2025', null, 'Al Hussein Technical University.'],
          ['Object Oriented Programming', 'Sep 2025', null, 'Al Hussein Technical University.'],
        ],
      },
      {
        org: 'Programs',
        programs: true,
        items: [
          ['Queen Rania Entrepreneurship Competition', 'Attended', null, 'Queen Rania National Entrepreneurship Competition.'],
          ['Northern Amman hackathon workshop', '', null, 'Irada and Queen Rania Center for Entrepreneurship.'],
          ['Crown Prince Foundation workshop', 'Sep 2025', null],
          ['Growth Marketing using AI', '', null, 'Education For Employment-Jordan.'],
          ['Entrepreneurship Fundamentals', '', null, 'Entrepreneurship Fundamentals and Business Models, Leaders of Tomorrow.'],
        ],
      },
    ],
  },

  education: {
    title: 'Education',
    // [num, title, keyword, detail, live]
    items: [
      ['92.2%', 'Tawjihi', 'Literary stream', ''],
      ['2025', "Bachelor's", 'Management Information Systems', 'University of Jordan · Very Good'],
      ['2029', "Master's", 'Business Informatics', 'University of Jordan · in progress, expected 2029', true],
    ],
  },

  contact: {
    title: "Let's build something together",
    // [num, step, keyword, detail]
    steps: [
      ['01', 'Send', 'Your request', 'Tell me what you want to discuss and when suits you.'],
      ['02', 'Confirm', 'I reply', "I'll review your request and confirm a time by email."],
      ['03', 'Meet', 'We talk', ''],
    ],
    button: 'Request a meeting',
    fields: { name: 'Your name', email: 'Your email', topic: 'What do you want to discuss?', when: 'Preferred day and time' },
    sending: 'Sending…',
    thanks: "Thanks. I'll review your request and confirm a time by email.",
    error: 'Could not send. Please email me directly.',
    email: 'hothefh2016h@gmail.com',
    links: [
      ['LinkedIn', 'https://www.linkedin.com/in/huthaifa-eneizat'],
      ['GitHub', 'https://github.com/HtQe'],
      ['Download CV', '/Huthaifa-Eneizat-CV.pdf', 'download'], // 3rd item: a file that downloads instead of opening
    ],
  },
  footer: '© 2026 Huthaifa Eneizat · Amman, Jordan',
};

export const content = lang === 'ar' ? ar : en;
