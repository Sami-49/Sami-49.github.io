import { GraduationCap, Plane, Leaf, Waves, Car, Server, Microscope, Bot, type LucideIcon } from 'lucide-react';
import ramPhoto from '../assets/logos/ram.jpg';
import orangePhoto from '../assets/logos/orange.jpg';
import lirisPhoto from '../assets/logos/liris.jpg';
import ffnPhoto from '../assets/logos/ffn.jpg';
import aviomPhoto from '../assets/projects/aaviom.jpg';
import ocpPhoto from '../assets/projects/ocp-solutions-photo.jpg';
import parkiqPhoto from '../assets/projects/parkiq.jpg';
import ragPhoto from '../assets/projects/raag.jpg';

export interface ProjectResult {
  value: string;
  label: string;
}

export interface ProjectNote {
  heading: string;
  items: string[];
}

export type ProjectDiagram = 'aviom' | 'liris' | 'ffn' | 'orange' | 'parkiq' | 'ocp' | 'ram' | 'rag';

export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  type: 'Client' | 'Personal';
  tagline: string;
  description: string;
  context: string;
  notes?: ProjectNote[];
  diagram?: ProjectDiagram;
  stack: string[];
  result?: ProjectResult;
  year?: string;
  liveUrl?: string;
  status: 'live' | 'in-progress' | 'internal';
  icon: LucideIcon;
  accentColor: string;
  gradientFrom: string;
  photo?: string;
  /** True when the photo has a brand logo baked into its bottom-right corner --
   * the legibility scrim then leans left instead of darkening the whole bottom band. */
  preserveLogoCorner?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'ocp-solutions',
    number: '01',
    name: 'OCP Solutions Academy',
    category: 'Digital Learning',
    type: 'Client',
    tagline: 'Where OCP’s workforce learns, powered by a chatbot that actually answers.',
    description:
      'Intelligent Moodle-based digital learning platform with RAG chatbot architecture.',
    context:
      'Architecting a digital learning platform for OCP’s internal training ecosystem, starting from a comparative study of existing LMS solutions before settling on a Moodle-centered target architecture. The build is augmented with a Retrieval-Augmented Generation chatbot so learners can ask questions in natural language and get an answer grounded in the actual course material, instead of digging through menus and PDFs.',
    diagram: 'ocp',
    stack: ['Moodle', 'RAG', 'Chatbot'],
    year: '2026 -- Present',
    status: 'in-progress',
    icon: GraduationCap,
    accentColor: '#1D9E75',
    gradientFrom: '#0B3A2A',
    photo: ocpPhoto,
    preserveLogoCorner: true,
  },
  {
    slug: 'royal-air-maroc',
    number: '02',
    name: 'Royal Air Maroc -- Internal Platform',
    category: 'Full-Stack',
    type: 'Client',
    tagline: 'An internal platform built for speed -- and 50% faster to prove it.',
    description:
      'Full-stack internal digitalization platform (React.js, NestJS, PostgreSQL, Keycloak), deployed on Docker/Kubernetes.',
    context:
      'Designed and shipped RAM’s internal digitalization platform end-to-end: a React, TypeScript and Tailwind frontend backed by a NestJS, PostgreSQL and Redis stack, exposing secured REST and GraphQL APIs authenticated via JWT, OAuth 2.0 and Keycloak with fine-grained RBAC permissions, deployed on Docker and Kubernetes (GKE) through a GitLab CI/CD pipeline.',
    diagram: 'ram',
    notes: [
      {
        heading: 'Where the -50% came from',
        items: [
          'Redis caching in front of the most frequently hit endpoints, cutting redundant database round-trips.',
          'Lazy loading on the frontend so screens only fetch what’s actually visible.',
          'Dynamic pagination on list-heavy views instead of shipping full datasets to the client.',
        ],
      },
    ],
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'GraphQL', 'Keycloak', 'Docker', 'Kubernetes (GKE)', 'GitLab CI/CD'],
    result: { value: '-50%', label: 'API response time, via Redis caching, lazy loading and dynamic pagination' },
    year: '2024',
    status: 'internal',
    icon: Plane,
    accentColor: '#D85A30',
    gradientFrom: '#5C2410',
    photo: ramPhoto,
  },
  {
    slug: 'orange-innovation',
    number: '03',
    name: 'Orange Innovation -- Carbon Footprint Analytics',
    category: 'Data & Visualization',
    type: 'Client',
    tagline: 'Measuring the invisible: the carbon footprint of digital services.',
    description:
      'Carbon impact model following the ADEME / ITU-T L.1410 methodology, applied to Orange Mail.',
    context:
      'Co-authored a research article with Orange’s Véronique Michel on measuring the carbon footprint of digital services, following the ADEME and ITU-T L.1410 "three-tier" methodology -- terminals, network and datacenters. Applied the model to Orange’s Mail service, drawing on its OpenStack virtualization layer, Ceph and NetApp storage, and Cassandra metadata infrastructure, across three analysis depths (screening, simplified, complete) depending on data availability.',
    diagram: 'orange',
    notes: [
      {
        heading: 'Monthly results -- Orange Mail',
        items: [
          'April: 1.963 Bn kgCO2 -- 4.876 Bn emails -- 510.9M active users.',
          'May: 1.917 Bn kgCO2 -- 5.097 Bn emails -- 517.6M active users.',
          'June: 1.904 Bn kgCO2 -- 5.021 Bn emails -- 501.3M active users.',
        ],
      },
      {
        heading: 'What the data showed',
        items: [
          'Emissions stayed remarkably stable (~1.9-1.96 Bn kgCO2/month) even as email volume and active users moved up and down month to month.',
          'That decoupling points to infrastructure efficiency, storage policy and network optimization as bigger levers than raw usage volume.',
        ],
      },
    ],
    stack: ['ADEME', 'ITU-T L.1410', 'OpenStack', 'Ceph', 'NetApp', 'Cassandra'],
    result: { value: '~1.9 Bn kgCO2', label: 'Orange Mail’s footprint per month -- ~5 billion emails, ~510M active users (Apr-Jun)' },
    year: '2025',
    status: 'internal',
    icon: Leaf,
    accentColor: '#EF9F27',
    gradientFrom: '#6B3D08',
    photo: orangePhoto,
  },
  {
    slug: 'ffn',
    number: '04',
    name: 'FFN -- Swim Performance Analysis',
    category: 'Mobile & Video Analysis',
    type: 'Client',
    tagline: 'Every stroke, analyzed -- coaching from your pocket.',
    description: 'SwimRace: a mobile app for swim race video analysis.',
    context:
      'Built "SwimRace", a mobile app for swim race video analysis, with Shreeniketh Arasanipalai Krishnan, Ayeman Bougdira, Haytham Chahbi El Alaoui and Lamyae Tabli, run as weekly Agile sprints with daily meetings and a Jira board. Benchmarked against Coach’s Eye, MySwimPro, Hudl, myDartfish and Kinovea, SwimRace was the only tool in the comparison to combine video capture, annotations, sport-specific calculations, performance reports, swimmer comparison and a swimmer-facing (not just coach-facing) interface. Sami’s own focus was video capture and analysis.',
    diagram: 'ffn',
    notes: [
      {
        heading: 'Team & roles',
        items: [
          'Shreeniketh Arasanipalai Krishnan -- user interface, tutorial.',
          'Ayeman Bougdira -- PDF report generation, app deployment.',
          'Haytham Chahbi El Alaoui -- database, metric calculations.',
          'Lamyae Tabli -- Scrum Master, backlog and swimmer-comparison feature.',
          'Youssef Sami -- video capture and analysis.',
        ],
      },
      {
        heading: 'Challenges',
        items: [
          'Cross-platform development across iOS and Android from a single codebase.',
          'Multi-platform testing to catch device-specific playback and camera quirks.',
          'Managing third-party library dependencies as the video-analysis stack grew.',
          'Keeping the Agile process synchronized across five people with different task loads.',
        ],
      },
      {
        heading: 'Known limitations',
        items: [
          'Measurement precision is bounded by video quality and manual calibration.',
          'Deeper stroke analysis remains complex to automate fully.',
          'No native motion-capture -- everything is derived from standard video.',
        ],
      },
      {
        heading: 'Perspectives',
        items: [
          'Longitudinal tracking and comparison of a swimmer’s performance over time.',
          'Automating analysis further with LangChain-based tooling.',
          'Connecting the app to physical sensors for live data capture.',
        ],
      },
    ],
    stack: ['React', 'React Native', 'Expo', 'Firebase', 'JavaScript'],
    year: '2024',
    status: 'internal',
    icon: Waves,
    accentColor: '#2F8FDB',
    gradientFrom: '#0F3552',
    photo: ffnPhoto,
  },
  {
    slug: 'liris',
    number: '05',
    name: 'LIRIS Lab -- Hydrophobic Surface Imaging',
    category: 'Research',
    type: 'Client',
    tagline: 'Reading water on a microscopic scale.',
    description: 'Image processing research on laser-textured hydrophobic surfaces.',
    context:
      'Contributed to the "3DSurf" research project at LIRIS, a biomimicry study inspired by the lotus leaf’s water-repelling surface, with Imane Bichri and Shreeniketh Arasanipalai Krishnan, supervised by Lamia Derrode, Alexandre Saidi and Stephane Derrode. A surface qualifies as superhydrophobic when its contact angle with a water droplet exceeds 150° and that angle varies by less than 10°. The 2D track -- Sami’s focus -- extracted topological parameters (plot height, contact angles, width and density) from interferometer scans to classify and differentiate laser-textured surfaces against that threshold.',
    diagram: 'liris',
    notes: [
      {
        heading: 'Method',
        items: [
          'Surface data acquired with a Bruker GT-K1 interferometer.',
          'Topological parameters (height, angles, width, density, periodicity, plot count) extracted via image processing and used to classify surface types.',
        ],
      },
      {
        heading: 'Applications of the field',
        items: [
          'Water-resistant coatings for submarines.',
          'Anti-icing hydrophobic paint for aircraft.',
        ],
      },
      {
        heading: 'The team’s complementary 3D track',
        items: ['Mesh reconstruction from STL files, visualized with PyVista and analyzed via per-triangle normal vectors.'],
      },
      {
        heading: 'Outcome',
        items: [
          'The sponsors validated the final results and interface, confirming the computed parameters (height, width, angles, plot-to-plot distances) matched expectations.',
          'The delivered interface handles file import, automatic parameter computation, curve visualization, and 3D reconstruction.',
        ],
      },
    ],
    stack: ['Image Processing', 'Python', 'Interferometry', 'Classification'],
    year: '2024 -- 2025',
    status: 'internal',
    icon: Microscope,
    accentColor: '#378ADD',
    gradientFrom: '#0F2E4A',
    photo: lirisPhoto,
  },
  {
    slug: 'parkiq',
    number: '06',
    name: 'ParkIQ',
    category: 'IoT & Mobile',
    type: 'Personal',
    tagline: 'The city that finds the spot before you do.',
    description: 'Smart parking for Casablanca, combining IoT sensors, a mobile app and a live dashboard.',
    context:
      'A "Learning by Doing" project at Ecole Centrale Casablanca, supervised by Dr. Nadia Ait Labyad and built with Hiba Nokra, Zakaria Limi and Chaimae Sadoune. ParkIQ combines Arduino-driven ultrasonic sensors with LED and display guidance to point drivers to free spots in real time, a mobile app for end users, and a live dashboard letting local authorities adjust pricing with demand.',
    diagram: 'parkiq',
    notes: [
      {
        heading: 'Impact',
        items: [
          'Cuts emissions and traffic caused by drivers circling for parking.',
          'Reduces the noise pollution tied to that search traffic.',
        ],
      },
    ],
    stack: ['IoT', 'Arduino', 'Smart Parking', 'GPS', 'Android'],
    year: '2024',
    status: 'in-progress',
    icon: Car,
    accentColor: '#1FA398',
    gradientFrom: '#0A3D38',
    photo: parkiqPhoto,
  },
  {
    slug: 'aviom',
    number: '07',
    name: 'Aviom -- Backend & UI Overhaul',
    category: 'Full-Stack',
    type: 'Client',
    tagline: 'A backend rebuilt for speed, a frontend rebuilt for people.',
    description: 'A self-service platform provisioning OpenStack virtual machines on demand.',
    context:
      'A digital agency platform built with Abdoulaye Dombia and Abhinay Reddy, orchestrating on-demand OpenStack virtual machines behind a self-service client panel. An NGINX reverse proxy handles routing, SSL termination and load balancing across the backend, panel and showcase site. The panel itself pairs a React + Vite frontend ("aviom-v") with a Node.js/Express backend ("aviom-b") that talks directly to OpenStack’s Nova, Neutron and Keystone APIs to provision, resize and monitor client VMs in real time via Server-Sent Events, with OAuth2-backed sessions and role-based access (admin, standard, premium).',
    diagram: 'aviom',
    notes: [
      {
        heading: 'Beyond the app',
        items: [
          'A companion WordPress storefront (NEVE theme) with a custom PHP pricing plugin ("db-plugin") reading live rates from a MariaDB wp_prices table via a price_row_1 shortcode.',
          'A dynamic pricing engine that computes cost from consumed resources and bills through PayPal and GoCardless.',
          'Everything containerized with Docker and version-controlled through GitLab CI/CD.',
        ],
      },
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MariaDB', 'Docker', 'JWT', 'OpenStack', 'KVM/QEMU', 'GitLab CI/CD'],
    year: '2025',
    status: 'internal',
    icon: Server,
    accentColor: '#7F77DD',
    gradientFrom: '#2E2A63',
    photo: aviomPhoto,
    preserveLogoCorner: true,
  },
  {
    slug: 'rag-document-intelligence',
    number: '08',
    name: 'RAG Document Intelligence',
    category: 'AI & NLP',
    type: 'Personal',
    tagline: 'Ask your PDFs anything. They actually answer.',
    description: 'A retrieval-augmented pipeline that turns PDFs into a queryable knowledge base.',
    context:
      'A personal exploration of Retrieval-Augmented Generation, built to solve a concrete problem: querying and summarizing scientific articles without reading them end to end. PDFs are ingested and split into overlapping chunks, embedded with HuggingFace models and indexed for semantic search; at query time, the top-k most relevant passages are retrieved, filtered by similarity, and handed to an LLM to reconstruct a grounded, source-backed answer instead of a hallucinated one.',
    diagram: 'rag',
    notes: [
      {
        heading: 'Modular architecture',
        items: [
          'A retriever module handling chunking, embeddings and similarity search.',
          'An LLM wrapper abstracting the model backend.',
          'A QA layer orchestrating retrieval + generation, with adjustable parameters (chunk size, top-k, similarity threshold).',
        ],
      },
    ],
    stack: ['RAG', 'Embeddings', 'HuggingFace', 'Vector Search', 'LLM'],
    status: 'in-progress',
    icon: Bot,
    accentColor: '#6C5CE7',
    gradientFrom: '#1E1B4B',
    photo: ragPhoto,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
