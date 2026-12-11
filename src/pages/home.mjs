import { heroSplit, imageText, section, features, programCards, quote, tourCta, media, link, eyebrow, eventsStrip, textBlock } from '../components.mjs';
import { tourHref, SITE, SITE_KEY, ME, OTHER, bySite, siteUrlFor } from '../content/site.mjs';

const hero = heroSplit({
  eyebrow: bySite({ rockridge: 'WELCOME TO ROCKRIDGE MONTESSORI', 'oak-grove': 'WELCOME TO ROCKRIDGE MONTESSORI AT OAK GROVE' }),
  h1: 'Where Curiosity Grows and a Love of Learning Begins',
  lede: bySite({
    rockridge: `<p>Every child has a natural desire to explore, discover, and understand the world around them. At Rockridge Montessori, we nurture that curiosity in thoughtfully prepared classrooms where children develop independence, confidence, creativity, and a lifelong love of learning.</p><p>Proudly serving Oakland families since 1986.</p>`,
    'oak-grove': `<p>Every child has a natural desire to explore, discover, and understand the world around them. At Rockridge Montessori at Oak Grove, we nurture that curiosity in thoughtfully prepared classrooms where children develop independence, confidence, creativity, and a lifelong love of learning.</p><p>A year-round Montessori school in Oakland’s Oak Knoll neighborhood.</p>`,
  }),
  ctas: [
    { href: tourHref(), label: 'Schedule a Tour', variant: 'primary' },
    { href: '/programs/', label: 'Explore Our Programs', variant: 'ghost' },
  ],
  trust: bySite({ rockridge: 'Family-Owned Since 1986 &nbsp;|&nbsp; Ages 12 Months&ndash;6 Years', 'oak-grove': 'Year-Round &nbsp;|&nbsp; Ages 18 Months&ndash;Kindergarten' }),
  photo: 'apron-girl',
  ratio: '45',
  arch: true,
  pos: '50% 30%',
});

const welcome = imageText({
  eyebrow: 'A PLACE TO BELONG',
  h2: 'A Beautiful Beginning to a Lifetime of Learning',
  body: `<p>The early years are filled with extraordinary moments of discovery. A first friendship. A new skill mastered independently. The quiet satisfaction of completing a challenging task.</p>
<p>At ${SITE.brand}, we believe these moments deserve an environment where children feel safe, respected, and inspired.</p>
${bySite({
  rockridge: '<p>Our family-owned school has been part of the Oakland community since 1986. Our Rockridge campus in North Oakland offers nurturing Montessori learning environments for children from about 12 months through kindergarten, designed to support each child’s unique journey.</p>',
  'oak-grove': '<p>Oak Grove opened in 2020. Our Oak Knoll school offers year-round Montessori learning for children from about 18 months through kindergarten, designed to support each child’s unique journey.</p>',
})}
<p>Our teachers guide with warmth and intention, encouraging children to follow their curiosity, develop meaningful relationships, and discover the joy of doing things for themselves.</p>`,
  photo: 'guidance',
  ratio: '45',
  pos: '50% 60%',
  inset: { photo: 'threading', pos: '50% 50%' },
  tone: 'ivory',
});

const difference = section(
  `<div class="wrap">
<div class="split split--reverse">
<div class="split__media">${media('reading', { ratio: '54', pos: '50% 40%' })}</div>
<div class="split__copy">
${eyebrow('THE MONTESSORI APPROACH')}
<h2>An Education That Honors the Child</h2>
<div class="prose">
<p>Montessori education begins with a simple belief: children learn best when they are actively engaged in meaningful work.</p>
<p>Rather than asking every child to learn the same thing at the same time, Montessori teachers observe each child’s development and introduce materials and experiences that encourage discovery at the right moment.</p>
<p>Within carefully prepared classrooms, children learn to make choices, concentrate, solve problems, and take responsibility for their environment.</p>
<p>The result is more than academic preparation. It is the development of capable, compassionate, confident young people.</p>
</div>
<div class="actions">${link('/montessori-method/', 'Discover Montessori Education')}</div>
</div>
</div>
${features(
    [
      { title: 'Independence Through Purposeful Work', text: 'Children choose meaningful work and learn to do things for themselves.' },
      { title: 'Hands-On, Self-Directed Learning', text: 'Carefully designed materials invite children to explore, repeat, and discover.' },
      { title: 'Respect for Every Child’s Development', text: 'Teachers observe closely and introduce new work when each child is ready.' },
      { title: 'Confidence, Concentration & Creativity', text: 'Time to focus and room to create build capable, curious learners.' },
    ],
    { cols: 4 }
  )}
</div>`,
  { tone: 'cream' }
);

const programs = section(
  `<div class="wrap">
<div class="section__head">
${eyebrow('GROWING TOGETHER')}
<h2>A Thoughtful Beginning for Every Stage</h2>
<p class="lede">From a child’s first steps toward independence to the remarkable growth of the kindergarten years, our programs meet children where they are and help them discover what comes next.</p>
</div>
${programCards()}
<p class="fine">Ages are approximate and depend on placement.</p>
</div>`,
  { tone: 'ivory' }
);

const why = section(
  `<div class="wrap textblock">
<div class="textblock__head">
<h2>The Little Things That Make a Lasting Difference</h2>
<div style="margin-top:2rem;max-width:380px">${media('toddler-sunlit', { ratio: '34', pos: '50% 40%', sizes: '(min-width: 900px) 30vw, 80vw' })}</div>
</div>
<div class="textblock__body">
${features([
    { title: 'A Warm, Family-Owned Community', text: bySite({ rockridge: 'Rockridge Montessori School has been family-owned since 1986, and families are valued as partners in each child’s journey.', 'oak-grove': 'Families are valued as partners in each child’s journey, and every child is known and supported.' }) },
    { title: 'Individualized Montessori Learning', text: 'Teachers observe each child and introduce new work when they are ready, so every child learns at their own pace.' },
    { title: 'Thoughtfully Prepared Classrooms', text: 'Beautiful, accessible materials invite curiosity and concentration from the moment a child walks in.' },
    { title: 'Social & Emotional Growth', text: 'Children practice respect, cooperation, communication, and empathy as members of their classroom community.' },
    { title: 'Meaningful Independence', text: 'From pouring water to choosing their own work, children learn the quiet pride of doing it themselves.' },
    { title: 'A Strong Foundation for What Comes Next', text: 'Children build academic foundations, confidence, and an enthusiasm for learning that carry into their next chapter.' },
  ])}
</div>
</div>`,
  { tone: 'ivory' }
);

export default {
  path: '/',
  title: bySite({ rockridge: 'Rockridge Montessori School | Montessori Preschool in Oakland, CA', 'oak-grove': 'Rockridge Montessori at Oak Grove | Montessori in Oakland, CA' }),
  description: bySite({ rockridge: 'Discover Rockridge Montessori School in Oakland, California. Family-owned since 1986, with an infant program and preschool through kindergarten.', 'oak-grove': 'Rockridge Montessori at Oak Grove is a year-round Montessori campus in Oakland’s Oak Knoll neighborhood for ages 18 months through kindergarten.' }),
  main: [
    eventsStrip(),
    hero,
    welcome,
    difference,
    programs,
    why,
    quote({ text: '“Help me to do it myself.”', attribution: 'Montessori educational principle' }),
    tourCta({
      h2: 'Come See the Wonder for Yourself',
      text: `The best way to understand ${SITE.brand} is to experience it. Visit our classrooms, meet our team, and discover an environment where children are encouraged to grow into their most capable, confident selves.`,
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};
