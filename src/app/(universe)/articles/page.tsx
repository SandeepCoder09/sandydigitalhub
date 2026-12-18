import type { Metadata } from 'next';
import { UniverseArticleDirectory } from '@/components/universe/UniverseArticleDirectory';

export const metadata: Metadata = {
  title: 'Journal & Field Notes',
  description: 'Original, readable field notes on web development, HTML, CSS, JavaScript, and building digital experiences.',
};

export default function ArticlesPage() {
  return <UniverseArticleDirectory />;
}
