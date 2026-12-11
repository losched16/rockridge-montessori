import { heroFull, imageText, textBlock, processStrip, gallery, tourCta, P } from '../components.mjs';
import { SITE } from '../content/site.mjs';

export default {
  path: '/montessori-method/',
  crumb: 'Montessori Method',
  title: 'The Montessori Method | Rockridge Montessori School',
  description: 'Learn how Montessori education works: prepared environments, individual pacing, mixed-age classrooms, and teachers who guide children toward discovery.',
  main: [
    heroFull({
      eyebrow: 'THE MONTESSORI METHOD',
      h1: 'An Education Designed Around How Children Naturally Learn',
      lede: '<p>Montessori education encourages children to become independent thinkers, capable problem-solvers, and enthusiastic lifelong learners through purposeful, hands-on experiences.</p>',
      photo: 'threading',
      pos: '50% 50%',
    }),
    imageText({
      eyebrow: 'THE FOUNDATION',
      h2: 'What Is Montessori Education?',
      body: P(
        'Developed by Dr. Maria Montessori, the Montessori Method is a child-centered approach to education grounded in observation, respect for individual development, and the belief that children learn through active engagement with their environment.',
        'In a Montessori classroom, learning is not limited to listening and memorizing. Children explore carefully designed materials, repeat activities, make discoveries, and develop understanding through experience.'
      ),
      photo: 'guidance',
      ratio: '45',
      pos: '50% 60%',
    }),
    imageText({
      eyebrow: 'THE ENVIRONMENT',
      h2: 'The Prepared Environment',
      body: P(
        'Every Montessori classroom is thoughtfully arranged to encourage independence.',
        'Materials are accessible, purposeful, and designed to help children progress from simple concepts toward increasingly complex understanding.',
        'Children learn to select activities, care for their materials, complete work cycles, and contribute to their classroom community.'
      ),
      photo: 'shelf',
      ratio: '54',
      reverse: true,
      tone: 'cream',
    }),
    textBlock({
      eyebrow: 'THE GUIDE',
      h2: 'The Role of the Teacher',
      body: P(
        'Montessori teachers are careful observers and thoughtful guides.',
        'They introduce materials when children are developmentally ready, offer individual and small-group lessons, and provide encouragement while allowing children the space to discover solutions independently.'
      ),
      tone: 'ivory',
    }),
    processStrip(
      [
        { title: 'Observe', text: 'Teachers watch closely to understand each child’s interests and readiness.' },
        { title: 'Introduce', text: 'Materials and lessons arrive when a child is developmentally ready.' },
        { title: 'Explore', text: 'Children choose their work, concentrate, and repeat activities.' },
        { title: 'Discover', text: 'Understanding grows through hands-on experience.' },
        { title: 'Grow', text: 'Children revisit skills and move toward new challenges as they become ready.' },
      ],
      { eyebrow: 'HOW LEARNING UNFOLDS', h2: 'A Natural Rhythm of Discovery', lede: 'Montessori learning follows the child. Here is the pattern you will see in our classrooms.', tone: 'white' }
    ),
    imageText({
      eyebrow: 'EVERY CHILD IS DIFFERENT',
      h2: 'Learning at an Individual Pace',
      body: P(
        'Children develop at different rates and bring different strengths and interests to the classroom.',
        'Montessori education recognizes these differences, allowing children to revisit skills, pursue interests, and move toward new challenges as they become ready.'
      ),
      photo: 'number-puzzle',
      ratio: '54',
      tone: 'ivory',
    }),
    imageText({
      eyebrow: 'LEARNING TOGETHER',
      h2: 'Mixed-Age Classrooms',
      body: P(
        'Mixed-age learning communities encourage collaboration, mentoring, patience, and leadership.',
        'Younger children learn through observation, while older children strengthen their understanding by helping others and modeling classroom routines.'
      ),
      photo: 'craft-table',
      ratio: '54',
      reverse: true,
      tone: 'cream',
    }),
    textBlock({
      eyebrow: 'THE WHOLE CHILD',
      h2: 'Developing the Whole Child',
      body: P(
        'Montessori education supports intellectual, physical, social, and emotional growth.',
        'Children learn not only reading and mathematics, but also concentration, cooperation, self-regulation, empathy, responsibility, and confidence.'
      ),
      tone: 'ivory',
    }),
    gallery(
      [
        { photo: 'pegboard', span: 'a', ratio: '45' },
        { photo: 'threading', span: 'b', ratio: '32' },
        { photo: 'rings', span: 'c', ratio: '34' },
        { photo: 'alphabet-puzzle', span: 'd', ratio: '169' },
      ],
      { eyebrow: 'INSIDE THE CLASSROOM', h2: 'Materials Made for Little Hands', tone: 'white' }
    ),
    tourCta({
      h2: 'See Montessori Learning in Action',
      text: `Visit ${SITE.brand} and experience how a carefully prepared environment encourages children to become active participants in their own education.`,
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};
