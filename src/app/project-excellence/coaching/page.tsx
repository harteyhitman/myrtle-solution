import type { Metadata } from 'next';
import { getCategory } from '../../../data/offerings';
import CategoryPageShell from '../../../components/offerings/CategoryPageShell';

const category = getCategory('coaching')!;

export const metadata: Metadata = {
  title: `${category.name} | Project Excellence | Myrtle Solutions`,
  description: category.description,
};

export default function CoachingPage() {
  return <CategoryPageShell slug="coaching" />;
}
