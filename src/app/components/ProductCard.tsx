import { motion } from "motion/react";
import { Link } from "react-router";
import { Eye, User } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  item: {
    id: number;
    image: string;
    title: string;
    size: string;
    username: string;
    condition?: string;
  };
  delay?: number;
}

export function ProductCard({ item, delay = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-shadow"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Glassy Overlay on Hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent backdrop-blur-sm"
        >
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            <Link to={`/item/${item.id}`} className="flex-1">
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                transition={{ delay: 0.1 }}
                className="w-full px-4 py-2 bg-white/90 backdrop-blur-xl rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-white transition-colors"
              >
                <Eye className="w-4 h-4" />
                View Item
              </motion.button>
            </Link>
            <Link to={`/profile/${item.username}`}>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                transition={{ delay: 0.15 }}
                className="px-4 py-2 bg-white/90 backdrop-blur-xl rounded-full text-sm font-medium hover:bg-white transition-colors"
              >
                <User className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Condition Badge */}
        {item.condition && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-xl rounded-full text-xs font-medium">
            {item.condition}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-1 truncate">{item.title}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="px-2 py-1 bg-gray-100 rounded-full">Size {item.size}</span>
          <span className="text-[#2ECC71]">@{item.username}</span>
        </div>
      </div>
    </motion.div>
  );
}
