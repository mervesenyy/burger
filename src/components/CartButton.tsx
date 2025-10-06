import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

interface CartButtonProps {
  itemCount: number;
  onClick: () => void;
}

export function CartButton({ itemCount, onClick }: CartButtonProps) {
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-24 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-full shadow-2xl z-50"
    >
      <ShoppingCart className="w-6 h-6" />
      {itemCount > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 bg-yellow-400 text-black w-7 h-7 rounded-full flex items-center justify-center"
        >
          {itemCount}
        </motion.div>
      )}
    </motion.button>
  );
}
