import aviomPhoto from '../assets/logos/aviom.png';
import ocpPhoto from '../assets/logos/ocp-solutions.png';
import eccPhoto from '../assets/logos/ecc.jpg';
import eclPhoto from '../assets/logos/ecl.jpg';
import ramPhoto from '../assets/logos/ram.jpg';
import lirisPhoto from '../assets/logos/liris.jpg';
import ffnPhoto from '../assets/logos/ffn.jpg';
import orangePhoto from '../assets/logos/orange.jpg';

export interface Milestone {
  year: string;
  title: string;
  description: string;
  tags?: string[];
  photo?: string;
  imageZoom?: number;
  accentColor?: string;
}

export const milestones: Milestone[] = [
  {
    year: '2022',
    title: 'Started at Ecole Centrale Casablanca',
    description: 'Began the engineering program: AI, optimization, complex systems, IoT, cybersecurity.',
    tags: ['AI', 'Optimization', 'IoT', 'Cybersecurity'],
    photo: eccPhoto,
    imageZoom: 100,
  },
  {
    year: '2024',
    title: 'Aviom',
    description: 'Backend automation (Node.js, Keycloak), frontend rebuilt in React + Tailwind.',
    tags: ['Node.js', 'Keycloak', 'React', 'Tailwind'],
    photo: aviomPhoto,
    imageZoom: 102,
    accentColor: '#7F77DD',
  },
  {
    year: '2024',
    title: 'Royal Air Maroc',
    description: 'Full-stack internal platform (React, NestJS, PostgreSQL, Keycloak), deployed on Docker/Kubernetes.',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Docker'],
    photo: ramPhoto,
    imageZoom: 94,
    accentColor: '#D85A30',
  },
  {
    year: '2024',
    title: 'LIRIS Lab, Lyon',
    description: 'Image processing research on laser-textured hydrophobic surfaces.',
    tags: ['Image Processing', 'Research', 'Python'],
    photo: lirisPhoto,
    imageZoom: 100,
    accentColor: '#378ADD',
  },
  {
    year: '2024',
    title: 'French Swimming Federation',
    description: 'Mobile app for swim race video analysis.',
    tags: ['React Native', 'Node.js', 'Video Analysis'],
    photo: ffnPhoto,
    imageZoom: 108,
  },
  {
    year: '2024-2025',
    title: 'Digital Lab, Ecole Centrale Lyon',
    description: 'Web platforms, Big Data, Deep Learning, data visualization, image processing.',
    tags: ['Big Data', 'Deep Learning', 'Data Viz'],
    photo: eclPhoto,
    imageZoom: 100,
    accentColor: '#A32D2D',
  },
  {
    year: '2025',
    title: 'Orange Innovation',
    description: 'Carbon footprint modeling (ADEME/ARCEP methodology), Power BI dashboards, Python automation.',
    tags: ['Power BI', 'Python', 'ADEME/ARCEP'],
    photo: orangePhoto,
    imageZoom: 102,
    accentColor: '#EF9F27',
  },
  {
    year: '2026',
    title: 'OCP Solutions',
    description: 'Architecting a Moodle-based digital learning platform with a RAG chatbot.',
    tags: ['Moodle', 'RAG', 'Chatbot'],
    photo: ocpPhoto,
    imageZoom: 102,
    accentColor: '#1D9E75',
  },
];
