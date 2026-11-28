import type { Metadata } from 'next';
import { getCategory } from '../../../data/offerings';
import CategoryPageShell from '../../../components/offerings/CategoryPageShell';

const category = getCategory('consulting')!;

export const metadata: Metadata = {
  title: `${category.name} | Project Excellence | Myrtle Solutions`,
  description: category.description,
};

export default function ConsultingPage() {
  return <CategoryPageShell slug="consulting" />;
}
