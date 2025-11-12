import { Category } from '@/types/product';

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

const categories: Category[] = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books', 'Toys'];

const categoryIcons: Record<Category, string> = {
  All: '🛍️',
  Electronics: '💻',
  Fashion: '👕',
  Home: '🏠',
  Beauty: '💄',
  Sports: '⚽',
  Books: '📚',
  Toys: '🎮'
};

export default function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
            selectedCategory === category
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }`}
        >
          <span>{categoryIcons[category]}</span>
          <span>{category}</span>
        </button>
      ))}
    </div>
  );
}
