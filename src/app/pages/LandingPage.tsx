import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Upload, Search, Repeat, MapPin } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

const featuredItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1524275539700-cf51138f679b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Vintage Denim Jacket",
    size: "M",
    username: "fashionista_22"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600247354058-a55b0f6fb720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Plaid Flannel Shirt",
    size: "L",
    username: "thrift_queen"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1655252205431-5d0ef316837b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Pastel Summer Dress",
    size: "S",
    username: "eco_stylist"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    title: "Floral Kimono",
    size: "M",
    username: "vintage_vibes"
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-[#2E7D32] to-gray-900 bg-clip-text text-transparent"
            >
              Swap Fashion. Save Money. Reduce Waste.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-12"
            >
              Exchange clothes with other users instead of buying new ones.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-4"
            >
              <Link to="/marketplace">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(46, 125, 50, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-medium flex items-center gap-2 shadow-lg shadow-[#2E7D32]/30"
                >
                  Explore Marketplace
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/wardrobe/add-item">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white border-2 border-[#2E7D32] text-[#2E7D32] rounded-full font-medium shadow-lg hover:bg-[#2E7D32]/5"
                >
                  Build Your Digital Wardrobe
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-20 h-20 rounded-full backdrop-blur-xl"
          style={{
            background: "linear-gradient(135deg, rgba(46, 125, 50, 0.2) 0%, rgba(27, 94, 32, 0.2) 100%)"
          }}
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute bottom-40 left-32 w-32 h-32 rounded-full backdrop-blur-xl"
          style={{
            background: "linear-gradient(135deg, rgba(46, 125, 50, 0.1) 0%, rgba(27, 94, 32, 0.1) 100%)"
          }}
        />
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-[1440px] mx-auto px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16"
          >
            How It Works
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              icon={<Upload className="w-8 h-8" />}
              step="1"
              title="Upload clothes"
              description="Add items to your digital wardrobe"
              delay={0.2}
            />
            <StepCard
              icon={<Search className="w-8 h-8" />}
              step="2"
              title="Browse marketplace"
              description="Discover pre-loved clothing"
              delay={0.4}
            />
            <StepCard
              icon={<Repeat className="w-8 h-8" />}
              step="3"
              title="Negotiate swap"
              description="Request and accept swaps"
              delay={0.6}
            />
            <StepCard
              icon={<MapPin className="w-8 h-8" />}
              step="4"
              title="Meet and exchange"
              description="Complete the swap in person"
              delay={0.8}
            />
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16"
          >
            Featured Items
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, index) => (
              <ProductCard key={item.id} item={item} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200">
        <div className="max-w-[1440px] mx-auto px-8 flex justify-center gap-8 text-gray-600">
          <a href="#" className="hover:text-[#2E7D32] transition-colors">About</a>
          <a href="#" className="hover:text-[#2E7D32] transition-colors">Contact</a>
          <a href="#" className="hover:text-[#2E7D32] transition-colors">Privacy</a>
        </div>
      </footer>
    </div>
  );
}

function StepCard({ icon, step, title, description, delay }: { icon: React.ReactNode; step: string; title: string; description: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-shadow backdrop-blur-xl border border-black/5"
    >
      <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] flex items-center justify-center text-white font-bold shadow-lg">
        {step}
      </div>
      <div className="text-[#2E7D32] mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}