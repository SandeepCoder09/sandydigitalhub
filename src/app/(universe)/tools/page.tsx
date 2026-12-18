import type { Metadata } from 'next';
import { ToolsDirectory } from '@/components/universe/ToolsDirectory';

export const metadata: Metadata = {
  title: 'Digital Toolbox',
  description: 'Explore functional browser utilities for images, photos, documents, writing, passwords, and more.',
};

export default function ToolsPage() {
  return <ToolsDirectory />;
}
