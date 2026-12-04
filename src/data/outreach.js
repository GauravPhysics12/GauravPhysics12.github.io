import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Add a new object here for each outreach activity.
const imageRoot = '/images/outreach/neutron-star-talk';
export const outreach = [
  {
    slug: 'chocolate-light-and-neutron-stars',
    title: 'Chocolate, Light, and Neutron Stars',
    category: 'Public talk · Interactive demonstrations',
    description: 'From glowing tonic water and melted chocolate to the evolution of stars and the detection of old neutron stars.',
    tags: ['Astrophysics', 'Optics', 'Science communication'],
    featuredImage: { src: imageRoot + '/talk.webp', alt: 'A public science talk with an audience and a presentation screen', caption: 'An interactive discussion on light and neutron stars.' },
    intro: 'How do we learn about things we cannot touch? In this public talk, I shared the ideas behind my research with Prof. Nirmal Raj on detecting old, reheated neutron stars. Instead of starting with the paper, I wanted to begin with experiments that everyone could understand and take part in.',
    sections: [
      {
        title: 'What can light tell us?',
        paragraphs: [
          'I began with two glasses of transparent liquid: one containing ordinary water and the other Schweppes tonic water, which contains quinine. To the naked eye they looked similar. Under ultraviolet light, however, the tonic water fluoresced blue.',
          'The contrast offered a simple way to introduce a central idea of astronomy: by studying how matter emits, absorbs or interacts with light, we can uncover information that is not immediately visible.'
        ],
        image: { src: imageRoot + '/fluorescence.webp', alt: 'Blue fluorescence from tonic water in a glass', caption: 'Quinine fluorescence under ultraviolet illumination.' }
      },
      {
        title: 'Measuring the speed of light with chocolate',
        paragraphs: [
          'Next, we used chocolate and a microwave oven to explore standing waves. The pattern of melted regions reveals the locations of antinodes; their separation gives half the wavelength. Combining this measurement with the microwave frequency using c = λf gives an estimate of the speed of light.',
          'This was a chance to turn an abstract equation into a measurement using familiar objects.'
        ],
        image: { src: imageRoot + '/explanation.webp', alt: 'Explaining wave phenomena beside a whiteboard', caption: 'Discussing standing waves, wavelengths and electromagnetic radiation.' }
      },
      {
        title: 'From stars to neutron stars',
        paragraphs: [
          'With the basics of light in place, we discussed how stars evolve and how their masses help determine their final states: white dwarfs, neutron stars or black holes.',
          'We then moved to the question motivating our research: could old neutron stars, which would otherwise be very cold and faint, be detectable if reheated? I introduced the possibility of heating through dark matter capture and how telescopes such as JWST can probe these objects through their thermal emission.'
        ],
        image: { src: imageRoot + '/whiteboard.webp', alt: 'Presenter beside a whiteboard covered in physics diagrams', caption: 'Connecting familiar physics to stellar evolution and compact objects.' }
      },
      {
        title: 'A room full of coin-toss generators',
        paragraphs: [
          'To finish, I gave everyone a sheet of paper and asked them to write down either H or T at random, representing heads or tails. Each participant became part of a human coin-toss generator.',
          'The combined outcome was close to 50–50. It was a fun way to introduce the idea of statistical distributions and how collective behaviour can differ from individual choices. A balanced count alone does not demonstrate that the choices were independent or random.'
        ]
      }
    ],
    closing: 'What I enjoyed about this session was the opportunity to share not just the results of our work but the process of asking questions and finding answers. From two glasses of liquid to neutron stars, the aim was to make the physics something the audience could participate in.'
  }
];

// Optional photographs are rendered only after the originals are added to public/.
export function hasOutreachImage(image) {
  return Boolean(image && existsSync(join(process.cwd(), 'public', image.src.replace(/^\\/+/, ''))));
}
