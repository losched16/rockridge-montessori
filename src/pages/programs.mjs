import { heroSplit, heroFull, imageText, textBlock, statement, features, gallery, tiles, faq, callout, tourCta, section, eyebrow, link, P } from '../components.mjs';
import { tourHref, OAK_GROVE_FACTS as OG, CAMPUSES, SITE, SITE_KEY, ME, OTHER, bySite, siteUrlFor } from '../content/site.mjs';

const OG_SITE = SITE_KEY === 'oak-grove';
const otherSite = (p = '/', label) => `<a href="${siteUrlFor(OTHER.key, p)}" rel="noopener">${label ?? `${OTHER.short} campus website`}</a>`;
// Where the program this campus does NOT offer lives (the other campus's own site).
const infantElsewhere = siteUrlFor('rockridge', '/programs/infant/');
const toddlerElsewhere = siteUrlFor('oak-grove', '/programs/toddler/');

// ── /programs/ ──────────────────────────────────────────────────────────────
const programsFaq = faq(
  [
    { q: 'How do I know which program is right for my child?', a: P(`Program placement is based on age, developmental readiness, campus availability, and the needs of each child. Our ${ME.short} admissions team can walk you through the options.`) },
    {
      q: 'What ages do you serve?',
      a: OG_SITE
        ? P(`Our ${ME.short} campus serves children from approximately 18 months through kindergarten: Toddler ${OG.toddlerAges}, Preschool and Primary ages ${OG.preschoolAges}, and Transitional Kindergarten and Kindergarten.`)
        : P('Our Rockridge campus serves children from approximately 12 months through kindergarten: Infant (approximately 12–24 months), Preschool and Primary (approximately ages 2–5), and Kindergarten.'),
    },
    {
      q: OG_SITE ? 'Do you have an infant program?' : 'Do you have a toddler program?',
      a: OG_SITE
        ? P(`The Infant program (approximately 12–24 months) is offered at our Rockridge campus only. Visit the ${otherSite('/programs/infant/', 'Rockridge campus website')} to learn more.`)
        : P(`The Toddler program (approximately 18–36 months) is offered at our Oak Grove campus only. Visit the ${otherSite('/programs/toddler/', 'Oak Grove campus website')} to learn more.`),
    },
    { q: 'Can we visit before deciding?', a: P(`Yes. Visiting is the best way to see how children learn in our classrooms. <a href="${tourHref()}">Schedule a tour</a> of the ${ME.short} campus.`) },
  ],
  { h2: 'Questions About Our Programs' }
);

export const programsOverview = {
  path: '/programs/',
  crumb: 'Programs',
  title: bySite({ rockridge: 'Infant to Kindergarten Programs | Rockridge Montessori', 'oak-grove': 'Toddler to Kindergarten Programs | Rockridge Montessori at Oak Grove' }),
  description: bySite({ rockridge: 'Explore Montessori infant, preschool, and kindergarten programs at our Rockridge campus in Oakland, for children from about 12 months through kindergarten.', 'oak-grove': 'Explore Montessori toddler, preschool, and kindergarten programs at our Oak Grove campus in Oakland, for children from about 18 months through kindergarten.' }),
  main: [
    heroSplit({
      eyebrow: 'OUR PROGRAMS',
      h1: 'Meaningful Learning for Every Stage of Early Childhood',
      lede: `<p>From the earliest discoveries of ${OG_SITE ? 'toddlerhood' : 'infancy'} to the growing independence of kindergarten, our Montessori programs provide developmentally appropriate experiences in warm, engaging classrooms.</p>`,
      ctas: [
        { href: tourHref(), label: 'Schedule a Tour', variant: 'primary' },
        { href: '/contact/', label: 'Talk With Admissions', variant: 'ghost' },
      ],
      photo: 'pegboard',
      ratio: '45',
      pos: '50% 55%',
      reverse: true,
    }),
    textBlock({
      eyebrow: 'OUR APPROACH',
      h2: 'Our Approach to Early Childhood',
      body: P(
        'Every stage of childhood brings new possibilities.',
        'Our programs are designed to support children as they develop language, movement, independence, social skills, academic understanding, and confidence.'
      ),
      tone: 'ivory',
    }),
    ...(OG_SITE ? [
    imageText({
      eyebrow: 'TODDLER PROGRAM',
      h2: 'Toddler Program',
      body: `<p class="meta-line">Approximately 18–36 months</p>` + P('Our youngest learners begin building independence through everyday experiences, sensory exploration, movement, and positive interactions with teachers and peers.'),
      photo: 'toddler-stack',
      ratio: '54',
      pos: '50% 35%',
      tone: 'cream',
      ctas: [{ href: '/programs/toddler/', label: 'Explore the Toddler Program', variant: 'ghost' }],
    })
    ] : [
    imageText({
      eyebrow: 'INFANT PROGRAM',
      h2: 'Infant Program',
      body: `<p class="meta-line">Approximately 12–24 months</p>` + P('A calm, loving first Montessori environment where our youngest children build trust, movement, language, and early independence.'),
      photo: 'toddler-sunlit',
      ratio: '54',
      pos: '50% 40%',
      tone: 'cream',
      ctas: [{ href: '/programs/infant/', label: 'Explore the Infant Program', variant: 'ghost' }],
    })
    ]),
    imageText({
      eyebrow: 'PRESCHOOL & PRIMARY',
      h2: 'Preschool & Primary',
      body: `<p class="meta-line">Approximately 2–5 years</p>` + P('Children explore a rich Montessori curriculum through hands-on materials, individual lessons, collaborative experiences, and purposeful work.'),
      photo: 'craft-table',
      ratio: '54',
      reverse: true,
      tone: 'ivory',
      ctas: [{ href: '/programs/preschool/', label: 'Explore Preschool & Primary', variant: 'ghost' }],
    }),
    imageText({
      eyebrow: 'TK & KINDERGARTEN',
      h2: 'Transitional Kindergarten & Kindergarten',
      body: P('Older children deepen their understanding of language and mathematics, strengthen leadership skills, and prepare for the transition to elementary education.'),
      photo: 'writing-class',
      ratio: '54',
      tone: 'cream',
      ctas: [{ href: '/programs/kindergarten/', label: 'Explore Kindergarten', variant: 'ghost' }],
    }),
    textBlock({
      eyebrow: 'FINDING THE FIT',
      h2: 'Choosing the Right Program',
      body:
        P('Program placement is based on age, developmental readiness, campus availability, and the needs of each child.', `Our ${ME.short} admissions team can help families understand the options available.`) +
        (OG_SITE
          ? `<ul><li><strong>Oak Grove</strong> offers a Toddler program (approximately 18–36 months), preschool, and transitional kindergarten and kindergarten.</li><li>Looking for an infant program (approximately 12–24 months)? That program is offered at our ${otherSite('/programs/infant/', 'Rockridge campus')}.</li></ul>`
          : `<ul><li><strong>Rockridge</strong> offers an Infant program (approximately 12–24 months), preschool and primary, and kindergarten.</li><li>Looking for a toddler program (approximately 18–36 months)? That program is offered at our ${otherSite('/programs/toddler/', 'Oak Grove campus')}.</li></ul>`),
      ctas: [{ href: '/contact/', label: 'Talk With Admissions', variant: 'primary' }],
      tone: 'ivory',
    }),
    programsFaq,
    tourCta({
      h2: 'Find the Right Fit by Visiting',
      text: 'See our classrooms in person, meet our teachers, and ask any question about which program suits your child.',
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};

// ── /programs/toddler/ ──────────────────────────────────────────────────────
export const toddler = {
  path: '/programs/toddler/',
  crumb: 'Toddler',
  title: 'Montessori Toddler Program in Oakland | Rockridge Montessori',
  description: 'Our Oak Grove campus toddler program (approx. 18–36 months): a warm Montessori environment for independence, language, coordination, and confidence.',
  main: [
    heroSplit({
      eyebrow: 'TODDLER PROGRAM',
      h1: 'Little Hands. Big Discoveries.',
      lede: '<p>Our Montessori Toddler Program provides a warm, thoughtfully prepared environment where young children build independence, language, coordination, and confidence through meaningful everyday experiences.</p>',
      ctas: [{ href: tourHref(), label: 'Schedule a Toddler Program Tour', variant: 'primary' }],
      trust: 'Approximately 18&ndash;36 months &nbsp;|&nbsp; Oak Grove campus only',
      photo: 'toddler-sunlit',
      ratio: '45',
      pos: '50% 38%',
    }),
    imageText({
      eyebrow: 'A NURTURING FIRST STEP',
      h2: 'Toddlerhood Is a Remarkable Time of Growth',
      body: P(
        'Children are discovering how to move through their environment, communicate their needs, interact with others, and accomplish tasks independently.',
        'Our teachers create a calm, welcoming environment that encourages exploration while providing the consistency and guidance young children need.'
      ),
      photo: 'toddler-letters',
      ratio: '54',
      pos: '50% 55%',
      tone: 'ivory',
    }),
    textBlock({
      eyebrow: 'EVERYDAY EXPERIENCES',
      h2: 'Learning Through Everyday Experiences',
      body: P(
        'Toddler activities introduce children to practical skills through developmentally appropriate materials and experiences.',
        'Children practice carrying objects, using their hands with increasing control, making choices, caring for their environment, and completing simple activities.',
        'These experiences support concentration, coordination, independence, and self-confidence.'
      ),
      tone: 'cream',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('DAILY LEARNING HIGHLIGHTS')}<h2>What Growing Looks Like</h2></div>${features(
        [
          { title: 'Language & Communication', text: 'Through conversation, songs, stories, naming activities, and purposeful interactions, children develop language and begin expressing their thoughts, feelings, and needs.' },
          { title: 'Movement & Coordination', text: 'Carefully chosen activities encourage children to refine balance, hand-eye coordination, fine motor control, and purposeful movement.' },
          { title: 'Social & Emotional Development', text: 'Toddlers begin learning to recognize emotions, interact positively with peers, respect shared spaces, and develop trust in their classroom community.' },
          { title: 'Independence at Their Own Pace', text: 'Children are encouraged to try new tasks, practice familiar activities, and experience the satisfaction of accomplishing something themselves. Our teachers provide patient guidance while respecting each child’s readiness.' },
        ],
        { cols: 2 }
      )}</div>`,
      { tone: 'ivory' }
    ),
    gallery(
      [
        { photo: 'sorter', span: 'a', ratio: '43' },
        { photo: 'toddler-markers', span: 'b', ratio: '32' },
        { photo: 'rings', span: 'c', ratio: '34' },
        { photo: 'toddler-stack', span: 'd', ratio: '169', pos: '50% 30%' },
      ],
      { eyebrow: 'MATERIALS UP CLOSE', h2: 'Made for Small Hands', tone: 'white' }
    ),
    callout({
      eyebrow: 'OAK GROVE CAMPUS',
      h2: 'Oak Grove Toddler Program Details',
      body: P(`At Oak Grove, our toddler program serves children ${OG.toddlerAges}, with a maximum classroom size of ${OG.toddlerMaxClass} children and a teacher-to-child ratio of ${OG.toddlerRatio}.`, `Looking for a program for a child approximately 12–24 months? Our Infant program is offered at the Rockridge campus: <a href="${infantElsewhere}" rel="noopener">visit the Rockridge campus website</a>.`),
      ctas: [{ href: CAMPUSES['oak-grove'].path, label: 'Visit the Oak Grove Page', variant: 'ghost' }],
      tone: 'ivory',
    }),
    tourCta({
      h2: 'A Wonderful Beginning Awaits',
      text: 'We would love to show you how our toddler environments nurture confidence, curiosity, and independence.',
      primary: 'Schedule a Toddler Program Tour',
      photo: 'toddler-letters',
      pos: '50% 55%',
    }),
  ].join('\n'),
};

// ── /programs/infant/ ───────────────────────────────────────────────────────
export const infant = {
  path: '/programs/infant/',
  crumb: 'Infant',
  title: 'Montessori Infant Program in Oakland | Rockridge Montessori',
  description: 'Our Rockridge campus infant program (approx. 12–24 months): a calm, loving Montessori environment for trust, movement, language, and early independence.',
  main: [
    heroSplit({
      eyebrow: 'INFANT PROGRAM',
      h1: 'A Gentle, Loving Beginning',
      lede: '<p>Our Montessori Infant Program offers a calm, nurturing first school experience where our youngest children feel safe, move freely, and begin to discover the world around them.</p>',
      ctas: [{ href: tourHref('rockridge'), label: 'Schedule a Rockridge Tour', variant: 'primary' }],
      trust: 'Approximately 12&ndash;24 months &nbsp;|&nbsp; Rockridge campus only',
      photo: 'toddler-sunlit',
      ratio: '45',
      pos: '50% 38%',
    }),
    callout({
      eyebrow: 'ROCKRIDGE CAMPUS',
      h2: 'Where and When the Infant Program Is Offered',
      body: P(
        'The Infant program is offered at our <strong>Rockridge campus</strong> for children approximately <strong>12 to 24 months</strong>.',
        `Our Oak Grove campus, which has its own website, offers a <a href="${toddlerElsewhere}" rel="noopener">Toddler program</a> for children approximately 18 to 36 months.`
      ),
      ctas: [{ href: CAMPUSES.rockridge.path, label: 'Visit the Rockridge Page', variant: 'ghost' }],
      tone: 'white',
    }),
    imageText({
      eyebrow: 'A SECURE FIRST STEP',
      h2: 'A Place to Feel Safe and Free to Explore',
      body: P(
        'The first years of life are a time of remarkable growth. Children are learning to crawl, stand, and walk, to understand the language around them, and to say their first words.',
        'Our teachers build warm, trusting relationships with each child and prepare a peaceful space where little ones can move, reach, and discover at their own pace.'
      ),
      photo: 'toddler-letters',
      ratio: '54',
      pos: '50% 55%',
      tone: 'ivory',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('DAILY LEARNING HIGHLIGHTS')}<h2>What Growing Looks Like</h2></div>${features(
        [
          { title: 'Trust & Connection', text: 'Consistent, caring relationships help children feel secure as they separate from home and settle into the classroom community.' },
          { title: 'Movement & Coordination', text: 'Open, safe spaces and child-sized materials invite reaching, grasping, pulling up, and walking as children gain strength and balance.' },
          { title: 'Language & Communication', text: 'Songs, stories, conversation, and naming real objects help children understand language and begin to express what they need and feel.' },
          { title: 'Early Independence', text: 'Simple, purposeful activities let children try things themselves, supported by patient teachers who respect each child’s readiness.' },
        ],
        { cols: 2 }
      )}</div>`,
      { tone: 'cream' }
    ),
    gallery(
      [
        { photo: 'sorter', span: 'a', ratio: '43' },
        { photo: 'toddler-stack', span: 'b', ratio: '32', pos: '50% 30%' },
        { photo: 'rings', span: 'c', ratio: '34' },
        { photo: 'toddler-sunlit', span: 'd', ratio: '169', pos: '50% 40%' },
      ],
      { eyebrow: 'MATERIALS UP CLOSE', h2: 'Made for Small Hands', tone: 'white' }
    ),
    textBlock({
      eyebrow: 'WHAT COMES NEXT',
      h2: 'A Foundation for the Years Ahead',
      body: P(
        'Children who begin in our Infant program build the confidence and independence that carry them into preschool and Primary learning (approximately ages 2–5).',
        'To talk about timing, placement, and availability for your child, please contact our admissions team.'
      ),
      ctas: [{ href: '/contact/', label: 'Talk With Admissions', variant: 'primary' }],
      tone: 'ivory',
    }),
    tourCta({
      h2: 'Meet Our Youngest Learners’ Classroom',
      text: 'Visit the Rockridge campus to see the infant environment, meet our teachers, and ask any question about this first step.',
      campus: 'rockridge',
      primary: 'Schedule a Rockridge Tour',
      photo: 'toddler-letters',
      pos: '50% 55%',
    }),
  ].join('\n'),
};

// ── /programs/preschool/ ────────────────────────────────────────────────────
export const preschool = {
  path: '/programs/preschool/',
  crumb: 'Preschool',
  title: 'Montessori Preschool in Oakland, CA | Rockridge Montessori',
  description: 'A rich, hands-on Montessori preschool and primary experience where children explore their interests, build skills, and grow in confidence.',
  main: [
    heroSplit({
      eyebrow: 'PRESCHOOL & PRIMARY',
      h1: 'Where Independence, Imagination, and Discovery Come Together',
      lede: '<p>Our Montessori Preschool and Primary programs provide a rich, hands-on learning experience that encourages children to explore their interests, develop new skills, and grow with confidence.</p>',
      ctas: [{ href: tourHref(), label: 'Schedule a Preschool Tour', variant: 'primary' }],
      trust: 'Approximately 2&ndash;5 years',
      photo: 'calm-table',
      ratio: '45',
      pos: '66% 45%',
      reverse: true,
    }),
    imageText({
      eyebrow: 'THE PRIMARY EXPERIENCE',
      h2: 'The Montessori Primary Experience',
      body: P(
        'The preschool years are filled with opportunities for intellectual, emotional, and social growth.',
        'In our carefully prepared classrooms, children engage with materials that encourage concentration, independence, problem-solving, and creativity.',
        'Teachers provide individualized and small-group lessons while supporting children as they make discoveries at their own pace.'
      ),
      photo: 'shelf',
      ratio: '54',
      tone: 'ivory',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('THE CURRICULUM')}<h2>A Rich, Hands-On Curriculum</h2></div>${tiles(
        [
          { photo: 'pouring', title: 'Practical Life', text: 'Children develop independence through meaningful activities such as pouring, sorting, dressing, food preparation, and caring for classroom materials. These experiences strengthen coordination, concentration, and responsibility.', href: '/curriculum/practical-life/', cta: 'About Practical Life' },
          { photo: 'rings', title: 'Sensorial Learning', text: 'Montessori sensorial materials help children explore size, shape, color, texture, weight, and sound. Through hands-on comparison and classification, children develop observation skills and foundations for mathematical thinking.' },
          { photo: 'alphabet-puzzle', title: 'Language & Literacy', text: 'Children develop phonetic awareness through tactile and auditory activities, then gradually progress toward word building, early reading, writing, vocabulary development, and comprehension.', href: '/curriculum/language-arts/', cta: 'About Language & Reading' },
          { photo: 'number-puzzle', title: 'Mathematics', text: 'Montessori mathematics begins with concrete materials that help children understand quantity, numerals, counting, and number relationships, then progresses toward addition, subtraction, and more advanced concepts.' },
          { photo: 'art-table', title: 'Culture, Science & Creativity', text: 'Children explore geography, nature, art, music, history, and the wider world through engaging classroom experiences.' },
        ],
        { cols: 5 }
      )}</div>`,
      { tone: 'cream' }
    ),
    imageText({
      eyebrow: 'LEARNING TOGETHER',
      h2: 'The Benefits of Mixed-Age Learning',
      body: P(
        'Mixed-age classrooms encourage mentoring, collaboration, responsibility, and leadership.',
        'Children learn from one another while developing friendships and a strong sense of community.'
      ),
      photo: 'craft-table',
      ratio: '54',
      reverse: true,
      tone: 'ivory',
    }),
    callout({
      eyebrow: `AT ${ME.short.toUpperCase()}`,
      h2: `${ME.short} Preschool`,
      body: OG_SITE
        ? P(`At Oak Grove, our preschool program serves ages ${OG.preschoolAges} in ${OG.preschoolClassrooms} mixed-age classrooms with Montessori-trained lead teachers.`)
        : P('At Rockridge, our preschool and primary program serves children approximately ages 2–5.', 'For details about classrooms and placement, please contact our admissions team.'),
      ctas: [{ href: ME.path, label: `Visit the ${ME.short} Campus Page`, variant: 'ghost' }],
      tone: 'white',
    }),
    tourCta({
      h2: 'Discover a Preschool Experience Built Around Your Child',
      text: 'Visit a classroom, watch children at work, and ask your questions in person.',
      primary: 'Schedule a Preschool Tour',
      photo: 'writing-girl',
      pos: '35% 50%',
    }),
  ].join('\n'),
};

// ── /programs/kindergarten/ ─────────────────────────────────────────────────
export const kindergarten = {
  path: '/programs/kindergarten/',
  crumb: 'Kindergarten',
  title: 'Montessori Transitional Kindergarten & Kindergarten | Rockridge',
  description: 'A Montessori transitional kindergarten and kindergarten experience that deepens academics, builds leadership, and prepares children for what comes next.',
  main: [
    heroFull({
      eyebrow: 'TRANSITIONAL KINDERGARTEN & KINDERGARTEN',
      h1: 'Growing Confidence. Building Strong Foundations.',
      lede: '<p>Our Montessori Transitional Kindergarten and Kindergarten experience helps children deepen academic understanding, develop leadership skills, and approach their next educational chapter with confidence.</p>',
      ctas: [{ href: tourHref(), label: 'Schedule a Tour', variant: 'light' }],
      photo: 'writing-class',
      pos: '55% 50%',
    }),
    imageText({
      eyebrow: 'THE NEXT STEP',
      h2: 'The Next Step in the Montessori Journey',
      body: P(
        'The kindergarten years provide an opportunity for children to build upon the independence, concentration, and curiosity developed during their earlier Montessori experiences.',
        'Teachers introduce increasingly challenging work while supporting each child’s individual progress.'
      ),
      photo: 'writing-girl',
      ratio: '54',
      pos: '35% 50%',
      tone: 'ivory',
    }),
    imageText({
      eyebrow: 'LANGUAGE, READING & WRITING',
      h2: 'Finding Their Voice on the Page',
      body: P(
        'Children strengthen phonics, word building, sight-word recognition, early reading, handwriting, and written expression.',
        'Journaling and creative writing activities encourage children to communicate their ideas with increasing confidence.'
      ),
      photo: 'reading',
      ratio: '54',
      reverse: true,
      tone: 'cream',
    }),
    imageText({
      eyebrow: 'MATHEMATICS',
      h2: 'From Concrete to Abstract',
      body: P(
        'Children continue progressing from concrete materials toward abstract understanding.',
        'Learning may include addition, subtraction, early multiplication concepts, time, money, and mathematical problem-solving.'
      ),
      photo: 'number-puzzle',
      ratio: '54',
      tone: 'ivory',
    }),
    statement({
      eyebrow: 'LEADERSHIP & RESPONSIBILITY',
      text: 'As older members of mixed-age classrooms, kindergarten children have opportunities to model positive behavior, assist younger peers, and contribute to their classroom community.',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('ENRICHING THE WHOLE CHILD')}<h2>Curious, Creative, and Kind</h2></div>${features(
        [
          { title: 'Cultural & Creative Exploration', text: 'Art, science, geography, history, cooking, and practical life experiences continue to enrich learning.' },
          { title: 'Social & Emotional Growth', text: 'Children develop communication skills, emotional awareness, conflict-resolution strategies, and greater responsibility for themselves and others.' },
        ],
        { cols: 2 }
      )}</div>`,
      { tone: 'ivory' }
    ),
    textBlock({
      eyebrow: 'LOOKING AHEAD',
      h2: 'Preparing for What Comes Next',
      body: P('Our goal is to help children leave their Montessori experience with strong academic foundations, a sense of independence, confidence in their abilities, and enthusiasm for learning.'),
      tone: 'cream',
    }),
    gallery(
      [
        { photo: 'drawing', span: 'a', ratio: '43' },
        { photo: 'art-table', span: 'b', ratio: '32' },
        { photo: 'story-circle', span: 'd', ratio: '169' },
        { photo: 'alphabet-blocks', span: 'c', ratio: '43' },
      ],
      { eyebrow: 'IN THE CLASSROOM', h2: 'A Look at Kindergarten Learning', tone: 'white' }
    ),
    tourCta({
      h2: 'Help Your Child Take the Next Step With Confidence',
      text: 'See how our kindergarten environment builds confident, capable learners.',
      photo: 'writing-class',
      pos: '55% 50%',
      secondary: { href: '/admissions/how-to-apply/', label: 'Explore Kindergarten Enrollment' },
    }),
  ].join('\n'),
};
