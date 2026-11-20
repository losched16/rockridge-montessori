import { heroCentered, heroFull, imageText, textBlock, section, gallery, tiles, compareTable, contactCard, map, directionsLink, tourCta, eyebrow, btn, link, P } from '../components.mjs';
import { CAMPUSES, CAMPUS_LIST, OAK_GROVE_FACTS as OG, TUITION_GUIDE, tourHref, mapsLink } from '../content/site.mjs';

const R = CAMPUSES.rockridge;
const O = CAMPUSES['oak-grove'];
const addrList = (c) => `<ul class="addr-list">${c.addresses.map((a) => `<li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 18s5.5-5 5.5-9.2A5.5 5.5 0 0 0 4.5 8.8C4.5 13 10 18 10 18Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="10" cy="8.7" r="2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>${a}, ${c.cityLine}<br>${directionsLink(`${a}, ${c.cityLine}`)}</span></li>`).join('')}</ul>`;

// ── /campuses/ ──────────────────────────────────────────────────────────────
export const campuses = {
  path: '/campuses/',
  crumb: 'Campuses',
  title: 'Our Oakland Campuses | Rockridge Montessori School',
  description: 'Rockridge Montessori is one school family with two Oakland campus communities: our original Rockridge locations and the Oak Grove campus.',
  main: [
    heroCentered({
      eyebrow: 'OUR CAMPUSES',
      h1: 'Welcoming Montessori Communities Across Oakland',
      lede: '<p>Discover the learning environments that make up the Rockridge Montessori family. Each campus shares our commitment to nurturing independence, curiosity, confidence, and joyful learning.</p>',
    }),
    imageText({
      eyebrow: 'NORTH OAKLAND',
      h2: 'Rockridge Campus',
      body:
        P('Our original Rockridge locations have been part of the Oakland community since 1986.', 'Located in North Oakland, these thoughtfully prepared environments provide children with opportunities for exploration, meaningful work, and social connection.') +
        `<h3>Locations</h3><p>5610 Broadway<br>5616 Broadway<br>5633 Manila Avenue<br>Oakland, CA 94618</p>`,
      photo: 'room-shelves',
      ratio: '54',
      tone: 'ivory',
      ctas: [
        { href: R.path, label: 'Explore Rockridge Campus', variant: 'primary' },
        { href: tourHref('rockridge'), label: 'Tour Rockridge', variant: 'ghost' },
      ],
    }),
    imageText({
      eyebrow: 'OAK KNOLL NEIGHBORHOOD',
      h2: 'Oak Grove Campus',
      body:
        P('Opened in 2020, Oak Grove offers a warm, year-round Montessori preschool experience in Oakland’s Oak Knoll neighborhood.', 'The campus provides toddler (approximately 18–36 months), preschool, and transitional kindergarten/kindergarten learning opportunities. Oak Grove does not offer an infant program; that is at Rockridge.') +
        `<h3>Address</h3><p>8115 Fontaine Avenue<br>Oakland, CA 94605</p>`,
      photo: 'room',
      ratio: '54',
      reverse: true,
      tone: 'cream',
      ctas: [
        { href: O.path, label: 'Explore Oak Grove Campus', variant: 'primary' },
        { href: tourHref('oak-grove'), label: 'Tour Oak Grove', variant: 'ghost' },
      ],
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('FIND US')}<h2>Two Neighborhoods, One Shared Philosophy</h2></div>
<div class="pair"><div>${map(R)}<p style="margin-top:14px">${directionsLink(R.mapQuery, 'Directions to Rockridge')}</p></div><div>${map(O)}<p style="margin-top:14px">${directionsLink(O.mapQuery, 'Directions to Oak Grove')}</p></div></div></div>`,
      { tone: 'white' }
    ),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('AT A GLANCE')}<h2>Each Campus at a Glance</h2><p class="lede">Both campuses share the Montessori approach. Program availability and age placement vary, so please confirm with admissions.</p></div>${compareTable([
        ['Neighborhood', 'North Oakland', 'Oak Knoll'],
        ['Serving families since', '1986', '2020'],
        ['Infant (approx. 12–24 months)', 'Offered', 'Not offered'],
        ['Toddler (approx. 18–36 months)', 'Not offered', 'Offered'],
        ['Preschool & kindergarten', 'Offered. Confirm placement with admissions.', 'Offered'],
        ['Hours', 'Please contact admissions', O.hours],
        ['Admissions', `<a href="tel:${R.tel}">${R.phone}</a>`, `<a href="tel:${O.tel}">${O.phone}</a>`],
      ])}</div>`,
      { tone: 'ivory' }
    ),
    textBlock({
      eyebrow: 'FINDING THE RIGHT FIT',
      h2: 'Finding the Right Campus',
      body: P('Our admissions team can help you understand program availability, age requirements, scheduling options, and the learning environment that may best suit your family.'),
      ctas: [{ href: '/contact/', label: 'Contact Admissions', variant: 'primary' }],
      tone: 'cream',
    }),
    tourCta({
      h2: 'Visit the Campus That Feels Right',
      text: 'Choose your campus and come see the classrooms, meet the team, and ask your questions.',
      photo: 'craft-table',
      pos: '50% 45%',
    }),
  ].join('\n'),
};

// ── /campuses/rockridge/ ────────────────────────────────────────────────────
export const rockridge = {
  path: '/campuses/rockridge/',
  crumb: 'Rockridge',
  campus: 'rockridge',
  title: 'Rockridge Campus, North Oakland | Rockridge Montessori',
  description: 'Our original Rockridge campus has been part of North Oakland since 1986, with nurturing Montessori environments for young children in three nearby locations.',
  main: [
    heroFull({
      eyebrow: 'ROCKRIDGE CAMPUS',
      h1: 'Welcome to Our Original Rockridge Campus',
      lede: '<p>A cherished part of the North Oakland community since 1986, Rockridge Montessori provides nurturing learning environments where young children discover independence, confidence, and the joy of learning.</p>',
      ctas: [{ href: tourHref('rockridge'), label: 'Schedule a Rockridge Tour', variant: 'light' }, { href: `tel:${R.tel}`, label: `Call ${R.phone}`, variant: 'outline-light' }],
      photo: 'room-shelves',
      pos: '50% 50%',
      badge: { name: 'rockridge-logo', alt: 'Rockridge Montessori School, Oakland, California' },
    }),
    imageText({
      eyebrow: 'OUR STORY',
      h2: 'A Community Rooted in Montessori',
      body: P(
        'Our original Rockridge locations reflect decades of dedication to early childhood education and the Montessori philosophy.',
        'Children are welcomed into carefully prepared environments where curiosity, concentration, creativity, and social connection are part of everyday learning.'
      ),
      photo: 'shelf',
      ratio: '54',
      tone: 'ivory',
    }),
    textBlock({
      eyebrow: 'OUR PROGRAMS',
      h2: 'Programs at Rockridge',
      body:
        P('Rockridge serves children from approximately 12 months through age six, beginning with our Infant program (approximately 12–24 months).', 'The Toddler program is offered at Oak Grove only. Program availability and age placement are confirmed with our admissions team.') +
        `<ul><li><a href="/programs/infant/">Infant Program</a> (approximately 12–24 months)</li><li><a href="/programs/preschool/">Preschool &amp; Primary</a></li><li><a href="/programs/kindergarten/">Transitional Kindergarten &amp; Kindergarten</a></li></ul>`,
      ctas: [{ href: '/contact/', label: 'Ask Admissions About Availability', variant: 'ghost' }],
      tone: 'cream',
    }),
    gallery(
      [
        { photo: 'toddler-letters', span: 'a', ratio: '43' },
        { photo: 'craft-table', span: 'b', ratio: '32' },
        { photo: 'shelf', span: 'c', ratio: '43' },
        { photo: 'writing-class', span: 'd', ratio: '169' },
      ],
      { eyebrow: 'LIFE AT ROCKRIDGE', h2: 'Learning, Day by Day', tone: 'white' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('OUR LOCATIONS')}<h2>Three Locations, One Rockridge Community</h2></div><div class="textblock__body">${addrList(R)}${map(R)}</div></div>`,
      { tone: 'ivory', id: 'locations' }
    ),
    textBlock({
      eyebrow: 'A PARTNERSHIP WITH FAMILIES',
      h2: 'Families Are Our Partners',
      body: P('We value open communication and meaningful relationships with parents as we support each child’s growth.'),
      tone: 'cream',
    }),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('VISIT ROCKRIDGE')}<h2>Come See Rockridge for Yourself</h2></div><div class="textblock__body"><div class="prose">${P('Contact our admissions team to learn about available programs, the enrollment process, and upcoming opportunities to visit.')}</div><div style="margin-top:1.6rem">${contactCard(R)}</div><div class="actions">${btn(tourHref('rockridge'), 'Schedule a Rockridge Tour', 'primary')}${btn(TUITION_GUIDE.href('rockridge'), TUITION_GUIDE.label, 'ghost')}</div></div></div>`,
      { tone: 'white' }
    ),
    tourCta({
      h2: 'Your Rockridge Visit Starts Here',
      text: 'Tour our classrooms, meet our team, and see Montessori learning in action.',
      campus: 'rockridge',
      primary: 'Schedule a Rockridge Tour',
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};

// ── /campuses/oak-grove/ ────────────────────────────────────────────────────
const ogPrograms = tiles(
  [
    { photo: 'toddler-stack', title: 'Toddler', text: 'Ages 18–36 months. Offered at Oak Grove only.', href: '/programs/toddler/', cta: 'Explore Toddler', pos: '50% 30%' },
    { photo: 'craft-table', title: 'Preschool', text: 'Ages 2–5 years.', href: '/programs/preschool/', cta: 'Explore Preschool' },
    { photo: 'writing-class', title: 'Transitional Kindergarten & Kindergarten', text: 'An enriching continuation of the Montessori experience.', href: '/programs/kindergarten/', cta: 'Explore Kindergarten' },
  ],
  { cols: 3 }
);

export const oakGrove = {
  path: '/campuses/oak-grove/',
  crumb: 'Oak Grove',
  campus: 'oak-grove',
  title: 'Oak Grove Campus, Oak Knoll | Rockridge Montessori School',
  description: 'Oak Grove is our year-round Montessori campus in Oakland’s Oak Knoll neighborhood, with toddler (18–36 months), preschool, and kindergarten programs.',
  main: [
    heroFull({
      eyebrow: 'OAK GROVE CAMPUS',
      h1: 'A Warm Welcome to Oak Grove Montessori',
      lede: '<p>Located in Oakland’s Oak Knoll neighborhood, Oak Grove offers a nurturing, year-round Montessori learning environment where children are encouraged to explore, grow, and discover their potential.</p>',
      ctas: [{ href: tourHref('oak-grove'), label: 'Schedule an Oak Grove Tour', variant: 'light' }, { href: `tel:${O.tel}`, label: `Call ${O.phone}`, variant: 'outline-light' }],
      photo: 'room',
      pos: '50% 50%',
      badge: { name: 'oak-grove-logo', alt: 'Rockridge Montessori School, Oak Grove Campus' },
    }),
    imageText({
      eyebrow: 'OUR OAK GROVE STORY',
      h2: 'Part of the Rockridge Montessori Family',
      body: P(
        'Opened in 2020 as part of the Rockridge Montessori family, Oak Grove continues our commitment to high-quality, child-centered early childhood education.',
        'Our classrooms combine Montessori materials, individualized guidance, and meaningful opportunities for children to develop independence, confidence, creativity, and respect for others.'
      ),
      photo: 'coloring',
      ratio: '54',
      tone: 'ivory',
    }),
    section(`<div class="wrap"><div class="section__head">${eyebrow('OUR PROGRAMS')}<h2>Programs at Oak Grove</h2></div>${ogPrograms}</div>`, { tone: 'cream' }),
    imageText({
      eyebrow: 'LEARNING AT OAK GROVE',
      h2: 'A Nurturing Learning Environment',
      body: P('Children participate in hands-on learning, practical life activities, sensorial exploration, language development, mathematics, cultural studies, and creative experiences.'),
      photo: 'pouring',
      ratio: '54',
      reverse: true,
      tone: 'ivory',
    }),
    gallery(
      [
        { photo: 'rings', span: 'a', ratio: '45' },
        { photo: 'threading', span: 'b', ratio: '32' },
        { photo: 'toddler-markers', span: 'c', ratio: '43' },
        { photo: 'art-table', span: 'd', ratio: '169' },
      ],
      { eyebrow: 'THE LEARNING ENVIRONMENT', h2: 'Prepared for Curious Minds', tone: 'white' }
    ),
    section(
      `<div class="wrap pair"><div>${eyebrow('FLEXIBLE SCHEDULING')}<h2 style="margin-bottom:1.2rem">Schedules That Fit Your Family</h2><div class="prose">${P(
        `Oak Grove offers extended-day (${OG.schedules[0].hours}) and full-day (${OG.schedules[1].hours}) schedules, four or five days a week.`,
        'Families should contact the school to confirm current availability and program-specific scheduling.'
      )}</div></div><div>${eyebrow('ENRICHMENT')}<h2 style="margin-bottom:1.2rem">Beyond the Classroom Walls</h2><div class="prose">${P(
        'Oak Grove includes weekly Spanish classes for enrolled children, along with opportunities for physical, creative, and cultural exploration.'
      )}</div></div></div>`,
      { tone: 'ivory' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('VISIT OAK GROVE')}<h2>Come See Oak Grove for Yourself</h2></div><div class="textblock__body">${contactCard(O)}<p class="prose" style="margin-top:1rem">${O.directions}</p>${directionsLink(O.mapQuery, 'Get directions')}<div style="margin-top:1.6rem">${map(O)}</div><div class="actions">${btn(tourHref('oak-grove'), 'Schedule an Oak Grove Tour', 'primary')}${btn(TUITION_GUIDE.href('oak-grove'), TUITION_GUIDE.label, 'ghost')}</div></div></div>`,
      { tone: 'white' }
    ),
    tourCta({
      h2: 'Your Oak Grove Visit Starts Here',
      text: 'Tour our classrooms, meet our team, and see how children learn at Oak Grove.',
      campus: 'oak-grove',
      primary: 'Schedule an Oak Grove Tour',
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};
