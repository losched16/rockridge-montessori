import home from './home.mjs';
import about from './about.mjs';
import method from './method.mjs';
import { programsOverview, toddler, preschool, kindergarten } from './programs.mjs';
import { curriculum, practicalLife, languageArts } from './curriculum.mjs';
import { campuses, rockridge, oakGrove } from './campuses.mjs';
import { admissions, howToApply, tuition, tour } from './admissions.mjs';
import contact from './contact.mjs';

// The 18 site pages, in sitemap order.
export const pages = [
  home, about, method,
  programsOverview, toddler, preschool, kindergarten,
  curriculum, practicalLife, languageArts,
  campuses, rockridge, oakGrove,
  admissions, howToApply, tuition, tour,
  contact,
];
