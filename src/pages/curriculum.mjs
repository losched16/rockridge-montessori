import { heroCentered, heroFull, heroSplit, imageText, textBlock, section, tiles, features, timeline, gallery, tourCta, eyebrow, P } from '../components.mjs';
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
      `<div class="wrap"><div class="section__head">${eyebrow('SEVEN AREAS OF LEARNING')}<h2>A Curriculum That Teaches the Whole Child</h2></div>${tiles(
        [
          { photo: 'pouring', title: 'Practical Life', text: 'Everyday activities help children develop coordination, responsibility, concentration, and independence.', href: '/curriculum/practical-life/', cta: 'Explore Practical Life' },
          { photo: 'rings', title: 'Sensorial Education', text: 'Specially designed materials encourage children to observe, compare, classify, and understand the qualities of the world around them.' },
          { photo: 'alphabet-puzzle', title: 'Language Arts', text: 'Children develop phonetic awareness, vocabulary, reading, writing, and communication skills through multisensory experiences.', href: '/curriculum/language-arts/', cta: 'Explore Language & Reading' },
          { photo: 'number-puzzle', title: 'Mathematics', text: 'Concrete materials introduce mathematical concepts in a way children can see, touch, and understand before progressing toward abstraction.' },
          { photo: 'story-circle', title: 'Cultural Studies', text: 'Geography, history, science, botany, and cultural exploration help children develop curiosity about the world and their place within it.' },
          { photo: 'art-table', title: 'Art & Creative Expression', text: 'Creative activities invite children to explore materials, express ideas, refine motor skills, and develop imagination.' },
          { photo: 'coloring', title: 'Social & Emotional Learning', text: 'Children practice respect, cooperation, communication, empathy, and responsibility as members of their classroom community.' },
        ],
        { cols: 7 }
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

// ── /curriculum/practical-life/ ─────────────────────────────────────────────
export const practicalLife = {
  path: '/curriculum/practical-life/',
  crumb: 'Practical Life',
  title: 'Montessori Practical Life | Rockridge Montessori School',
  description: 'See how Montessori practical life activities build independence, coordination, concentration, and confidence through meaningful everyday tasks.',
  main: [
    heroFull({
      eyebrow: 'PRACTICAL LIFE',
      h1: 'The Joy of Doing It Myself',
      lede: '<p>Montessori Practical Life activities transform everyday experiences into meaningful opportunities for children to develop independence, coordination, concentration, and confidence.</p>',
      ctas: [{ href: tourHref(), label: 'See Practical Life in Action', variant: 'light' }],
      photo: 'pouring',
      pos: '50% 40%',
    }),
    imageText({
      eyebrow: 'WHY IT MATTERS',
      h2: 'Why Practical Life Matters',
      body: P(
        'Tasks that may seem simple to adults can represent remarkable achievements for young children.',
        'Pouring water, carrying a tray, fastening clothing, preparing food, and caring for classroom materials all help children develop control of movement, concentration, and responsibility.'
      ),
      photo: 'apron-girl',
      ratio: '45',
      pos: '50% 35%',
      tone: 'ivory',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('WHAT CHILDREN GAIN')}<h2>Small Tasks, Lasting Skills</h2></div>${features(
        [
          { title: 'Coordination & Concentration', text: 'Purposeful activities encourage children to refine their movements and complete tasks from beginning to end.' },
          { title: 'Independence & Responsibility', text: 'Children learn to care for themselves, their belongings, and their shared environment.' },
          { title: 'Developing Fine Motor Skills', text: 'Activities involving grasping, threading, pinching, cutting, and manipulating objects help strengthen the hands and prepare children for writing.' },
        ],
        { cols: 4 }
      ).replace('features--4', 'features--3')}</div>`,
      { tone: 'cream' }
    ),
    timeline(
      [
        { title: 'The early years', text: 'Younger children may practice carrying mats and simple materials.' },
        { title: 'As children grow', text: 'Children may explore activities involving clothespins, sewing, food preparation, and increasingly complex sequences.' },
        { title: 'Beyond the classroom', text: 'Practical Life experiences help children develop skills they can use at home, in school, and throughout everyday life.' },
      ],
      { eyebrow: 'PRACTICAL LIFE ACROSS THE YEARS', h2: 'Growing Skills, Step by Step', tone: 'ivory' }
    ),
    gallery(
      [
        { photo: 'threading', span: 'a', ratio: '43' },
        { photo: 'pegboard', span: 'b', ratio: '32', pos: '50% 60%' },
        { photo: 'sorter', span: 'c', ratio: '43' },
        { photo: 'apron-girl', span: 'd', ratio: '169', pos: '50% 35%' },
      ],
      { eyebrow: 'IN THE CLASSROOM', h2: 'Everyday Work, Carefully Prepared', tone: 'white' }
    ),
    tourCta({
      h2: 'See Practical Life in Action',
      text: 'Watch how pouring, carrying, and caring for the classroom become the work children are proud of.',
      photo: 'pouring',
      pos: '50% 40%',
    }),
  ].join('\n'),
};

// ── /curriculum/language-arts/ ──────────────────────────────────────────────
export const languageArts = {
  path: '/curriculum/language-arts/',
  crumb: 'Language & Reading',
  title: 'Montessori Language Arts & Reading | Rockridge Montessori',
  description: 'From first sounds to reading and writing, see how Montessori language education builds a lifelong love of reading through hands-on, multisensory learning.',
  main: [
    heroSplit({
      eyebrow: 'LANGUAGE ARTS & READING',
      h1: 'From First Sounds to a Lifelong Love of Reading',
      lede: '<p>Montessori language education builds naturally upon children’s curiosity, helping them discover the relationships between sounds, letters, words, and written expression.</p>',
      ctas: [{ href: tourHref(), label: 'Explore Our Learning Environments', variant: 'primary' }],
      photo: 'reading',
      ratio: '45',
      pos: '38% 40%',
    }),
    imageText({
      eyebrow: 'WHERE IT BEGINS',
      h2: 'Language Begins With Listening',
      body: P('Children develop vocabulary, comprehension, and communication through conversation, stories, songs, and rich classroom experiences.'),
      photo: 'story-circle',
      ratio: '54',
      tone: 'ivory',
    }),
    timeline(
      [
        { title: 'Phonetic Awareness', text: 'Through games and carefully sequenced activities, children learn to identify and distinguish the sounds that make up words.' },
        { title: 'Sandpaper Letters', text: 'Tactile letters allow children to connect sounds with written symbols through touch, sight, and movement.' },
        { title: 'The Movable Alphabet', text: 'Children begin forming words and expressing ideas before handwriting skills are fully developed.' },
        { title: 'Reading', text: 'As children become comfortable with phonetic sounds and word building, they begin reading words, sentences, stories, and books that capture their interests.' },
        { title: 'Handwriting & Composition', text: 'Activities gradually strengthen pencil control, letter formation, spelling, sentence construction, and creative expression.' },
        { title: 'Grammar & Language Discovery', text: 'Children explore the structure of language through hands-on activities and increasingly sophisticated reading and writing experiences.' },
      ],
      { eyebrow: 'A LEARNING PROGRESSION', h2: 'How Reading and Writing Grow', lede: 'Each step builds on the one before it, and children move along at their own pace.', tone: 'cream' }
    ),
    gallery(
      [
        { photo: 'alphabet-puzzle', span: 'b', ratio: '32' },
        { photo: 'alphabet-blocks', span: 'a', ratio: '45', pos: '50% 50%' },
        { photo: 'writing-girl', span: 'd', ratio: '169', pos: '35% 50%' },
        { photo: 'reading', span: 'c', ratio: '43' },
      ],
      { eyebrow: 'LETTERS, WORDS, BOOKS', h2: 'Tools for Young Readers and Writers', tone: 'ivory' }
    ),
    imageText({
      eyebrow: 'A LOVE OF LITERATURE',
      h2: 'A Joyful Relationship With Reading',
      body: P('Stories, poetry, conversation, and quality children’s books help create a joyful relationship with reading.'),
      photo: 'toddler-letters',
      ratio: '54',
      pos: '50% 55%',
      reverse: true,
      tone: 'white',
    }),
    tourCta({
      h2: 'Hear the Joy of Early Reading',
      text: 'Visit our classrooms and see how language comes alive through listening, touch, and storytelling.',
      primary: 'Explore Our Learning Environments',
      photo: 'reading',
      pos: '45% 40%',
    }),
  ].join('\n'),
};
