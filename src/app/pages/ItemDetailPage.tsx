import { motion } from "motion/react";
import { Link, useParams } from "react-router";
import { Repeat, ChevronLeft, User, Coins } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

const mockItem = {
  id: 1,
  title: "Vintage Denim Jacket",
  description: "Classic vintage denim jacket in excellent condition. Perfect for layering and adds a retro touch to any outfit. Well-maintained with minimal wear.",
  category: "Outerwear",
  size: "M",
  condition: "Excellent",
  images: [
    "https://images.unsplash.com/photo-1524275539700-cf51138f679b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  ],
  seller: {
    username: "fashionista_22",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    bio: "Sustainable fashion enthusiast | Thrift lover",
  },
};

const moreItems = [
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600247354058-a55b0f6fb720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Plaid Flannel Shirt",
    size: "L",
    username: "fashionista_22"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1655252205431-5d0ef316837b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Summer Dress",
    size: "S",
    username: "fashionista_22"
  },
];

export function ItemDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1440px] mx-auto px-8 py-12">
        {/* Back Button */}
        <Link to="/marketplace">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-600 mb-8 hover:text-[#2E7D32] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Marketplace
          </motion.button>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gray-100 shadow-2xl">
              <img
                src={mockItem.images[0]}
                alt={mockItem.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-4xl font-bold mb-4">{mockItem.title}</h1>
              <p className="text-gray-600 leading-relaxed">{mockItem.description}</p>
            </div>

            {/* Item Info */}
            <div className="space-y-4">
              <InfoRow label="Category" value={mockItem.category} />
              <InfoRow label="Size" value={mockItem.size} />
              <InfoRow label="Condition" value={mockItem.condition} />
              
              {/* Swap Cost */}
              <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border border-[#2E7D32]/20">
                <span className="text-gray-700 font-medium">Swap Cost</span>
                <div className="flex items-center gap-2">
                  <Coins className="w-5 h-5 text-[#2E7D32]" />
                  <span className="font-bold text-[#2E7D32] text-lg">20 Coins</span>
                </div>
              </div>
            </div>

            {/* Seller Info */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg"
            >
              <h3 className="font-medium mb-4">Owner</h3>
              <div className="flex items-center gap-4">
                <img
                  src={mockItem.seller.avatar}
                  alt={mockItem.seller.username}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium">@{mockItem.seller.username}</p>
                  <p className="text-sm text-gray-600">{mockItem.seller.bio}</p>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <div className="space-y-3">
              <Link to="/swap-scheduling">
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(46, 125, 50, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-medium flex items-center justify-center gap-2 shadow-lg shadow-[#2E7D32]/30"
                >
                  <Repeat className="w-5 h-5" />
                  Request Swap
                </motion.button>
              </Link>
              <Link to={`/profile/${mockItem.seller.username}`}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-white border-2 border-[#2E7D32] text-[#2E7D32] rounded-full font-medium flex items-center justify-center gap-2 hover:bg-[#2E7D32]/5 transition-colors"
                >
                  <User className="w-5 h-5" />
                  View Profile
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* More from Seller */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8">More from this seller</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {moreItems.map((item, index) => (
              <ProductCard key={item.id} item={item} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center p-4 rounded-xl bg-white/60 backdrop-blur-xl border border-gray-200">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}