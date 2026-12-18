import type { Metadata } from 'next';
import { UniverseProjectDirectory } from '@/components/universe/UniverseProjectDirectory';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Browse selected software projects and digital experiences from Sandy Digital Hub.',
};

export default function ProjectsPage() {
  return <UniverseProjectDirectory />;
}
