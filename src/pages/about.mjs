import { heroCentered, imageText, textBlock, statement, section, eyebrow, tourCta, P } from '../components.mjs';
import { tourHref, SITE, SITE_KEY, bySite, OAK_GROVE_FOUNDERS } from '../content/site.mjs';

const about = {
  path: '/about/',
  crumb: 'About',
  title: bySite({ rockridge: 'About Rockridge Montessori | Family-Owned Since 1986', 'oak-grove': 'About Oak Grove Learning | Oakland, CA' }),
  description: bySite({ rockridge: 'Since 1986, Rockridge Montessori has welcomed Oakland families into a learning community built around curiosity, independence, and the wonder of childhood.', 'oak-grove': 'Opened in 2020, Oak Grove Learning welcomes Oakland families into a year-round Montessori community in the Oak Knoll neighborhood.' }),
  main: [
    heroCentered({
      eyebrow: bySite({ rockridge: 'ABOUT ROCKRIDGE', 'oak-grove': 'ABOUT OAK GROVE' }),
      h1: 'A School Built Around the Wonder of Childhood',
      lede: bySite({ rockridge: '<p>Since 1986, Rockridge Montessori has welcomed Oakland families into a learning community where children are encouraged to explore, grow, and discover their unique potential.</p>', 'oak-grove': '<p>Opened in 2020, Oak Grove welcomes Oakland families into a year-round learning community where children are encouraged to explore, grow, and discover their unique potential.</p>' }),
      wide: { photo: 'coloring', ratio: '21', pos: '50% 50%' },
    }),
    imageText({
      eyebrow: 'OUR STORY',
      h2: 'Rooted in Montessori, Grown With Our Families',
      body: bySite({
        rockridge: P(
          'Rockridge Montessori began with a commitment to providing young children with a nurturing educational environment rooted in the Montessori philosophy.',
          'Over the years, our family-owned school has grown alongside the families we serve, creating thoughtfully prepared environments that balance independence, academic exploration, social development, and genuine care.',
          'Today, our mission remains centered on the child.'
        ),
        'oak-grove': P(
          'Oak Grove Learning opened in 2020 in Oakland’s Oak Knoll neighborhood, bringing a child-centered Montessori approach to a year-round school with its own teachers, classrooms, and admissions team.',
          'Our classrooms combine Montessori materials, individualized guidance, and meaningful opportunities for children to develop independence, confidence, and respect for others.',
          'Today, our mission remains centered on the child.'
        ),
      }),
      photo: 'story-circle',
      ratio: '54',
      pos: '50% 50%',
      tone: 'ivory',
    }),
    ...(SITE_KEY === 'oak-grove' ? [textBlock({
      eyebrow: 'OUR FOUNDERS',
      h2: 'Founded by Family',
      body: P('Oak Grove Learning was founded in 2020 by:') + `<ul>${OAK_GROVE_FOUNDERS.map((f) => `<li><strong>${f.name}</strong>, ${f.title}</li>`).join('')}</ul>`,
      tone: 'cream',
    })] : []),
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
        `${SITE.brand} is a community where relationships matter.`,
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
    tourCta({
      h2: bySite({ rockridge: 'Become Part of the Rockridge Community', 'oak-grove': 'Become Part of the Oak Grove Community' }),
      text: `We would love to introduce your family to our school, our teachers, and the learning environments that make ${SITE.brand} special.`,
      primary: 'Schedule a Visit',
      photo: 'craft-table',
      pos: '50% 45%',
    }),
  ].join('\n'),
};

export default about;
