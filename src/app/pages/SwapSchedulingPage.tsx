import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, MapPin, Check } from "lucide-react";

export function SwapSchedulingPage() {
  const navigate = useNavigate();
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const suggestedTimes = [
    "Today at 3:00 PM",
    "Tomorrow at 10:00 AM",
    "Tomorrow at 2:00 PM",
    "This Saturday at 1:00 PM",
  ];

  const suggestedLocations = [
    "Central Park - Main Entrance",
    "Downtown Coffee Shop",
    "City Mall - Food Court",
    "University Campus - Library",
  ];

  const handleConfirmMeeting = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      navigate("/swap-confirmation");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-3xl mx-auto px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Schedule Swap Meeting</h1>
            <p className="text-gray-600">
              Coordinate a time and place to exchange items with your swap partner
            </p>
          </div>

          {/* Swap Item Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg mb-8 border border-black/5"
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center">
                <span className="text-3xl">👕</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Vintage Denim Jacket</h3>
                <p className="text-gray-600">Swapping with @fashionista_22</p>
              </div>
            </div>
          </motion.div>

          {/* Propose Meeting Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg mb-6 border border-black/5"
          >
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-[#2E7D32]" />
              <h2 className="text-2xl font-bold">Propose Meeting Time</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {suggestedTimes.map((time) => (
                <motion.button
                  key={time}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTime(time)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedTime === time
                      ? "border-[#2E7D32] bg-[#E8F5E9] text-[#2E7D32]"
                      : "border-gray-200 hover:border-[#2E7D32]/50"
                  }`}
                >
                  {time}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Propose Meeting Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-black/5"
          >
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-[#2E7D32]" />
              <h2 className="text-2xl font-bold">Propose Meeting Location</h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {suggestedLocations.map((location) => (
                <motion.button
                  key={location}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedLocation(location)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedLocation === location
                      ? "border-[#2E7D32] bg-[#E8F5E9] text-[#2E7D32]"
                      : "border-gray-200 hover:border-[#2E7D32]/50"
                  }`}
                >
                  {location}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Meeting Summary & Confirm */}
          {selectedTime && selectedLocation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-2xl p-8 shadow-lg border border-[#2E7D32]/20"
            >
              <h3 className="text-xl font-bold mb-4 text-[#2E7D32]">Meeting Details</h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#2E7D32]" />
                  <span className="text-gray-900">{selectedTime}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#2E7D32]" />
                  <span className="text-gray-900">{selectedLocation}</span>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleConfirmMeeting}
                disabled={isConfirmed}
                className={`w-full py-4 rounded-xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2 ${
                  isConfirmed
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white hover:shadow-xl"
                }`}
              >
                {isConfirmed ? (
                  <>
                    <Check className="w-5 h-5" />
                    Meeting Confirmed
                  </>
                ) : (
                  "Confirm Meeting"
                )}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
