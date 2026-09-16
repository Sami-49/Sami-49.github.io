import { Code2, GraduationCap, BrainCircuit, Cloud, BarChart3, type LucideIcon } from 'lucide-react';

export interface Service {
  number: string;
  name: string;
  description: string;
  icon: LucideIcon;
  accentColor: string;
  accentSecondary?: string;
}

export const services: Service[] = [
  {
    number: '01',
    name: 'Full-Stack Development',
    description:
      'Building web and mobile applications end-to-end with React, Node.js, NestJS, and PostgreSQL -- from prototype to production.',
    icon: Code2,
    accentColor: '#8B7CFF',
  },
  {
    number: '02',
    name: 'Digital Learning Platforms',
    description:
      'Designing and architecting Moodle-based LMS platforms, including RAG chatbots and AI-driven features for internal training.',
    icon: GraduationCap,
    accentColor: '#4C8DFF',
  },
  {
    number: '03',
    name: 'Data & AI',
    description:
      'Applying machine learning, NLP, and computer vision to real problems -- from OCR handwriting recognition to legal text classification with BERT.',
    icon: BrainCircuit,
    accentColor: '#22D3EE',
  },
  {
    number: '04',
    name: 'Cloud & DevOps',
    description: 'Deploying scalable applications with Docker, Kubernetes, Azure, and AWS.',
    icon: Cloud,
    accentColor: '#4C8DFF',
    accentSecondary: '#FF9F43',
  },
  {
    number: '05',
    name: 'Data Visualization',
    description:
      'Turning raw data into clear dashboards and reports using Power BI, Streamlit, and Python.',
    icon: BarChart3,
    accentColor: '#C04CFF',
    accentSecondary: '#FF9F43',
  },
];
