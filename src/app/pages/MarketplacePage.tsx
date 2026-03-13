import { motion } from "motion/react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { useState } from "react";

const marketplaceItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1524275539700-cf51138f679b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Vintage Denim Jacket",
    size: "M",
    condition: "Excellent",
    category: "Outerwear",
    username: "fashionista_22"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600247354058-a55b0f6fb720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Plaid Flannel Shirt",
    size: "L",
    condition: "Good",
    category: "Tops",
    username: "thrift_queen"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1655252205431-5d0ef316837b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Pastel Summer Dress",
    size: "S",
    condition: "Like New",
    category: "Dresses",
    username: "eco_stylist"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Floral Kimono",
    size: "M",
    condition: "Excellent",
    category: "Outerwear",
    username: "vintage_vibes"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1719552979950-f35958f97ebe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Colorful Wardrobe Collection",
    size: "Various",
    condition: "Excellent",
    category: "Various",
    username: "closet_curator"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1629426958003-35a5583b2977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Boho Chic Dresses",
    size: "M",
    condition: "Good",
    category: "Dresses",
    username: "bohemian_style"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1545007805-a44ee83438fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Rainbow Sweater Set",
    size: "L",
    condition: "Like New",
    category: "Tops",
    username: "knit_lover"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1760124056977-36d8b8c12275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Minimalist Basics",
    size: "S",
    condition: "Excellent",
    category: "Basics",
    username: "minimal_mode"
  },
];

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Basics"];
  const sizes = ["All", "XS", "S", "M", "L", "XL"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1440px] mx-auto px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-[#2E7D32] bg-clip-text text-transparent">
            Marketplace
          </h1>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-2xl"
          >
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for clothes, styles, or sellers..."
              className="w-full pl-14 pr-6 py-4 rounded-full bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
            />
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 space-y-4"
          >
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <FilterChip
                    key={category}
                    active={selectedCategory === category || (category === "All" && !selectedCategory)}
                    onClick={() => setSelectedCategory(category === "All" ? null : category)}
                  >
                    {category}
                  </FilterChip>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
              <div className="flex gap-2 flex-wrap">
                {sizes.map((size) => (
                  <FilterChip
                    key={size}
                    active={selectedSize === size || (size === "All" && !selectedSize)}
                    onClick={() => setSelectedSize(size === "All" ? null : size)}
                  >
                    {size}
                  </FilterChip>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketplaceItems.map((item, index) => (
            <ProductCard key={item.id} item={item} delay={index * 0.05} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterChip({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-4 py-2 rounded-full border transition-all ${
        active
          ? "bg-[#2E7D32] text-white border-[#2E7D32] shadow-md"
          : "bg-white border-gray-200 text-gray-700 hover:border-[#2E7D32]/50"
      }`}
    >
      {children}
    </motion.button>
  );
}