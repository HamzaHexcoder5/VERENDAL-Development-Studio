// Shared band photography for the six service disciplines.
//
// The same six visuals ride the services hero, back the home "What we do"
// cards and now accompany the related-disciplines cards on each service page,
// so the three surfaces stay in step from one source instead of three copies.

export const BAND = {
  software: {
    src: '/assets/band/software.webp',
    width: '1200',
    height: '675',
    label: 'Software',
    index: '01',
    alt: 'A laptop showing code on a bright desk',
  },
  design: {
    src: '/assets/band/design.webp',
    width: '1200',
    height: '675',
    label: 'Design',
    index: '02',
    alt: 'Printed colour swatches and design materials spread on a table',
  },
  'ai-automation': {
    src: '/assets/band/ai-automation.webp',
    width: '1200',
    height: '675',
    label: 'AI & Automation',
    index: '03',
    alt: 'A white humanoid robot facing the camera',
  },
  growth: {
    src: '/assets/band/growth.webp',
    width: '1200',
    height: '675',
    label: 'Growth',
    index: '04',
    alt: 'A team workshop with colourful notes arranged on a wall',
  },
  'it-systems': {
    src: '/assets/band/it-systems.webp',
    width: '1200',
    height: '675',
    label: 'IT & Systems',
    index: '05',
    alt: 'Server racks lit with dense network cabling',
  },
  'cloud-devops': {
    src: '/assets/band/cloud-devops.webp',
    width: '1200',
    height: '675',
    label: 'Cloud and DevOps',
    index: '06',
    alt: 'Earth from space at night, lit by city lights',
  },
};

// The order the services hero rides them in.
export const BAND_LIST = [
  'software',
  'design',
  'ai-automation',
  'growth',
  'it-systems',
  'cloud-devops',
].map((slug) => BAND[slug]);