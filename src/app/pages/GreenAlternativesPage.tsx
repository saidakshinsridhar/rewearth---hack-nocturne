import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const sustainableBrands = [
  {
    id: 1,
    name: "Patagonia",
    description: "Outdoor clothing company committed to environmental activism and sustainable materials.",
    logo: "🌲",
    website: "https://www.patagonia.com"
  },
  {
    id: 2,
    name: "Reformation",
    description: "Fashion-forward sustainable clothing with transparent supply chain practices.",
    logo: "🌿",
    website: "https://www.thereformation.com"
  },
  {
    id: 3,
    name: "Everlane",
    description: "Radical transparency in pricing and ethical manufacturing processes.",
    logo: "♻️",
    website: "https://www.everlane.com"
  },
  {
    id: 4,
    name: "Allbirds",
    description: "Sustainable footwear made from natural materials like merino wool and eucalyptus.",
    logo: "🌱",
    website: "https://www.allbirds.com"
  },
  {
    id: 5,
    name: "Veja",
    description: "Eco-friendly sneakers made with organic cotton and wild rubber from the Amazon.",
    logo: "🌍",
    website: "https://www.veja-store.com"
  },
  {
    id: 6,
    name: "Girlfriend Collective",
    description: "Activewear made from recycled fishing nets and water bottles.",
    logo: "🌊",
    website: "https://www.girlfriend.com"
  },
  {
    id: 7,
    name: "Pact",
    description: "Organic cotton basics that are fair trade certified and affordable.",
    logo: "🌾",
    website: "https://wearpact.com"
  },
  {
    id: 8,
    name: "Tentree",
    description: "For every purchase, ten trees are planted. Sustainable materials and ethical production.",
    logo: "🌳",
    website: "https://www.tentree.com"
  },
];

export function GreenAlternativesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1440px] mx-auto px-8 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] bg-clip-text text-transparent">
            Featured Sustainable Brands
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover eco-friendly fashion brands committed to sustainability, ethical production, and reducing environmental impact.
          </p>
        </motion.div>

        {/* Brand Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sustainableBrands.map((brand, index) => (
            <BrandCard key={brand.id} brand={brand} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface Brand {
  id: number;
  name: string;
  description: string;
  logo: string;
  website: string;
}

function BrandCard({ brand, delay }: { brand: Brand; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-black/5 backdrop-blur-xl"
    >
      {/* Brand Logo */}
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center text-4xl mb-6">
        {brand.logo}
      </div>

      {/* Brand Name */}
      <h3 className="text-2xl font-bold mb-3 text-gray-900">{brand.name}</h3>

      {/* Description */}
      <p className="text-gray-600 mb-6 min-h-[80px]">{brand.description}</p>

      {/* Visit Website Button */}
      <motion.a
        href={brand.website}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-medium shadow-md hover:shadow-lg transition-shadow"
      >
        Visit Website
        <ExternalLink className="w-4 h-4" />
      </motion.a>
    </motion.div>
  );
}
