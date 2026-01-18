import { InstituteCategory, CATEGORY_LABELS, CATEGORY_ICONS } from '@/types/database';
import { GraduationCap } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: InstituteCategory | 'all';
  onSelectCategory: (category: InstituteCategory | 'all') => void;
}

const categories: (InstituteCategory | 'all')[] = [
  'all',
  'jee_neet',
  'upsc',
  'coding',
  'languages',
  'ca_cs',
];

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`category-pill flex items-center gap-2 whitespace-nowrap ${
            selectedCategory === category
              ? 'category-pill-active'
              : 'category-pill-inactive'
          }`}
        >
          {category === 'all' ? (
            <GraduationCap className="h-4 w-4" />
          ) : (
            <span>{CATEGORY_ICONS[category]}</span>
          )}
          {category === 'all' ? 'All' : CATEGORY_LABELS[category]}
        </button>
      ))}
    </div>
  );
}
