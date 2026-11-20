import { heroCentered, heroSplit, imageText, textBlock, section, timeline, faq, callout, contactCard, contactForm, scheduleCards, tourCta, eyebrow, btn, link, P } from '../components.mjs';
import { logo } from '../photos.mjs';
import { CAMPUSES, CAMPUS_LIST, OAK_GROVE_FACTS as OG, TUITION_GUIDE, tourHref } from '../content/site.mjs';

const R = CAMPUSES.rockridge;
const O = CAMPUSES['oak-grove'];

const campusTourButtons = `<div class="actions" style="justify-content:center">${btn(tourHref('rockridge'), 'Tour Rockridge', 'primary')}${btn(tourHref('oak-grove'), 'Tour Oak Grove', 'primary')}</div>`;

// ── /admissions/ ────────────────────────────────────────────────────────────
export const admissions = {
  path: '/admissions/',
  crumb: 'Admissions',
  title: 'Admissions | Rockridge Montessori School',
  description: 'Begin your family’s Montessori journey: explore our programs, schedule a tour, and learn how admissions works at Rockridge Montessori School in Oakland.',
  main: [
    heroCentered({
      eyebrow: 'ADMISSIONS',
      h1: 'Your Family’s Montessori Journey Begins Here',
      lede: '<p>Choosing a school is an important decision. Our admissions process is designed to help you get to know Rockridge Montessori, explore our learning environments, and determine the right fit for your child.</p>',
      ctas: [{ href: tourHref(), label: 'Schedule a Tour', variant: 'primary' }, { href: '/admissions/how-to-apply/', label: 'How to Apply', variant: 'ghost' }],
    }),
    textBlock({
      eyebrow: 'OUR APPROACH',
      h2: 'A Thoughtful, Personal Process',
      body: P(
        'Every family brings unique hopes, questions, and priorities to the school search.',
        'We welcome the opportunity to learn about your child, share our educational philosophy, and help you make an informed decision.'
      ),
      tone: 'ivory',
    }),
    timeline(
      [
        { title: 'Explore Our Programs', text: 'Learn about our infant (Rockridge), toddler (Oak Grove), preschool, and kindergarten learning environments and discover which campus may be right for your family.' },
        { title: 'Schedule a Tour', text: 'Visit our classrooms, meet members of our team, and experience Montessori learning firsthand.' },
        { title: 'Complete the Application', text: 'After learning more about the school, families can proceed with the appropriate registration or application process.' },
        { title: 'Student Visit, When Applicable', text: 'Depending on the program and campus, children may be invited to participate in a classroom visit as part of the admissions process.' },
        { title: 'Enrollment', text: 'Families offered enrollment will receive information about the next steps required to secure their child’s place.' },
      ],
      { eyebrow: 'THE PATH TO ENROLLMENT', h2: 'Five Steps, Each One Supported', tone: 'cream' }
    ),
    textBlock({
      eyebrow: 'WE ARE HERE TO HELP',
      h2: 'Questions Are Always Welcome',
      body: P('Our goal is to help families understand Montessori education and determine whether Rockridge Montessori is the right environment for their child.'),
      ctas: [{ href: '/admissions/how-to-apply/', label: 'See How to Apply', variant: 'ghost' }],
      tone: 'ivory',
    }),
    faq(
      [
        { q: 'Do I need to tour before I apply?', a: P(`The first step is to schedule a tour so you can see our classrooms and learn about our programs. <a href="${tourHref()}">Schedule a tour</a> at the campus you are considering.`) },
        { q: 'Will my child visit the classroom?', a: P('Depending on the program and campus, children may be invited to participate in a classroom visit as part of the admissions process. Your admissions contact will explain what to expect.') },
        { q: 'How will I know if there is space for my child?', a: P('Availability depends on the campus, the program, and your child’s age. Our admissions team can share current availability when you get in touch.') },
        { q: 'Which campus should I contact?', a: P(`Reach out to the campus you are interested in: Rockridge at <a href="tel:${R.tel}">${R.phone}</a> or Oak Grove at <a href="tel:${O.tel}">${O.phone}</a>. If you are not sure which campus fits your family, contact admissions and we will help you find the right fit.`) },
      ],
      { h2: 'Admissions Questions', tone: 'cream' }
    ),
    section(`<div class="wrap center"><div class="section__head section__head--center">${eyebrow('VISIT US')}<h2>We Look Forward to Meeting Your Family</h2><p class="lede">Choose the campus you would like to visit.</p></div>${campusTourButtons}</div>`, { tone: 'ivory' }),
  ].join('\n'),
};

// ── /admissions/how-to-apply/ ───────────────────────────────────────────────
export const howToApply = {
  path: '/admissions/how-to-apply/',
  crumb: 'How to Apply',
  title: 'How to Apply | Rockridge Montessori School',
  description: 'A simple, supportive path to enrollment at Rockridge Montessori: begin with a visit, submit your application, and our admissions team guides each step.',
  main: [
    heroCentered({
      eyebrow: 'HOW TO APPLY',
      h1: 'A Simple, Supportive Path to Enrollment',
      lede: '<p>Our admissions team is here to guide your family through each step, from your first visit to the beginning of your child’s Montessori experience.</p>',
      ctas: [{ href: tourHref(), label: 'Start With a Tour', variant: 'primary' }],
    }),
    timeline(
      [
        { title: 'Begin With a Visit', text: 'The first step is to schedule a tour and become familiar with the school’s educational philosophy, classrooms, and programs.' },
        { title: 'Submit Your Application', text: 'Families who wish to move forward will receive the appropriate application or registration materials.' },
        { title: 'Student Visit', text: 'For certain programs, a classroom visit may be part of the process. Infant and toddler applicants may participate in a brief visit with a classroom teacher. Early childhood applicants may be invited to spend part of a school day in the classroom. Specific procedures depend on the campus and program.' },
        { title: 'Admissions Review', text: 'After the application process is complete, the school reviews the information and determines whether an appropriate placement is available.' },
        { title: 'Enrollment Confirmation', text: 'Families receiving an offer of enrollment will be guided through the required enrollment paperwork and deposit process.' },
      ],
      { eyebrow: 'STEP BY STEP', h2: 'Your Path to Enrollment', tone: 'ivory' }
    ),
    faq(
      [
        { q: 'What is the first step?', a: P(`Begin with a visit. <a href="${tourHref()}">Schedule a tour</a> to see the classrooms and meet our team.`) },
        { q: 'What happens at a student visit?', a: P('For certain programs, a classroom visit may be part of the process. Infant and toddler applicants may participate in a brief visit with a classroom teacher, and early childhood applicants may be invited to spend part of a school day in the classroom. Specific procedures depend on the campus and program.') },
        { q: 'What happens after we apply?', a: P('The school reviews the information and determines whether an appropriate placement is available. Families receiving an offer of enrollment are guided through the enrollment paperwork and deposit process.') },
        { q: 'Who can I ask for help?', a: P('Our admissions teams are happy to help at either campus. Contact details are just below.') },
      ],
      { h2: 'Helpful Answers', tone: 'cream' }
    ),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('NEED HELP?')}<h2>Talk With Our Admissions Teams</h2></div><div class="pair">${contactCard(R, { withLogo: true })}${contactCard(O, { withLogo: true })}</div></div>`,
      { tone: 'ivory' }
    ),
    tourCta({
      h2: 'Start With a Tour',
      text: 'Every family’s path begins by seeing the school. We would love to welcome you.',
      primary: 'Start With a Tour',
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};

// ── /tuition/ ───────────────────────────────────────────────────────────────
// Tuition is never published on this site (client decision). Every route leads to the guide request form.
const guideBtn = (c) => `<a class="btn btn--primary" href="#request-guide" data-pick-campus="${c.key}">${TUITION_GUIDE.label}</a>`;

const tuitionFaq = faq(
  [
    { q: 'How do I get the tuition guide?', a: P(`Use the request form above and choose your campus. You can also call Rockridge at <a href="tel:${R.tel}">${R.phone}</a> or Oak Grove at <a href="tel:${O.tel}">${O.phone}</a>.`) },
    { q: 'What schedules does Oak Grove offer?', a: P(`Oak Grove offers extended-day (${OG.schedules[0].hours}) and full-day (${OG.schedules[1].hours}) schedules, four or five days per week, for children approximately 18 months through kindergarten.`) },
    { q: 'Is financial assistance available?', a: P(`${OG.financialAssistance} For Rockridge, please ask our admissions team about current options.`) },
  ],
  { h2: 'Tuition Questions', tone: 'cream' }
);

export const tuition = {
  path: '/tuition/',
  crumb: 'Tuition',
  title: 'Tuition | Rockridge Montessori School',
  description: 'Request the tuition guide for Rockridge or Oak Grove, see Oak Grove’s schedule options, and learn about financial assistance.',
  main: [
    heroCentered({
      eyebrow: 'TUITION',
      h1: 'Investing in a Beautiful Beginning',
      lede: '<p>A Montessori education provides children with opportunities to develop independence, confidence, academic understanding, and a lifelong love of learning.</p>',
      ctas: [{ href: '#request-guide', label: TUITION_GUIDE.label, variant: 'primary' }],
    }),
    textBlock({
      eyebrow: 'UNDERSTANDING TUITION',
      h2: 'Supported by Tuition',
      body: P(
        'Rockridge Montessori is an independent educational institution supported by tuition.',
        'Tuition helps provide thoughtfully prepared learning environments, educational materials, and dedicated teachers who guide children’s development.'
      ),
      tone: 'ivory',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('BY CAMPUS')}<h2>Tuition Guides for Each Campus</h2><p class="lede">Each campus shares its own current tuition guide with families. Choose your campus below or use the request form.</p></div><div class="pair">
<article class="callout tour-panel" id="rockridge-tuition">${eyebrow('ROCKRIDGE CAMPUS')}<h3>Rockridge Campus</h3><div class="prose">${P('Please contact the Rockridge admissions team for the current tuition schedule and program options.')}</div><p style="margin-top:1rem"><a href="tel:${R.tel}">${R.phone}</a><br><a href="mailto:${R.email}">${R.email}</a></p><div class="actions">${guideBtn(R)}</div></article>
<article class="callout tour-panel" id="oak-grove-tuition">${eyebrow('OAK GROVE CAMPUS')}<h3>Oak Grove Campus</h3><div class="prose">${P('Oak Grove is a year-round program for children approximately 18 months through kindergarten, with two schedule options.')}</div>${scheduleCards(OG.schedules)}<p style="margin-top:1rem"><a href="tel:${O.tel}">${O.phone}</a><br><a href="mailto:${O.email}">${O.email}</a></p><div class="actions">${guideBtn(O)}</div></article>
</div></div>`,
      { tone: 'cream' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('REQUEST THE TUITION GUIDE')}<h2>Request the Tuition Guide</h2><div class="prose" style="margin-top:1rem">${P('Tell us a little about your family and choose your campus. Our admissions team will share the tuition guide for that campus.')}</div></div><div class="textblock__body">${contactForm({ purpose: 'tuition', idp: 'tg', submit: TUITION_GUIDE.label, messageLabel: 'Anything we should know? (optional)' })}</div></div>`,
      { tone: 'ivory', id: 'request-guide' }
    ),
    textBlock({
      eyebrow: 'FINANCIAL ASSISTANCE',
      h2: 'Financial Assistance',
      body: P(`${OG.financialAssistance}`, 'Contact the school to discuss current eligibility and availability.'),
      ctas: [{ href: `tel:${O.tel}`, label: `Call Oak Grove: ${O.phone}`, variant: 'ghost' }],
      tone: 'white',
    }),
    textBlock({
      eyebrow: 'FINDING THE FIT',
      h2: 'Choosing the Right Schedule',
      body: P('Our team can help families understand available schedules, tuition arrangements, and enrollment opportunities.'),
      ctas: [{ href: '/contact/', label: 'Speak With Admissions', variant: 'primary' }],
      tone: 'ivory',
    }),
    tuitionFaq,
    tourCta({
      h2: 'See the School Before You Decide',
      text: 'A visit is the best way to understand the value of a Montessori education for your child.',
      photo: 'craft-table',
      pos: '50% 45%',
      secondary: { href: '/contact/', label: 'Speak With Admissions' },
    }),
  ].join('\n'),
};

// ── /schedule-a-tour/ ───────────────────────────────────────────────────────
const bookingBlock = (c) => {
  const t = c.tour;
  const primary =
    t.mode === 'link'
      ? `${btn(t.url, t.label, 'primary')}`
      : `<a class="btn btn--primary" href="#request" data-pick-campus="${c.key}">${t.label}</a>`;
  const note =
    t.mode === 'link'
      ? `<p class="fine">Prefer to talk first? Call <a href="tel:${c.tel}">${c.phone}</a> or use the request form below.</p>`
      : `<p class="fine">Use the request form below, or call <a href="tel:${c.tel}">${c.phone}</a>.</p>`;
  return `<article class="callout tour-panel" id="book-${c.key}">
${logo(c.logo, { height: 80, cls: 'tour-panel__logo' })}${eyebrow(c.area + (c.key === 'rockridge' ? '' : ' neighborhood'))}
<h3>${c.name}</h3>
<ul class="addr-list">${c.addresses.map((a) => `<li><span>${a}<br>${c.cityLine}</span></li>`).join('')}</ul>
${c.hours ? `<p>${c.hours}</p>` : ''}
<p><a href="tel:${c.tel}">${c.phone}</a><br><a href="mailto:${c.email}">${c.email}</a></p>
<div class="actions">${primary}</div>
${note}
</article>`;
};

export const tour = {
  path: '/schedule-a-tour/',
  crumb: 'Schedule a Tour',
  title: 'Schedule a Tour | Rockridge Montessori School',
  description: 'Visit our Montessori classrooms, meet our team, and see how children learn. Choose Rockridge or Oak Grove and schedule your tour.',
  main: [
    heroSplit({
      eyebrow: 'SCHEDULE A TOUR',
      h1: 'Come Experience Rockridge Montessori',
      lede: '<p>There is no better way to understand our school than to experience it firsthand.</p><p>Visit our learning environments, meet our team, and discover how Montessori education supports children’s independence, curiosity, and confidence.</p>',
      ctas: [{ href: '#book-rockridge', label: 'Rockridge Campus', variant: 'primary' }, { href: '#book-oak-grove', label: 'Oak Grove Campus', variant: 'ghost' }],
      photo: 'guidance',
      ratio: '45',
      pos: '50% 60%',
    }),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('WHAT TO EXPECT')}<h2>What to Expect</h2></div><div class="textblock__body"><p class="prose" style="margin-bottom:1.4rem">During your visit, you can:</p><ul class="checks"><li>Explore our Montessori classrooms</li><li>Learn about our programs</li><li>Discover how children engage with Montessori materials</li><li>Ask questions about schedules and enrollment</li><li>Discuss your child’s individual needs</li></ul></div></div>`,
      { tone: 'ivory' }
    ),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('BOOK YOUR VISIT')}<h2>Choose Your Campus</h2><p class="lede">Each campus schedules its own tours. Choose the campus you would like to visit.</p></div><div class="pair">${bookingBlock(R)}${bookingBlock(O)}</div></div>`,
      { tone: 'cream' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('QUESTIONS BEFORE YOUR VISIT?')}<h2>Prefer to Request a Tour?</h2><div class="prose" style="margin-top:1rem">${P('Send us a few details and choose your campus. We will be happy to help.')}</div></div><div class="textblock__body" id="request">${contactForm({ purpose: 'tour', idp: 'tf', submit: 'Request a Tour by Email' })}</div></div>`,
      { tone: 'ivory', id: 'request-form' }
    ),
    faq(
      [
        { q: 'How long does a tour take?', a: P('Tour length can vary by campus and by how many questions you have. Our admissions team will let you know what to expect when you schedule.') },
        { q: 'Should I bring my child?', a: P('Please ask the admissions team when you schedule. Depending on the program and campus, children may be invited for a classroom visit later in the admissions process.') },
        { q: 'What if I am not sure which campus to visit?', a: P('Contact admissions and we will help you find the right fit based on your child’s age and your family’s needs.') },
      ],
      { h2: 'Before You Visit', tone: 'cream' }
    ),
  ].join('\n'),
};
