import { motion } from "motion/react";
import { Beef, Salad, Coffee, IceCream } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface CategoryNavProps {
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function CategoryNav({ selectedCategory, onCategoryChange }: CategoryNavProps) {
  const categories: Category[] = [
    { id: "all", name: "All", icon: <Beef className="w-5 h-5" /> },
    { id: "burgers", name: "Burgers", icon: <Beef className="w-5 h-5" /> },
    { id: "sides", name: "Sides", icon: <Salad className="w-5 h-5" /> },
    { id: "drinks", name: "Drinks", icon: <Coffee className="w-5 h-5" /> },
    { id: "desserts", name: "Desserts", icon: <IceCream className="w-5 h-5" /> },
  ];

  return (
    <div className="px-4 py-4 overflow-x-auto">
      <div className="flex gap-3">
        {categories.map((category, index) => {
          const isSelected = selectedCategory === category.id;
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.icon}
              <span>{category.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
