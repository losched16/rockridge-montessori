import home from './home.mjs';
import about from './about.mjs';
import method from './method.mjs';
import { programsOverview, infant, toddler, preschool, kindergarten } from './programs.mjs';
import { curriculum } from './curriculum.mjs';
import { practicalLife, sensorial, languageArts, mathematics, geography, history, science } from './curriculum-areas.mjs';
import { campuses, rockridge, oakGrove } from './campuses.mjs';
import { admissions, howToApply, tuition, tour } from './admissions.mjs';
import contact from './contact.mjs';

// The 24 site pages, in sitemap order.
export const pages = [
  home, about, method,
  programsOverview, infant, toddler, preschool, kindergarten,
  curriculum, practicalLife, sensorial, languageArts, mathematics, geography, history, science,
  campuses, rockridge, oakGrove,
  admissions, howToApply, tuition, tour,
  contact,
];
