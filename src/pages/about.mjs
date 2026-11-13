import { heroCentered, imageText, textBlock, statement, campusPanels, section, eyebrow, tourCta, P } from '../components.mjs';
import { tourHref } from '../content/site.mjs';

const about = {
  path: '/about/',
  crumb: 'About',
  title: 'About Rockridge Montessori | Family-Owned Since 1986',
  description: 'Since 1986, Rockridge Montessori has welcomed Oakland families into a learning community built around curiosity, independence, and the wonder of childhood.',
  main: [
    heroCentered({
      eyebrow: 'ABOUT ROCKRIDGE',
      h1: 'A School Built Around the Wonder of Childhood',
      lede: '<p>Since 1986, Rockridge Montessori has welcomed Oakland families into a learning community where children are encouraged to explore, grow, and discover their unique potential.</p>',
      wide: { photo: 'coloring', ratio: '21', pos: '50% 50%' },
    }),
    imageText({
      eyebrow: 'OUR STORY',
      h2: 'Rooted in Montessori, Grown With Our Families',
      body: P(
        'Rockridge Montessori began with a commitment to providing young children with a nurturing educational environment rooted in the Montessori philosophy.',
        'Over the years, our family-owned school has grown alongside the families we serve, creating thoughtfully prepared environments that balance independence, academic exploration, social development, and genuine care.',
        'In 2020, our school community expanded with the opening of Oak Grove, bringing the same child-centered approach to another Oakland neighborhood.',
        'Today, our mission remains centered on the child.'
      ),
      photo: 'story-circle',
      ratio: '54',
      pos: '50% 50%',
      tone: 'ivory',
    }),
    statement({
      eyebrow: 'OUR MISSION',
      text: 'To inspire joyful lifelong learning and nurture curiosity, creativity, and imagination.',
    }),
    imageText({
      eyebrow: 'OUR PHILOSOPHY',
      h2: 'Children Flourish When They Are Respected',
      body: P(
        'We believe children flourish when they feel respected, supported, and empowered to take an active role in their learning.',
        'Our classrooms encourage purposeful exploration, thoughtful choices, collaboration, and the development of independence.',
        'Teachers observe carefully, guide intentionally, and create opportunities that honor each child’s developmental needs.'
      ),
      photo: 'pegboard',
      ratio: '45',
      pos: '50% 55%',
      reverse: true,
      tone: 'ivory',
    }),
    textBlock({
      eyebrow: 'MORE THAN A SCHOOL',
      h2: 'A Community Where Relationships Matter',
      body: P(
        'Rockridge Montessori is a community where relationships matter.',
        'Children learn to care for themselves, respect others, contribute to their classroom, and develop the confidence to approach new challenges.',
        'Families are valued as partners in the educational journey.'
      ),
      tone: 'cream',
    }),
    imageText({
      eyebrow: 'OUR LEARNING ENVIRONMENTS',
      h2: 'Prepared to Invite Curiosity',
      body: P(
        'Our prepared classrooms are designed to invite curiosity and concentration.',
        'Beautiful, accessible materials allow children to explore language, mathematics, practical life, sensorial learning, culture, and creative expression through meaningful hands-on experiences.'
      ),
      photo: 'shelf',
      ratio: '54',
      tone: 'ivory',
      ctas: [{ href: '/montessori-method/', label: 'Learn About the Montessori Method', variant: 'ghost' }],
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('OUR CAMPUSES')}<h2>One School Family, Two Campuses</h2></div>${campusPanels()}</div>`,
      { tone: 'white' }
    ),
    tourCta({
      h2: 'Become Part of the Rockridge Community',
      text: 'We would love to introduce your family to our school, our teachers, and the learning environments that make Rockridge Montessori special.',
      primary: 'Schedule a Visit',
      photo: 'craft-table',
      pos: '50% 45%',
    }),
  ].join('\n'),
};

export default about;
