import { heroCentered, section, tiles, tourCta, eyebrow } from '../components.mjs';
import { tourHref } from '../content/site.mjs';

// ── /curriculum/ ────────────────────────────────────────────────────────────
export const curriculum = {
  path: '/curriculum/',
  crumb: 'Curriculum',
  title: 'Montessori Curriculum | Rockridge Montessori School',
  description: 'Explore the Montessori curriculum: practical life, sensorial education, language, mathematics, cultural studies, art, and social and emotional learning.',
  main: [
    heroCentered({
      eyebrow: 'THE MONTESSORI CURRICULUM',
      h1: 'Learning Through Exploration, Experience, and Discovery',
      lede: '<p>The Montessori curriculum invites children to engage their senses, develop concentration, build independence, and explore the world through meaningful hands-on learning.</p>',
      ctas: [{ href: tourHref(), label: 'Experience Our Curriculum', variant: 'primary' }],
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('AREAS OF LEARNING')}<h2>A Curriculum That Teaches the Whole Child</h2></div>${tiles(
        [
          { photo: 'old-practical-life-stock', title: 'Practical Life', text: 'Everyday activities help children develop coordination, responsibility, concentration, and independence.', href: '/curriculum/practical-life/', cta: 'Explore Practical Life' },
          { photo: 'old-sensorial', title: 'Sensorial Education', text: 'Specially designed materials encourage children to observe, compare, classify, and understand the qualities of the world around them.', href: '/curriculum/sensorial/', cta: 'Explore Sensorial Education' },
          { photo: 'old-moveable-alphabet', title: 'Language Arts', text: 'Children develop phonetic awareness, vocabulary, reading, writing, and communication skills through multisensory experiences.', href: '/curriculum/language-arts/', cta: 'Explore Language & Reading' },
          { photo: 'old-bead-cabinet', title: 'Mathematics', text: 'Concrete materials introduce mathematical concepts in a way children can see, touch, and understand before progressing toward abstraction.', href: '/curriculum/mathematics/', cta: 'Explore Mathematics' },
          { photo: 'story-circle', title: 'Geography', text: 'Puzzle maps, globes, and cultural studies build a global perspective from age three.', href: '/curriculum/geography/', cta: 'Explore Geography' },
          { photo: 'old-practical-life-classroom', title: 'History', text: 'Living history, time lines, and hands-on projects help children understand our common human heritage.', href: '/curriculum/history/', cta: 'Explore History' },
          { photo: 'old-flowers', title: 'Science', text: 'Botany, zoology, and physical science invite children to observe, classify, and wonder at the natural world.', href: '/curriculum/science/', cta: 'Explore Science' },
          { photo: 'art-table', title: 'Art & Creative Expression', text: 'Creative activities invite children to explore materials, express ideas, refine motor skills, and develop imagination.' },
          { photo: 'coloring', title: 'Social & Emotional Learning', text: 'Children practice respect, cooperation, communication, empathy, and responsibility as members of their classroom community.' },
        ],
        { cols: 3 }
      )}</div>`,
      { tone: 'ivory' }
    ),
    tourCta({
      h2: 'See the Curriculum in Action',
      text: 'The best way to understand Montessori learning is to watch it happen. Visit a classroom and see how children engage with their work.',
      primary: 'Experience Our Curriculum',
      photo: 'calm-table',
      pos: '65% 45%',
    }),
  ].join('\n'),
};
