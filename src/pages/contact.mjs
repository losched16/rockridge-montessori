import { heroCentered, section, contactCard, contactForm, map, directionsLink, tourCta, eyebrow, P } from '../components.mjs';
import { CAMPUSES, CAMPUS_LIST } from '../content/site.mjs';

const R = CAMPUSES.rockridge;
const O = CAMPUSES['oak-grove'];
const phoneTile = (c) => `<a href="tel:${c.tel}"><small>${c.name}</small><strong>${c.phone}</strong></a>`;

export default {
  path: '/contact/',
  crumb: 'Contact',
  title: 'Contact Rockridge Montessori | Oakland, CA',
  description: 'Contact Rockridge Montessori School in Oakland. Call or email the Rockridge or Oak Grove admissions team, send a message, or find directions to our campuses.',
  main: [
    heroCentered({
      eyebrow: 'CONTACT',
      h1: 'We’d Love to Hear From You',
      lede: '<p>Whether you are beginning your school search, exploring Montessori education, or ready to schedule a visit, our team is happy to answer your questions.</p>',
    }),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('CALL US')}<h2>Speak With Our Team</h2></div><div class="big-phones">${phoneTile(R)}${phoneTile(O)}</div></div>`,
      { tone: 'ivory', id: 'call', cls: 'section--tight' }
    ),
    section(
      `<div class="wrap"><div class="pair">${contactCard(R, { withLogo: true })}${contactCard(O, { withLogo: true })}</div></div>`,
      { tone: 'ivory' }
    ),
    section(
      `<div class="wrap textblock"><div class="textblock__head">${eyebrow('SEND US A MESSAGE')}<h2>How Can We Help?</h2><div class="prose" style="margin-top:1rem">${P('Tell us a little about your family and choose the campus you are interested in. We will point your message to the right team.')}</div></div><div class="textblock__body">${contactForm({ purpose: 'contact', idp: 'cf' })}</div></div>`,
      { tone: 'cream', id: 'message' }
    ),
    section(
      `<div class="wrap"><div class="section__head">${eyebrow('VISIT OUR CAMPUSES')}<h2>Find Your Way to Us</h2></div>
<div class="pair"><div>${map(R)}<p class="fine">${R.addresses.join(' &middot; ')} &middot; ${R.cityLine}</p><p style="margin-top:8px">${directionsLink(R.mapQuery, 'Directions to Rockridge')}</p></div>
<div>${map(O)}<p class="fine">${O.addresses[0]} &middot; ${O.cityLine}<br>${O.directions}</p><p style="margin-top:8px">${directionsLink(O.mapQuery, 'Directions to Oak Grove')}</p></div></div></div>`,
      { tone: 'white' }
    ),
    tourCta({
      h2: 'Your Child’s Next Chapter Could Begin Here',
      text: 'The best way to get to know us is to visit. We would love to meet your family.',
      photo: 'coloring',
      pos: '50% 50%',
    }),
  ].join('\n'),
};
