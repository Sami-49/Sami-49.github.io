import ocpBackground from '../assets/project_cards_assets/ocp-solutions.webp';
import ramBackground from '../assets/project_cards_assets/royal-air-maroc.webp';
import orangeBackground from '../assets/project_cards_assets/orange-innovation.webp';
import ffnBackground from '../assets/project_cards_assets/federation-natation.webp';
import parkiqBackground from '../assets/project_cards_assets/parkiq.webp';
import aviomBackground from '../assets/project_cards_assets/aviom.webp';
import ragBackground from '../assets/project_cards_assets/rag-document-intelligence.webp';
import lirisBackground from '../assets/project_cards_assets/liris-lab.webp';

export interface MarqueeLogo {
  name: string;
  role: string;
  mark: string;
  accent: string;
  accent2: string;
  slug: string;
  background: string;
}

export const marqueeLogos: MarqueeLogo[] = [
  { name: 'OCP Solutions', role: 'Digital Learning Platform', mark: 'OCP', accent: '#3DDC97', accent2: '#0C6B4F', slug: 'ocp-solutions', background: ocpBackground },
  { name: 'Royal Air Maroc', role: 'Internal Platform', mark: 'RAM', accent: '#E0313F', accent2: '#7A0F1A', slug: 'royal-air-maroc', background: ramBackground },
  { name: 'Orange Innovation', role: 'Carbon Footprint Analytics', mark: 'ORG', accent: '#FF7900', accent2: '#8A3E00', slug: 'orange-innovation', background: orangeBackground },
  { name: 'Fédération Française de Natation', role: 'Swim Performance App', mark: 'FFN', accent: '#3D8BFF', accent2: '#123A7A', slug: 'ffn', background: ffnBackground },
  { name: 'ParkIQ', role: 'Smart Parking App', mark: 'PIQ', accent: '#6FD8FF', accent2: '#1B5C6E', slug: 'parkiq', background: parkiqBackground },
  { name: 'Aviom', role: 'Backend & UI Overhaul', mark: 'AVM', accent: '#B98CFF', accent2: '#4C2D80', slug: 'aviom', background: aviomBackground },
  { name: 'RAG Document Intelligence', role: 'Retrieval-Augmented Generation', mark: 'RAG', accent: '#6C5CE7', accent2: '#1E1B4B', slug: 'rag-document-intelligence', background: ragBackground },
  { name: 'LIRIS Lab', role: 'Image Processing Research', mark: 'LIR', accent: '#B98CFF', accent2: '#2D1B4E', slug: 'liris', background: lirisBackground },
];
