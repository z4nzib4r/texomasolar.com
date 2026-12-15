const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes an internal path, so links work at the domain root and under a GitHub Pages sub-path. */
export const url = (path: string) => base + path;

export const site = {
  name: 'Texoma Solar',
  legal: 'Bold Electric LLC',
  phone: '903-231-2140',
  phoneHref: 'tel:+19032312140',
  email: 'bold@startmail.com',
  street: '800 S. Crockett Ave.',
  city: 'Denison',
  state: 'TX',
  zip: '75021',
  masterLicense: 'ME216561',
  contractorLicense: 'TECL27544',
  facebook: 'https://www.facebook.com/BOLD-Electric-LLC-1028655370511817/',
  linkedin: 'https://www.linkedin.com/in/bo-c-9465bab/',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=800+S+Crockett+Ave+Denison+TX+75021',
};

export const nav = [
  { href: url('/services/'), label: 'Services' },
  { href: url('/utility/'), label: 'Utility & Commercial' },
  { href: url('/projects/'), label: 'Projects' },
  { href: url('/contact/'), label: 'Contact' },
];

export const services = [
  {
    id: 'solar',
    name: 'Solar',
    short: 'Electrical expertise for residential and commercial solar projects.',
    body: [
      'A solar array is an electrical system first. We handle the part that has to be right: how the panels are wired, where the inverter goes, and how it all ties into your existing service.',
      'We work on rooftop and ground mount systems, for homes, shops and commercial buildings.',
    ],
    points: [
      'Rooftop and ground mount arrays',
      'Inverter mounting and wiring',
      'Service and panel connections',
      'Troubleshooting and repair',
    ],
  },
  {
    id: 'ev-charging',
    name: 'EV charging',
    short: 'Convenient charging solutions for homes and businesses.',
    body: [
      'A home charger can be one of the largest loads in the house. Before we mount anything, we check that your panel has room for it and pick a circuit size that fits your car and your service.',
      'For businesses, we plan charger locations, conduit routes and capacity together, so adding more later is easier.',
    ],
    points: [
      'Level 2 chargers for homes',
      'Workplace and customer charging',
      'Panel capacity checks',
      'Dedicated circuits and conduit runs',
    ],
  },
  {
    id: 'tesla',
    name: 'Tesla products',
    short: 'Installation support for Tesla energy and charging equipment.',
    body: [
      'Chosen Tesla equipment for your home or business? We provide the electrical work to get it installed: mounting, wiring, and connecting it to your panel and any solar you already have.',
      'Tell us what you have ordered or are considering, and we will let you know what your property needs to support it.',
    ],
    points: [
      'Tesla home charging equipment',
      'Tesla battery storage',
      'Pairing with new or existing solar',
      'Panel and circuit work',
    ],
  },
  {
    id: 'generators',
    name: 'Backup generators',
    short: 'Backup power solutions designed around your property and priorities.',
    body: [
      'The first question is what you need to keep running. A refrigerator, a well pump and a few lights call for a very different setup than a whole house with air conditioning.',
      'Once we know your priorities, we size the system to match and connect it through a transfer switch, so it is kept safely separate from the grid.',
    ],
    points: [
      'Whole-property or essential circuits',
      'Load review and generator sizing',
      'Transfer switch installation',
      'Homes and businesses',
    ],
  },
];

export const steps = [
  { name: 'Consultation', text: 'Tell us what you want to power. We look at your property, your electrical service and your priorities.' },
  { name: 'Design', text: 'We plan a system that fits, from equipment and placement to how it connects to your panel.' },
  { name: 'Installation', text: 'The work is led by a Texas Master Electrician, from first conduit to final connection.' },
  { name: 'Power on', text: 'We test the system, switch it on and show you how it works.' },
];
