import { SITE_KEY } from '../content/site.mjs';
import home from './home.mjs';
import about from './about.mjs';
import method from './method.mjs';
import { programsOverview, infant, toddler, preschool, kindergarten } from './programs.mjs';
import { curriculum } from './curriculum.mjs';
import { practicalLife, sensorial, languageArts, mathematics, geography, history, science } from './curriculum-areas.mjs';
import { campuses, rockridge, oakGrove } from './campuses.mjs';
import { admissions, howToApply, tuition, tour } from './admissions.mjs';
import contact from './contact.mjs';

// Each site builds its own page list (SITE_KEY). Infant is Rockridge only; Toddler is Oak Grove only.
// Both sites have /campuses/ ("Our Two Campuses") plus a page for their own campus.
const shared = [
  home, about, method,
  programsOverview,
];
const programPages = SITE_KEY === 'rockridge' ? [infant, preschool, kindergarten] : [toddler, preschool, kindergarten];
const campusPages = SITE_KEY === 'rockridge' ? [campuses, rockridge] : [campuses, oakGrove];

export const pages = [
  ...shared,
  ...programPages,
  curriculum, practicalLife, sensorial, languageArts, mathematics, geography, history, science,
  ...campusPages,
  admissions, howToApply, tuition, tour,
  contact,
];
