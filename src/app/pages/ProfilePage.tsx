import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { Coins } from "lucide-react";

const mockProfile = {
  username: "fashionista_22",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  bio: "Sustainable fashion enthusiast | Vintage lover | Building a circular wardrobe 🌿",
  coins: 80,
};

const wardrobeItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1524275539700-cf51138f679b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Vintage Denim Jacket",
    size: "M",
    condition: "Excellent",
    username: "fashionista_22"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600247354058-a55b0f6fb720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Plaid Flannel Shirt",
    size: "L",
    condition: "Good",
    username: "fashionista_22"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1655252205431-5d0ef316837b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Pastel Summer Dress",
    size: "S",
    condition: "Like New",
    username: "fashionista_22"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Floral Kimono",
    size: "M",
    condition: "Excellent",
    username: "fashionista_22"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1545007805-a44ee83438fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Rainbow Sweater",
    size: "L",
    condition: "Good",
    username: "fashionista_22"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1629426958003-35a5583b2977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Boho Dress",
    size: "M",
    condition: "Excellent",
    username: "fashionista_22"
  },
];

export function ProfilePage() {
  const { username } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1440px] mx-auto px-8 py-12">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative inline-block mb-6"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img
                src={mockProfile.avatar}
                alt={mockProfile.username}
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-4"
              style={{
                borderColor: "transparent",
                borderTopColor: "#2ECC71",
                borderRightColor: "#27AE60"
              }}
            />
          </motion.div>

          {/* Username & Bio */}
          <h1 className="text-3xl font-bold mb-3">@{mockProfile.username}</h1>
          <p className="text-gray-600 mb-6">{mockProfile.bio}</p>

          {/* Coins Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] mb-8"
          >
            <Coins className="w-5 h-5 text-[#2E7D32]" />
            <span className="font-bold text-[#2E7D32] text-lg">Coins: {mockProfile.coins}</span>
          </motion.div>
        </motion.div>

        {/* Digital Wardrobe Grid - Instagram Style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Digital Wardrobe</h2>
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {wardrobeItems.map((item, index) => (
              <WardrobeGridItem key={item.id} item={item} delay={index * 0.05} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function WardrobeGridItem({ item, delay }: { item: any; delay: number }) {
  return (
    <Link to={`/item/${item.id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay }}
        whileHover={{ scale: 1.05, zIndex: 10 }}
        className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 shadow-md hover:shadow-2xl transition-shadow cursor-pointer"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4"
        >
          <p className="text-white font-semibold text-sm">{item.title}</p>
          <p className="text-white/80 text-xs">{item.size} • {item.condition}</p>
        </motion.div>
      </motion.div>
    </Link>
  );
}