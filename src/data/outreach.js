import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const outreach = [

  // =====================================================
  // 1. CHOCOLATE, LIGHT, AND NEUTRON STARS
  // =====================================================

  {
    slug: 'chocolate-light-and-neutron-stars',

    title: 'Chocolate, Light, and Neutron Stars',

    category: 'Public Talk · Interactive Demonstrations',

    description:
      'An interactive journey from glowing tonic water and melted chocolate to stellar evolution and the detection of neutron stars.',

    tags: [
      'Astrophysics',
      'Optics',
      'Neutron Stars',
      'Science Communication'
    ],

    featuredImage: {
      src: '/images/outreach/neutron-star-talk/talk.webp',
      alt: 'Interactive public science talk',
      caption:
        'An interactive discussion on light and neutron stars.'
    },

    intro:
      'How do we learn about objects that we cannot physically reach? How much information can light carry? In this interactive talk, I introduced the audience to my research with Prof. Nirmal Raj on the detection of old, reheated neutron stars. Rather than beginning directly with our research, I wanted to build an understanding of the underlying physics through simple experiments, discussions, and everyday objects.',

    sections: [

      {
        title: 'What Can Light Tell Us?',

        paragraphs: [
          'I began the session with two glasses containing seemingly identical transparent liquids. One contained ordinary water, while the other contained Schweppes tonic water, which contains quinine.',

          'When illuminated with ultraviolet light, the tonic water fluoresced blue, revealing a striking difference between the two liquids.',

          'This simple demonstration introduced one of the most fundamental ideas in astronomy: light can reveal information about the physical and chemical properties of matter that might otherwise remain hidden.'
        ],

        image: {
          src: '/images/outreach/neutron-star-talk/fluorescence.webp',
          alt: 'Blue fluorescence of quinine in tonic water',
          caption:
            'Fluorescence of quinine under ultraviolet illumination.'
        }
      },

      {
        title: 'Measuring the Speed of Light with Chocolate',

        paragraphs: [
          'Can we measure one of the most fundamental constants in physics using a bar of chocolate?',

          'Using a microwave oven and chocolate, we explored the formation of standing electromagnetic waves, including nodes, antinodes, and wavelengths.',

          'The separation between adjacent melted regions of the chocolate corresponds approximately to half the wavelength of the microwave radiation. By combining this measurement with the operating frequency of the microwave oven, we estimated the speed of light using the relation c = λf.',

          'The objective was to demonstrate that even fundamental physical constants can be explored using simple experiments and everyday objects.'
        ],

        image: {
          src: '/images/outreach/neutron-star-talk/explanation.webp',
          alt: 'Explaining electromagnetic waves on a whiteboard',
          caption:
            'Exploring standing waves, wavelengths, and electromagnetic radiation.'
        }
      },

      {
        title: 'The Life and Death of Stars',

        paragraphs: [
          'Having developed an understanding of light and its interaction with matter, we moved on to the stars themselves.',

          'We discussed how stars evolve, how they generate energy, and how their masses help determine their ultimate fate. This led to an introduction to compact objects, including white dwarfs, neutron stars, and black holes.',

          'Rather than simply presenting the different stages of stellar evolution, the aim was to understand the physical processes responsible for these remarkable objects.'
        ],

        image: {
          src: '/images/outreach/neutron-star-talk/whiteboard.webp',
          alt: 'Discussion of stellar evolution and astrophysics',
          caption:
            'Connecting fundamental physics with stellar evolution and compact objects.'
        }
      },

      {
        title: 'Detecting Old Neutron Stars',

        paragraphs: [
          'With the necessary physical background established, we moved towards the research problem that motivated this talk.',

          'Neutron stars gradually cool as they age, making sufficiently old neutron stars extremely difficult to detect through their thermal emission. However, certain physical mechanisms, including dark matter capture, could potentially reheat these objects.',

          'In our research, carried out with Prof. Nirmal Raj and published in Physical Review D as an Editors’ Suggestion, we investigated the prospects of detecting such neutron stars using current and next-generation telescopes.',

          'I discussed how the thermal radiation emitted by neutron stars could provide valuable information about their temperatures and potentially reveal the physical mechanisms responsible for their heating.',

          'This brought us back to the experiment with the two glasses: understanding an object through the information carried by light.'
        ]
      },

      {
        title: 'Turning the Audience into a Random Toss Generator',

        paragraphs: [
          'Towards the end of the session, I conducted a small experiment involving everyone in the audience.',

          'Each participant was given a piece of paper and asked to randomly write either H or T, representing heads or tails. In this way, the entire audience collectively became a human coin-toss generator.',

          'Interestingly, the resulting distribution was close to 50–50. The experiment provided an interactive introduction to probability, statistical distributions, and collective behaviour.',

          'A natural question arising from this experiment is whether obtaining approximately equal numbers of heads and tails necessarily implies randomness. A balanced distribution alone is not sufficient to establish randomness or independence.'
        ]
      }

    ],

    closing:
      'The objective of this session was not simply to present the results of our research, but to take the audience through some of the physical ideas that make such research possible. From glowing tonic water and melted chocolate to stellar evolution, neutron stars, and probability, the talk was an attempt to connect everyday experiences with fundamental questions in astrophysics. I believe science communication becomes particularly meaningful when people are encouraged to participate in the process of understanding science rather than simply listening to its conclusions.'
  },


  // =====================================================
  // 2. SUN GAZING AT IISc
  // =====================================================

  {
    slug: 'sun-gazing-at-iisc',

    title: 'Our Nearest Star: Sun Gazing at IISc',

    category: 'Astronomy Outreach · Solar Observation',

    description:
      'A hands-on solar observation session at the Indian Institute of Science, exploring our nearest star through a telescope.',

    tags: [
      'Astronomy',
      'Solar Observation',
      'Telescopes',
      'IISc Astronomy Club'
    ],

    featuredImage: {
      src: '/images/outreach/sun-gazing/group.webp',
      alt: 'Participants gathered around a telescope at IISc',
      caption:
        'A solar observation session in front of the IISc Main Building.'
    },

    intro:
      'Astronomy does not always require dark skies or late-night observing sessions. Our nearest star, the Sun, provides a fascinating opportunity to explore astrophysics during the day. As part of my involvement with the IISc Astronomy Club, I participated in a hands-on solar observation session on campus.',

    sections: [

      {
        title: 'Exploring Our Nearest Star',

        paragraphs: [
          'The Sun provides a unique opportunity to study a star from relatively close proximity.',

          'Solar observations allow us to connect familiar astronomical concepts with a real astrophysical object, encouraging curiosity about the structure, activity, and evolution of stars.',

          'The session brought together participants interested in astronomy, providing an opportunity to explore observational techniques and interact with astronomical equipment.'
        ],

        image: {
          src: '/images/outreach/sun-gazing/iisc-campus.webp',
          alt: 'Solar observation session at the IISc Main Building',
          caption:
            'Bringing observational astronomy to the IISc campus.'
        }
      },

      {
        title: 'Hands-on Experience with Telescopes',

        paragraphs: [
          'An important aspect of astronomy outreach is allowing participants to become active observers rather than passive listeners.',

          'Working with a Dobsonian-mounted reflecting telescope offered an opportunity to explore telescope optics, pointing, focusing, and the practical aspects of astronomical observations.',

          'Solar observation also highlights the importance of observational safety. A purpose-designed solar filter must be securely fitted over the front aperture of the telescope before direct solar observation. Looking at the Sun through an unprotected telescope can cause permanent eye damage.'
        ],

        image: {
          src: '/images/outreach/sun-gazing/telescope.webp',
          alt: 'Working with a Dobsonian-mounted reflecting telescope',
          caption:
            'Hands-on experience with astronomical instruments.'
        }
      },

      {
        title: 'Making Astronomy Accessible',

        paragraphs: [
          'Activities like these provide a bridge between theoretical astrophysics and direct observational experience.',

          'A telescope, an open space, and a group of curious people can create an environment where scientific discussions emerge naturally.',

          'Such experiences are an important part of building an astronomy community and encouraging people to explore the universe beyond textbooks and classrooms.'
        ]
      }

    ],

    closing:
      'One of the most rewarding aspects of being involved with the IISc Astronomy Club was the opportunity to share astronomy with others. Through observation sessions, discussions, and hands-on activities, I hope to encourage curiosity and make astronomy more accessible to everyone.'
  },


  // =====================================================
  // 3. GENERAL RELATIVITY LECTURES
  // =====================================================

  {
    slug: 'general-relativity-lectures',

    title: 'Exploring General Relativity',

    category: 'Teaching · Lecture Series',

    description:
      'A series of lectures exploring Einstein’s theory of gravity, the geometry of spacetime, and relativistic orbital dynamics.',

    tags: [
      'General Relativity',
      'Spacetime',
      'Gravitational Physics',
      'Teaching'
    ],

    featuredImage: {
      src: '/images/outreach/gr-lectures/cover.webp',
      alt: 'Explaining general relativity using blackboard derivations',
      caption:
        'Exploring relativistic orbital dynamics through mathematical derivations.'
    },

    galleryUrl:
      'https://photos.app.goo.gl/KNsj9cpiyxhkixVDA',

    intro:
      'General Relativity fundamentally changes our understanding of gravity, replacing the Newtonian description of gravitational forces with a geometric description of spacetime. Through these lectures, I wanted to share my enthusiasm for gravitational physics while helping students develop both mathematical understanding and physical intuition.',

    sections: [

      {
        title: 'From Newtonian Gravity to General Relativity',

        paragraphs: [
          'The motivation behind these lectures was to understand why a new description of gravity was necessary and how geometry provides a framework for describing gravitational phenomena.',

          'The aim was not simply to introduce mathematical equations, but to understand the physical ideas and assumptions behind them.'
        ]
      },

      {
        title: 'Schwarzschild Geometry and Orbital Dynamics',

        paragraphs: [
          'One of the topics explored was the motion of particles in curved spacetime, particularly in Schwarzschild geometry.',

          'Through blackboard derivations, we explored relativistic corrections to orbital motion and their connection to the precession of Mercury’s perihelion.',

          'This provides a beautiful example of how a mathematical theory of gravity leads to measurable physical predictions.'
        ]
      },

      {
        title: 'Learning Through Discussions and Derivations',

        paragraphs: [
          'My approach to these lectures was to combine mathematical derivations with physical explanations, encouraging students to understand the reasoning behind each calculation.',

          'Teaching also creates opportunities for discussion, questioning assumptions, and exploring different ways of approaching a physical problem.'
        ],

        image: {
          src: '/images/outreach/gr-lectures/group.webp',
          alt: 'Group photograph following a general relativity lecture',
          caption:
            'A group photograph from the General Relativity lecture series.'
        }
      }

    ],

    closing:
      'Teaching General Relativity was an opportunity not only to share my interest in gravitational physics but also to deepen my own understanding of the subject. I hope to continue developing educational resources that make advanced physics approachable without compromising its mathematical and conceptual depth.'
  }

];


// =======================================================
// IMAGE EXISTENCE CHECK
// =======================================================

export function hasOutreachImage(image) {

  if (!image?.src) {
    return false;
  }

  const imagePath = join(
    process.cwd(),
    'public',
    image.src.replace(/^[/]+/, '')
  );

  return existsSync(imagePath);
}