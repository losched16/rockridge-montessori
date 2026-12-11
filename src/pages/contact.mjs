import { heroCentered, section, contactCard, contactForm, map, directionsLink, tourCta, eyebrow, P } from '../components.mjs';
import { ME, OTHER, SITE, SITE_KEY, siteUrlFor } from '../content/site.mjs';

const phoneTile = (c) => `<a href="tel:${c.tel}"><small>${c.name}</small><strong>${c.phone}</strong></a>`;
const otherSite = siteUrlFor(OTHER.key, '/');

export default {
  path: '/contact/',
  crumb: 'Contact',
  title: `Contact ${SITE_KEY === 'rockridge' ? 'Rockridge' : 'Oak Grove'} Montessori | Oakland, CA`,
  description: `Contact ${SITE.brand} in Oakland. Call or email our admissions team, send a message, or find directions to the ${ME.short} campus.`,
  main: [
    heroCentered({
      eyebrow: 'CONTACT',
      h1: 'We’d Love to Hear From You',
      lede: '<p>Whether you are beginning your school search, exploring Montessori education, or ready to schedule a visit, our team is happy to answer your questions.</p>',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('CALL US')}<h2>Speak With Our Team</h2></div><div class="big-phones">${phoneTile(ME)}</div></div>`,
      { tone: 'ivory', id: 'call', cls: 'section--tight' }
    ),
    section(
      `<div class="wrap">${contactCard(ME, { withLogo: true })}</div>`,
      { tone: 'ivory' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('SEND US A MESSAGE')}<h2>How Can We Help?</h2><div class="prose" style="margin-top:1rem">${P(`Tell us a little about your family. Your message will go to the ${ME.short} admissions team.`)}</div></div><div class="textblock__body">${contactForm({ purpose: 'contact', idp: 'cf' })}</div></div>`,
      { tone: 'cream', id: 'message' }
    ),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('VISIT US')}<h2>Find Your Way to Us</h2></div>
<div>${map(ME)}<p class="fine">${ME.addresses.join(' &middot; ')} &middot; ${ME.cityLine}${ME.directions ? `<br>${ME.directions}` : ''}</p><p style="margin-top:8px">${directionsLink(ME.mapQuery, `Directions to ${ME.short}`)}</p></div></div>`,
      { tone: 'white' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('OUR OTHER CAMPUS')}<h2>Looking for ${OTHER.short}?</h2></div><div class="textblock__body"><div class="prose">${P(`Rockridge Montessori School has two Oakland campuses, each with its own website and admissions team. For ${OTHER.name}, call <a href="tel:${OTHER.tel}">${OTHER.phone}</a> or <a href="${otherSite}" rel="noopener">visit the ${OTHER.short} website</a>.`)}</div></div></div>`,
      { tone: 'ivory' }
    ),
    tourCta({
      h2: 'Your Child’s Next Chapter Could Begin Here',
      text: 'The best way to get to know us is to visit. We would love to meet your family.',
      photo: 'coloring',
      pos: '50% 50%',
    }),
  ].join('\n'),
};
