import type { Metadata } from 'next';
import { PortfolioExperience } from '@/modules/sandy-coder-portfolio/PortfolioExperience';
export const metadata: Metadata = { title: 'SANDY CODER Portfolio', description: 'Sandeep’s developer portfolio, featured projects, frontend skills, and creative technology work.' };
export default function PortfolioPage(){ return <PortfolioExperience/>; }
