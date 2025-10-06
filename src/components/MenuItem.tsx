import { motion } from "motion/react";
import { Plus, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  isPopular?: boolean;
}

interface MenuItemProps {
  item: MenuItemData;
  index: number;
  onAddToCart: (item: MenuItemData) => void;
}

export function MenuItem({ item, index, onAddToCart }: MenuItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative h-40 overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {item.isPopular && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Popular
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onAddToCart(item)}
          className="absolute bottom-2 right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white p-2 rounded-full shadow-lg"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="flex-1">{item.name}</h3>
          <div className="flex items-center gap-1 text-yellow-500 text-sm ml-2">
            <Star className="w-4 h-4 fill-current" />
            <span>{item.rating}</span>
          </div>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-orange-600">${item.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
}
