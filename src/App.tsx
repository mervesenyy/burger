import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HeroSection } from "./components/HeroSection";
import { CategoryNav } from "./components/CategoryNav";
import { MenuItem, MenuItemData } from "./components/MenuItem";
import { CartButton } from "./components/CartButton";
import { BottomNav } from "./components/BottomNav";
import { MapPin, Bell } from "lucide-react";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("home");
  const [cartItems, setCartItems] = useState<MenuItemData[]>([]);

  const menuItems: MenuItemData[] = [
    {
      id: "1",
      name: "Classic Beef Burger",
      description: "Juicy beef patty with lettuce, tomato, and our special sauce",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1676300187485-8bd01a71d755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwY2xvc2V8ZW58MXx8fHwxNzU5NzY4Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.8,
      category: "burgers",
      isPopular: true,
    },
    {
      id: "2",
      name: "Crispy Chicken Burger",
      description: "Crispy fried chicken with coleslaw and spicy mayo",
      price: 11.99,
      image: "https://images.unsplash.com/photo-1637710847214-f91d99669e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnVyZ2VyfGVufDF8fHx8MTc1OTcxMDc1Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.7,
      category: "burgers",
      isPopular: true,
    },
    {
      id: "3",
      name: "Double Stack Burger",
      description: "Two beef patties, double cheese, bacon, and caramelized onions",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1722125680299-783f98369451?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NTk3NjgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.9,
      category: "burgers",
      isPopular: true,
    },
    {
      id: "4",
      name: "Loaded Fries",
      description: "Crispy fries topped with cheese sauce, bacon bits, and green onions",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlzcHklMjBmcmllc3xlbnwxfHx8fDE3NTk3NjgzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.6,
      category: "sides",
    },
    {
      id: "5",
      name: "Classic Milkshake",
      description: "Thick and creamy vanilla milkshake topped with whipped cream",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1534449369274-82e4ad08bf35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrc2hha2UlMjBkcmlua3xlbnwxfHx8fDE3NTk3MTA3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.5,
      category: "drinks",
    },
    {
      id: "6",
      name: "BBQ Bacon Burger",
      description: "Smoky BBQ sauce, crispy bacon, cheddar cheese, and onion rings",
      price: 13.99,
      image: "https://images.unsplash.com/photo-1676300187485-8bd01a71d755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwY2xvc2V8ZW58MXx8fHwxNzU5NzY4Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.7,
      category: "burgers",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const handleAddToCart = (item: MenuItemData) => {
    setCartItems([...cartItems, item]);
  };

  const handleCartClick = () => {
    alert(`You have ${cartItems.length} item(s) in your cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center"
            >
              <span className="text-white text-xl">🍔</span>
            </motion.div>
            <div>
              <h1 className="text-lg">Humberge</h1>
              <div className="flex items-center gap-1 text-gray-600 text-xs">
                <MapPin className="w-3 h-3" />
                <span>Downtown, 15 mins</span>
              </div>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-gray-100 rounded-full"
          >
            <Bell className="w-5 h-5 text-gray-700" />
          </motion.button>
        </div>
      </div>

      {/* Hero Section */}
      <HeroSection
        title="Double Stack Special"
        subtitle="Get 20% off on all double burgers today!"
        imageUrl="https://images.unsplash.com/photo-1722125680299-783f98369451?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NTk3NjgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
      />

      {/* Category Navigation */}
      <CategoryNav
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Menu Items Grid */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2>
            {selectedCategory === "all"
              ? "Popular Items"
              : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </h2>
          <span className="text-gray-600 text-sm">{filteredItems.length} items</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 gap-4"
          >
            {filteredItems.map((item, index) => (
              <MenuItem
                key={item.id}
                item={item}
                index={index}
                onAddToCart={handleAddToCart}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Cart Button */}
      <CartButton itemCount={cartItems.length} onClick={handleCartClick} />

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
