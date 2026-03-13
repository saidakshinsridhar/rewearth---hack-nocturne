import { Outlet, Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { Plus, User, LogOut, Coins } from "lucide-react";

export function Layout() {
  const location = useLocation();
  // Mock user coins - in production this would come from auth/database
  const userCoins = 80;

  return (
    <div className="min-h-screen bg-white">
      {/* Glassy Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5 shadow-sm"
      >
        <div className="max-w-[1440px] mx-auto px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] bg-clip-text text-transparent">
                ReWearth
              </span>
            </motion.div>
          </Link>

          {/* Center Navigation */}
          <div className="flex items-center gap-8">
            <NavLink to="/marketplace" active={location.pathname === "/marketplace"}>
              Marketplace
            </NavLink>
            <NavLink to="/green-alternatives" active={location.pathname === "/green-alternatives"}>
              Green Alternatives
            </NavLink>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link to="/wardrobe/add-item">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span className="text-gray-700">Add Item</span>
              </motion.button>
            </Link>
            
            {/* Coins Balance */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F5E9]">
              <Coins className="w-5 h-5 text-[#2E7D32]" />
              <span className="text-[#2E7D32] font-semibold">{userCoins}</span>
            </div>

            <Link to="/profile/you">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-gray-700">Profile</span>
              </motion.button>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-black/5 transition-colors"
            >
              <LogOut className="w-5 h-5 text-gray-700" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Page Content */}
      <Outlet />
    </div>
  );
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link to={to}>
      <motion.div
        whileHover={{ y: -2 }}
        className="relative px-4 py-2"
      >
        <span className={`${active ? "text-[#2ECC71]" : "text-gray-700"} font-medium transition-colors`}>
          {children}
        </span>
        {active && (
          <motion.div
            layoutId="activeNav"
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2ECC71] to-[#27AE60]"
          />
        )}
      </motion.div>
    </Link>
  );
}

function NavButton({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link to={to}>
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 transition-colors"
      >
        {icon}
        <span className="text-gray-700">{children}</span>
      </motion.button>
    </Link>
  );
}