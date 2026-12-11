import { heroSplit, imageText, textBlock, quote, tourCta, P } from '../components.mjs';
import { tourHref, SITE } from '../content/site.mjs';

// The seven curriculum-area pages. Copy and photos come from the school's previous website
// (rockridgemontessori.org); photos named `old-*` are those originals (see src/content/photos.json).

const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const words = (text) => `<p>${text}</p><p>— Maria Montessori</p>`;

// Shared page shape: split hero → quote → alternating text/image sections → closing quote → tour CTA.
function areaPage({ path, crumb, title, description, eyebrow, h1, lede, photo, pos, quoteText, sections, closing, cta }) {
  return {
    path,
    crumb,
    title,
    description,
    main: [
      heroSplit({
        eyebrow,
        h1,
        lede,
        ctas: [{ href: tourHref(), label: 'Schedule a Tour', variant: 'primary' }],
        photo,
        ratio: '45',
        pos,
      }),
      quote({ text: quoteText, attribution: 'Maria Montessori' }),
      ...sections.map((s, i) => {
        const tone = i % 2 === 0 ? 'ivory' : 'white';
        return s.photo
          ? imageText({ eyebrow: s.eyebrow, h2: s.h2, body: s.body, photo: s.photo, ratio: '54', pos: s.pos, reverse: i % 2 === 1, tone })
          : textBlock({ eyebrow: s.eyebrow, h2: s.h2, body: s.body, tone });
      }),
      textBlock({ eyebrow: closing.eyebrow, h2: 'In Dr. Montessori’s Words', body: words(closing.text), tone: sections.length % 2 === 0 ? 'ivory' : 'white' }),
      tourCta({ h2: cta.h2, text: cta.text, photo: cta.photo, pos: cta.pos }),
    ].join('\n'),
  };
}

// ── Practical Life ──────────────────────────────────────────────────────────
export const practicalLife = areaPage({
  path: '/curriculum/practical-life/',
  crumb: 'Practical Life',
  title: 'Montessori Practical Life | Rockridge Montessori School',
  description: 'Practical life activities build independence, coordination, and self-reliance in young children. Explore the early tasks children master at Rockridge Montessori.',
  eyebrow: 'PRACTICAL LIFE',
  h1: 'Practical Life Skills',
  lede: '<p>Building a strong, realistic sense of independence and self-reliance: the joy of doing it “for myself.”</p>',
  photo: 'old-practical-life-stock',
  pos: '45% 45%',
  quoteText: 'Any child who is self-sufficient, who can tie his shoes, dress or undress himself, reflects in his joy and sense of achievement the image of human dignity, which is derived from a sense of independence.',
  sections: [
    {
      eyebrow: 'THE CURRICULUM',
      h2: 'The Practical Life Curriculum',
      body: P(
        'One of our first goals is to develop in the very young child a strong and realistic sense of independence and self-reliance. Along with love and a stable environment, this is the child’s greatest need.',
        'This area of the curriculum focuses on developing skills that allow the child to effectively control and deal with the social and physical environment in which he lives for a large part of each day.',
        'There is a growing pride in being able to “do it for myself.” Practical life begins as soon as the young child enters the school and continues throughout the curriculum to more and more advanced tasks appropriate to the oldest students.'
      ),
      photo: 'old-practical-life',
      pos: '50% 40%',
    },
    {
      eyebrow: 'AGES 3–6',
      h2: 'Early Tasks',
      body: ul([
        'Dressing oneself',
        'Learning home address and phone number',
        'Pouring liquids without spilling',
        'Carrying objects without dropping',
        'Carrying liquids without spilling',
        'Walking without bumping into furniture or people',
        'Using knives and scissors with good control',
        'Using simple carpentry tools',
        'Putting materials away on the shelves where they belong when finished',
        'Working carefully and neatly',
        'Dusting, polishing and washing just about anything: floors, tables, silver',
        'Sweeping and vacuuming floors and rugs',
        'Flower arranging',
        'Caring for plants and animals',
        'Table setting, serving yourself, table manners',
        'Folding cloth: napkins, towels',
        'Simple use of needle and thread',
        'Using common household tools: tweezers, tongs, eye-droppers, locks, scissors, knives',
        'Simple cooking and food preparation',
        'Dish washing',
        'Weaving, bead stringing, etc.',
      ]),
      photo: 'old-practical-life-classroom',
      pos: '50% 50%',
    },
  ],
  closing: {
    eyebrow: 'EDUCATION FOR INDEPENDENCE',
    text: '“If teaching is to be effective with young children, it must assist them to advance on the way to independence. It must initiate them into those kinds of activities, which they can perform themselves. We must help them to learn how to walk without assistance, to run, to go up and down the stairs, to pick up fallen objects, to dress and undress, to wash themselves, to express their needs, and to attempt to satisfy their desires through their own efforts. All this is part of an education for independence.”',
  },
  cta: { h2: 'See Practical Life in Action', text: 'Visit a classroom and watch pouring, carrying, and caring for the environment become the work children are proud of.', photo: 'old-practical-life-stock', pos: '45% 45%' },
});

// ── Sensorial Education ─────────────────────────────────────────────────────
export const sensorial = areaPage({
  path: '/curriculum/sensorial/',
  crumb: 'Sensorial Education',
  title: 'Montessori Sensorial Education | Rockridge Montessori School',
  description: 'Sensorial exercises build perception, observation, discrimination, and classification, the foundation for later work in science, geography, art, and more.',
  eyebrow: 'SENSORIAL EDUCATION',
  h1: 'Sensorial Education',
  lede: '<p>Exercises in perception, observation, and fine discrimination that build logic and concentration.</p>',
  photo: 'old-geometric-solids',
  pos: '50% 55%',
  quoteText: 'Our care of the child should be governed, not by the desire to make him learn things, but by the endeavor always to keep burning within him that light which is called intelligence.',
  sections: [
    {
      eyebrow: 'THE CURRICULUM',
      h2: 'The Sensorial Curriculum',
      body: P('These are exercises in perception, observation, fine discrimination, and classification that play a major role in helping our children to develop their sense of logic and concentration. They begin at age three and lay the foundation for later work in science, geography, sociology, music, art and other areas where skills in observation, sorting, patterning and classification are important.'),
      photo: 'rings',
      pos: '50% 40%',
    },
    {
      eyebrow: 'AGES 3 TO 12',
      h2: 'Sensorial Education',
      body: ul([
        'Discrimination of length, width, and height',
        'Discrimination of volume',
        'Discrimination in multiple dimensions',
        'Discrimination among color tones',
        'Discrimination among geometric shapes for shape and relative size',
        'Discrimination among solid geometric shapes by sight and touch',
        'Solving of complex abstract puzzles in three dimensions',
        'Discrimination of intensity and nature of sounds',
        'Discrimination among musical tones',
        'Discrimination of texture by touch',
        'Discrimination of weight by touch',
        'Discrimination of temperature by touch',
        'Discrimination of scents',
      ]),
      photo: 'old-sensorial',
      pos: '50% 45%',
    },
  ],
  closing: {
    eyebrow: 'THE PREPARED ENVIRONMENT',
    text: '“The environment must be rich in motives which lend interest to activity and invite the child to conduct his own experiences.”',
  },
  cta: { h2: 'See Sensorial Learning in Action', text: 'Visit a classroom and watch children explore, compare, and classify with their hands.', photo: 'old-geometric-solids', pos: '50% 55%' },
});

// ── Language Arts ───────────────────────────────────────────────────────────
export const languageArts = areaPage({
  path: '/curriculum/language-arts/',
  crumb: 'Language & Reading',
  title: 'Montessori Language Arts & Reading | Rockridge Montessori',
  description: 'A lifelong love for the written word: the Rockridge Montessori language arts scope and sequence for ages 3 through 6, from pre-reading to grammar and spelling.',
  eyebrow: 'READING AND LANGUAGE ARTS',
  h1: 'Developing a Lifelong Love for the Written Word',
  lede: '<p>The process of learning how to read should be as painless and as simple as learning how to speak.</p>',
  photo: 'old-reading',
  pos: '65% 40%',
  quoteText: 'Children are human beings to whom respect is due, superior to us by reason of their innocence and of the greater possibilities of their future.',
  sections: [
    {
      eyebrow: 'LANGUAGE ARTS',
      h2: 'Reading and Writing Begin With Interest',
      body: P(
        'In Montessori, the process of learning to read and write almost always comes naturally and begins with a child’s first interest. She begins by learning the phonetic sounds of the alphabet, using her growing knowledge to read and write increasingly complex words and sentences. Mastery of basic skills normally develops so smoothly that students tend to exhibit a sudden “explosion into reading,” which leaves our young students, not to mention their families, beaming with pride. Once our young students have made their first breakthroughs into reading, they tend to proceed rapidly.',
        'The key to our language arts curriculum is the quality of the things we give our children to read. We introduce them from an early age to first rate children’s books.'
      ),
      photo: 'old-moveable-alphabet',
      pos: '50% 50%',
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE · AGES 3 THROUGH 6',
      h2: 'Pre-Reading',
      body:
        P('Because of our multi-age classroom design, our youngest students are constantly exposed to the older children in the class who are already reading. The total environment of the Primary classes (3 to 6 years-old) tends to create and reinforce in our young children a spontaneous interest in learning how to read. We begin to teach reading as soon as that interest is first expressed.') +
        ul([
          'Using a total immersion approach, we help the youngest children to develop a highly sophisticated vocabulary and command of the language.',
          'The children are taught through many early approaches to listen for and recognize the individual phonetic sounds in words.',
          'We introduce the children to literature by reading aloud and discussing a wide range of classic stories and poetry.',
          'We help our youngest students to recognize the shape and phonetic sounds of the alphabet through the sandpaper letters: a tactile alphabet.',
        ]),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE',
      h2: 'Reading',
      body: ul([
        'The development of the concept that written words are actual thoughts set down on paper. (This takes children much longer than most people realize.)',
        'Sounding out simple three or four-letter phonetic words. (Typically before age 5)',
        'Early exercises to practice reading and to gain the concept of a noun: labeling objects with written name tags, mastering increasingly complex words naming things that interest them, such as dinosaurs, the parts of a flower, geometric shapes, the materials in the classroom, and so on.',
        'Learning to recognize verbs: normally exercises in which the child reads a card with a verbal “command” printed out (such as run, sit, walk, etc.) and demonstrates his understanding by acting it out. As the child’s reading vocabulary increases, verbal commands involve full sentences and multiple steps: “Place the mat on the table and bring back a red pencil.”',
        'Reading specially selected or prepared small books on topics that interest the child, such as in science, geography, nature or history.',
      ]),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE',
      h2: 'Composition',
      body: P(
        'At an early age, before handwriting has been mastered, the children begin to compose sentences, stories, and poetry through oral dictation to adults and with the use of the moveable alphabet.',
        'Once handwriting is fairly accomplished, the children begin to develop their composition skills.'
      ),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE',
      h2: 'Handwriting',
      body:
        P(
          'Handwriting, or control of the hand in preparation for writing, is developed through many exercises, including specially designed tasks in the use of the pencil. Such exercises begin with very young children and extend over several years so that mastery is gradually, but thoroughly, attained.',
          'The young children practice making letters from the time of their first initial “explosion into writing” at age 3 or 4:'
        ) +
        ul([
          'Moveable Alphabets, made up of easily manipulated plastic letters are used for the early stages of phonetic word creation, the analysis of words, and spelling. They facilitate early reading and writing tasks during the period when young children are still not comfortable with their own writing skills. Even before the children are comfortable in their handwriting skills, they spell words, compose sentences and stories, and work on punctuation and capitalization with the moveable alphabets (Age 4-6).',
          'At first, by tracing letters into sand. Later, by writing on special tilted, upright blackboards: unlined, wide-lined, and narrow-lined.',
        ]),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE',
      h2: 'Grammar',
      body:
        P('The study of grammar begins almost immediately after the child begins to read, during the sensitive period when he is spontaneously interested in language. The idea is to introduce grammar to the young child as she is first learning how to put thoughts down on paper, when the process is natural and interesting, rather than waiting until the student is much older and finds the work tedious.') +
        ul(['We introduce our children to the function of the parts of speech one at a time through many games and exercises that isolate the one element under study. Montessori has assigned a geometric symbol to represent each element of grammar. (For example, verbs are represented by a large red circle.) The children analyze sentences by placing the symbols for the appropriate part of speech over each word.']),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE',
      h2: 'Spelling',
      body:
        P('Children begin to spell using the moveable alphabet to sound out and spell words as they are first learning to read. They ‘take dictation’, spelling words called for by the teacher, as a daily exercise. The sequence of spelling, as with all language skills, begins much earlier than is traditional in this country, during a time when children are spontaneously interested in language. It continues throughout their education.') +
        ul([
          'Learning to sound out and spell simple phonetic words.',
          'Learning to recognize and spell words involving phonograms, such as ei, ai, or ough.',
          'Developing a first “personal” dictionary of words that they can now spell.',
          'Beginning to recognize and spell the “puzzle words” of English: words that are non-phonetic and are not spelled as they sound.',
          'Studying words: involving compound words, contractions, singular–plural, masculine–feminine words, prefixes, suffixes, synonyms, antonyms, homonyms.',
        ]),
    },
  ],
  closing: {
    eyebrow: 'THE ABSORBENT MIND',
    text: '“Our work is not to teach, but to help the absorbent mind in its work of development. How marvelous it would be if by our help, if by an intelligent treatment of the child, if by understanding the needs of his physical life and by feeding his intellect, we could prolong the period of functioning of the absorbent mind!”',
  },
  cta: { h2: 'Hear the Joy of Early Reading', text: 'Visit our classrooms and see how language comes alive through listening, touch, and storytelling.', photo: 'old-reading', pos: '65% 40%' },
});

// ── Mathematics ─────────────────────────────────────────────────────────────
export const mathematics = areaPage({
  path: '/curriculum/mathematics/',
  crumb: 'Mathematics',
  title: 'Montessori Mathematics | Rockridge Montessori School',
  description: 'Hands-on Montessori math materials make abstract concepts clear and concrete. See the mathematics and geometry sequence for ages 3 to 6 at Rockridge Montessori.',
  eyebrow: 'MATHEMATICS',
  h1: 'Mathematics',
  lede: '<p>Hands-on materials make abstract concepts clear and concrete, so students can literally see and explore what is going on in math.</p>',
  photo: 'old-bead-cabinet',
  pos: '50% 50%',
  quoteText: 'It is true that we cannot make a genius. We can only give each child the chance to fulfil his potential possibilities.',
  sections: [
    {
      eyebrow: 'OUR APPROACH',
      h2: 'Math You Can See and Touch',
      body: P(
        'Often, students learn math by memorizing facts and solutions, with little true understanding or ability to use mathematics in everyday life. Math is a series of abstract concepts for most children, and learning tends to come much more easily when they have hands on experience with concrete educational materials that show what is taking place in a given mathematical process.',
        'Montessori’s famous hands-on learning math materials make abstract concepts clear and concrete. Students can literally see and explore what is going on in math. Our approach offers a clear and logical strategy for helping students understand and develop a sound foundation in math and geometry.',
        'As an example, consider the very basis of mathematics: the decimal system – units, tens, hundreds, and thousands. Since quantities larger than twenty rarely have any meaning to a young child, Dr. Montessori reasoned that we should present this abstract concept graphically. Children cannot normally conceive of the size of a hundred, thousand, or million, much less the idea that a thousand is equal to ten hundreds or one hundred tens.'
      ),
      photo: 'old-bead-cabinet',
      pos: '50% 50%',
    },
    {
      eyebrow: 'THE DECIMAL SYSTEM',
      h2: 'Making Great Numbers Concrete',
      body: P(
        'Dr. Montessori overcame this obstacle by developing a concrete representation of the decimal system. Units are represented by single one-centimeter beads; a unit of ten is made up of a bar of ten beads strung together; hundreds are squares made up of ten ten-bars; and thousands are cubes made up of ten hundred-squares. Together, they form a visually and intellectually impressive tool for learning. Great numbers can be formed by very young children: “Please bring me three thousands, five hundreds, six tens and one unit.”',
        'From this foundation, all of the operations in mathematics, such as the addition of quantities into the thousands, become clear and concrete, allowing the child to internalize a clear image of how the process works. We follow the same principle in introducing plane and solid geometry to very young students, using geometric insets and three-dimensional models which they learn to identify and define. Five-year-olds can commonly name geometric forms that most adults wouldn’t recognize. The study of volume, area and precise measurement in everyday applications around the school is introduced in the early years and continually reinforced and expanded.',
        'Our students are typically introduced to numbers at age 3 learning the numbers and number symbols one to ten: the red and blue rods, sand-paper numerals, association of number rods and numerals, spindle boxes, cards and counters, counting, sight recognition, concept of odd and even.',
        'Introduction to the decimal system typically begins at age 3 or 4. Units, tens, hundreds, thousands are represented by specially prepared concrete learning materials that show the decimal hierarchy in three dimensional form: units = single beads, tens = a bar of 10 units, hundreds = 10 ten bars fastened together into a square, thousands = a cube ten units long ten units wide and ten units high. The children learn to first recognize the quantities, then to form numbers with the bead or cube materials through 9,999 and to read them back, to read and write numerals up to 9,999, and to exchange equivalent quantities of units for tens, tens for hundreds, etc.'
      ),
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE · AGES 3 TO 6',
      h2: 'Mathematics',
      body:
        '<h3>Linear Counting</h3>' + P('Learning the number facts to ten (what numbers make ten, basic addition up to ten); learning the teens (11 = one ten + one unit), counting by tens (34 = three tens + four units) to one hundred.') +
        '<h3>Skip Counting with the Chains of the Squares of the Numbers from Zero to Ten</h3>' + P('i.e., counting to 25 by 5s, to 36 by 6s, etc. (Age 5-6) Developing first understanding of the concept of the “square” of a number.') +
        '<h3>Money</h3>' + P('Units, history, equivalent sums, foreign currencies (units and exchange). (Begins as part of social studies and applied math by age 6.)') +
        '<h3>Development of the Concept of the Four Basic Mathematical Operations</h3>' +
        P(
          'Addition, subtraction, division, and multiplication through work with the Montessori Golden Bead Material. The child builds numbers with the bead material and performs mathematical operations concretely. (This process normally begins by age 4 and extends over the next two years.) Work with this material over a long period is critical to the full understanding of abstract mathematics for all but a few exceptional children. This process tends to develop in the child a much deeper understanding of mathematics.',
          'Development of the concept of “dynamic” addition and subtraction through the manipulation of the concrete math materials. (Addition and subtraction where exchanging and regrouping of numbers is necessary.)'
        ) +
        '<h3>Skip Counting with the Chains of the Cubes of the Numbers Zero to Ten</h3>' +
        P(
          'i.e., counting to 1,000 by ones or tens. Developing the first understanding of the concept of a “cube” of a number.',
          'Beginning the “passage to abstraction,” the child begins to solve problems with paper and pencil while working with the concrete materials. Eventually, the materials are no longer needed.',
          'Development of the concept of long multiplication and division through concrete work with the bead and cube materials. (The child is typically 6 or younger, and cannot yet do such problems on paper without the concrete materials. The objective is to develop the concept first.)'
        ) +
        '<h3>Memorization of the Basic Math Facts</h3>' +
        P(
          'Adding and subtracting numbers under 10 without the aid of the concrete materials. (Typically begins at age 5 and is normally completed by age 7.)',
          'Development of further abstract understanding of addition, subtraction, division, and multiplication with large numbers through the Stamp Game (a manipulative system that represents the decimal system as color-keyed “stamps”) and the Small and Large Bead Frame (a color-coded abacus).'
        ),
    },
    {
      eyebrow: 'GEOMETRY · AGES 3 TO 6',
      h2: 'Geometry',
      body:
        P('Sensorial exploration of plane and solid figures at the Primary level (Ages 3 to 6): the children learn to recognize the names and basic shapes of plane and solid geometry through manipulation of special wooden geometric insets. They then learn to order them by size or degree.') +
        ul([
          '<strong>Stage I:</strong> Basic geometric shapes. (Ages 3-4)',
          '<strong>Stage II:</strong> More advanced plane geometric shapes: triangles, polygons, various rectangles and irregular forms. (Ages 3-5)',
          '<strong>Stage III:</strong> Introduction to solid geometric forms and their relationship to plane geometric shapes. (Ages 2-5)',
        ]) +
        P('Study of the basic properties and definitions of the geometric shapes. This is essentially as much a reading exercise as mathematics since the definitions are part of the early language materials.'),
      photo: 'old-geometric-solids',
      pos: '50% 55%',
    },
  ],
  closing: {
    eyebrow: 'CONCENTRATION',
    text: '“The first essential for the child’s development is concentration. The child who concentrates is immensely happy.”',
  },
  cta: { h2: 'See Math Come to Life', text: 'Visit a classroom and watch children build numbers with golden beads and explore shapes with their hands.', photo: 'old-bead-cabinet', pos: '50% 50%' },
});

// ── Geography ───────────────────────────────────────────────────────────────
export const geography = areaPage({
  path: '/curriculum/geography/',
  crumb: 'Geography',
  title: 'Montessori Geography Curriculum | Rockridge Montessori School',
  description: 'Puzzle maps, globes, and cultural studies from age three build a global perspective. Explore the geography curriculum at Rockridge Montessori School.',
  eyebrow: 'GEOGRAPHY',
  h1: 'Geography Curriculum',
  lede: '<p>We are all members of the human family. Our goal is to develop a global perspective.</p>',
  photo: 'story-circle',
  pos: '50% 50%',
  quoteText: 'The greatest gifts we can give our children are the roots of responsibility and the wings of independence.',
  sections: [
    {
      eyebrow: 'A GLOBAL PERSPECTIVE',
      h2: `Geography at ${SITE.name.replace(', Oak Grove Campus', '')}`,
      body: P(
        'We are all members of the human family. Our goal is to develop a global perspective, and the study of world cultures forms a cornerstone of our curriculum.',
        'With this goal in mind, we teach world cultures from age three and up. Our youngest students work with specially designed maps and begin to learn the names of the world’s continents and countries.',
        'International studies continue throughout our course of study. The curriculum integrates art, music, dance, cooking, geography, literature, and science. Students prepare and enjoy dishes from all over the world. They learn traditional folksongs and dances in music, and explore traditional folk-crafts in art.'
      ),
      photo: 'room',
      pos: '50% 50%',
    },
    {
      eyebrow: 'MAPS AND GLOBES',
      h2: 'Physical Geography',
      body:
        '<p><strong>The Primary Globes (Ages 3-5):</strong> These are specially prepared globes for the very young child that isolate single concepts of globe study: how land and water are shown, and the corresponding shapes of the continents that they learned from the puzzle maps.</p>' +
        '<p><strong>The Puzzle Maps:</strong> These are specially made maps in the forms of intricate, color-coded, wooden jigsaw puzzles representing the continents, the countries of each continent, and the states of the U.S. They are presented to the children at an early age, and are at first enjoyed simply as challenging puzzles. Soon, however, the children begin to learn the names of given countries. As soon as the children can read they begin to lay the puzzle pieces out and place the appropriate name labels to each as a reading exercise.</p>' +
        '<p><strong>Land &amp; Water Formations:</strong> These materials are designed to help the very young child understand basic land and water formations such as island, isthmus, peninsula, strait, lake, cape, bay, archipelago, and so on. At first, these concepts are represented by three-dimensional models of each, complete with water. Then the children learn to recognize the shapes on maps, and learn about famous examples of each.</p>' +
        '<p><strong>Transference to maps:</strong> Introduction to written names and various forms of maps, along with early study of the flora, fauna, landscapes, and people of the continents.</p>',
    },
    {
      eyebrow: 'WORLD CULTURES',
      h2: 'Cultural Geography',
      body: P(
        'Countries are studied in many ways at all levels, beginning at about ages 3-4. A number of festivals are held every year to focus on specific cultures and to celebrate life together: an example being Chinese New Year, when the entire school might study China, prepare Chinese food, learn Chinese dances, and participate in a special dragon dance parade. Anything that the children find interesting is used to help them become familiar with the countries of the world: flags, boundaries, food, climate, traditional dress, houses, major cities, children’s toys and games, stamps, coins, traditional foods, art, music, and history. This interweaves through the entire curriculum.',
        'The study of one nation at a time. Focus moves over the years from one continent to another, as the children’s interest leads them. All aspects of the nation are considered: geography, climate, flora and fauna, major rivers and lakes, cities, mountains, people, food, religions, etc.'
      ),
      photo: 'story-circle',
      pos: '50% 50%',
    },
  ],
  closing: {
    eyebrow: 'KEEPING THE LIGHT BURNING',
    text: '“Our care of the child should be governed, not by the desire to make him learn things, but by the endeavor always to keep burning within him that light which is called intelligence.”',
  },
  cta: { h2: 'See the World Through Children’s Eyes', text: 'Visit a classroom and see how puzzle maps, globes, and festivals bring the world’s cultures to life.', photo: 'story-circle', pos: '50% 50%' },
});

// ── History ─────────────────────────────────────────────────────────────────
export const history = areaPage({
  path: '/curriculum/history/',
  crumb: 'History',
  title: 'Montessori History Curriculum | Rockridge Montessori School',
  description: 'Living history from age three: time lines, family trees, and hands-on projects build a sense of our common human heritage at Rockridge Montessori School.',
  eyebrow: 'HISTORY · AGES 3 TO 6',
  h1: 'Montessori History Curriculum',
  lede: '<p>History is the story of our common heritage. Without a strong sense of history, we cannot begin to know who we are as individuals today.</p>',
  photo: 'old-practical-life-classroom',
  pos: '50% 50%',
  quoteText: 'Establishing lasting peace is the work of education; all politics can do is keep us out of war.',
  sections: [
    {
      eyebrow: 'OUR COMMON HERITAGE',
      h2: 'History Ages 3 to 6',
      body: P(
        'We are all members of the human family. Our roots lie in the distant past and history is the story of our common heritage. Without a strong sense of history, we cannot begin to know who we are as individuals today. Our goal is to develop a global perspective, thus the study of history and world cultures form the cornerstone of our curriculum.',
        'With this goal in mind, we teach history from age three on up.',
        'We try to present a sense of living history through hands-on experience. We build models of ancient tools and structures, make ceremonial masks, and recreate artifacts of the everyday life of an historical era.',
        'The basic needs of people are food, shelter, clothing, defense, transportation, culture, law, religion or spiritual enlightenment, love, and adornment. (This study begins at ages 5-6.)'
      ),
      photo: 'story-circle',
      pos: '50% 50%',
    },
    {
      eyebrow: 'THE CONCEPT OF TIME',
      h2: 'Developing a Sense of Historical Time',
      body:
        '<p>The concept of time and historical time is developed through many activities and repeated at deeper complexity from age 5:</p>' +
        ul(['Telling time on the clock', 'Time-lines of the child’s life', 'Time-lines showing the activities of a day, week, month, year', 'Family trees']),
    },
  ],
  closing: {
    eyebrow: 'LOOKING TO THE FUTURE',
    text: '“If education is always to be conceived along the same antiquated lines of a mere transmission of knowledge, there is little to be hoped from it in the bettering of man’s future.”',
  },
  cta: { h2: 'Step Into Living History', text: 'Visit a classroom and see how time lines, models, and stories help children discover where we come from.', photo: 'story-circle', pos: '50% 50%' },
});

// ── Science ─────────────────────────────────────────────────────────────────
export const science = areaPage({
  path: '/curriculum/science/',
  crumb: 'Science',
  title: 'Montessori Science Curriculum | Rockridge Montessori School',
  description: 'Botany, zoology, and physical science from age three: explore the Rockridge Montessori science scope and sequence for ages 3 through 6.',
  eyebrow: 'SCIENCE · AGES 3 TO 6',
  h1: 'Montessori Science Curriculum',
  lede: '<p>Fascinated by the universe, children observe, analyze, measure, classify, experiment, and predict, with eager curiosity and wonder.</p>',
  photo: 'old-science-child',
  pos: '50% 40%',
  quoteText: '…the child is all motion. He moves hither and thither to raise us far above the earth.',
  sections: [
    {
      eyebrow: 'A LIFELONG INTEREST',
      h2: 'Science From Ages 3 to 6',
      body: P(
        'Dr. Montessori passed a deep love for the world of nature on to thousands of students through a program of outdoor education, gardening, and camping experiences. We see this as the foundation of a lifelong interest in the sciences.',
        'We want our students to be fascinated by the universe and to honestly enjoy the process of discovering its secrets and interrelationships. We want them to observe, analyze, measure, classify, experiment, and predict, and to do so with a sense of eager curiosity and wonder.',
        'Science is an integral element of our curriculum. Among other things, it represents a way of life: a clear thinking approach to gathering information and problem solving.',
        'Our program is designed to cultivate our students’ curiosity and determination to discover the truth for themselves. We teach them how scientists go about their work. They learn how to observe patiently, analyze, and work at each problem.',
        'With encouragement and a solid foundation, even very young children are ready and anxious to investigate their world, to wonder at the interdependence of living things, to explore the ways in which the physical universe works, and to project how it all may have come to be.',
        'The scope of our science curriculum includes an introduction to botany, zoology, and physical science.'
      ),
      photo: 'old-flowers',
      pos: '50% 50%',
    },
    {
      eyebrow: 'SCOPE AND SEQUENCE · AGES 3 THROUGH 6',
      h2: 'Scope and Sequence',
      body: ul([
        'Differentiation between living and non-living things. (Ages 3-4)',
        'Differentiation between animals and plants; basic characteristics (Ages 3-5)',
        'Observation of animals in nature.',
        'First puzzles representing the biological parts of flowers, root systems, and trees, along with the anatomical features of common animals. These are first used by very young children and puzzles, then as a means to learn the vocabulary, then are related to photos and/or the “real thing,” then traced onto paper, and finally with labels as a reading experience.',
        'Nomenclature Cards.',
        'Botany: identifying, naming, and labeling the parts of plants, trees, leaves, roots, and flowers.',
        'Zoology: identifying, naming, and labeling the external parts of human beings, insects, fish, birds, and other animals.',
        'Introduction of the families of the animal kingdom, and identification and classification of animals into the broad families. Introduction to the basic characteristics, life-styles, habitats, and means of caring for young of each family in the animal kingdom (Ages 5-7)',
        'Introduction to ecology: habitat, food chain, adaptation to environment and climate, predator-prey relationships, camouflage, and other body adaptations of common animals.',
      ]),
      photo: 'old-science-child',
      pos: '50% 40%',
    },
  ],
  closing: {
    eyebrow: 'UNDERSTANDING',
    text: '“When the child has come to understand something it is not the end, but only the beginning.”',
  },
  cta: { h2: 'Discover Science With Us', text: 'Visit a classroom and see how curiosity about plants, animals, and the physical world becomes a way of thinking.', photo: 'old-flowers', pos: '50% 50%' },
});
