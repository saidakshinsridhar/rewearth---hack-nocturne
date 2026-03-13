import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { HelpCircle, Ruler, Camera, Repeat, Check, X, Clock, MapPin, CheckCircle, Coins, ShoppingCart } from "lucide-react";
import { api, type MessageType } from "../../services/api";

// Message type to human-readable text mapping
const MESSAGE_TYPE_MAPPING: Record<string, string> = {
  ASK_CONDITION: "What is the condition of this item?",
  ASK_SIZE: "Can you confirm the exact size?",
  ASK_MORE_PHOTOS: "Could you share more photos of the item?",
  OFFER_SWAP: "I would like to swap for this item.",
  ACCEPT_SWAP: "I accept this swap request.",
  REJECT_SWAP: "Sorry, I cannot swap this item.",
  PROPOSE_TIME: "Let's meet at the proposed time.",
  PROPOSE_LOCATION: "Let's meet at this location.",
  CONFIRM_MEETING: "Meeting confirmed.",
  READY_TO_SWAP: "I am ready to complete the swap.",
  NOT_ELIGIBLE_SWAP: "You currently do not have enough coins to perform a swap.",
};

const conversations = [
  {
    id: 1,
    username: "vintage_vibes",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    lastMessage: "Would love to swap!",
    time: "2m ago",
  },
  {
    id: 2,
    username: "eco_stylist",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    lastMessage: "Is this still available?",
    time: "1h ago",
  },
  {
    id: 3,
    username: "thrift_queen",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    lastMessage: "Thanks! Let's coordinate.",
    time: "3h ago",
  },
];

const messageActions = [
  { id: "ASK_CONDITION", label: "Ask Condition", icon: HelpCircle, color: "#2E7D32" },
  { id: "ASK_SIZE", label: "Ask Size", icon: Ruler, color: "#2E7D32" },
  { id: "ASK_MORE_PHOTOS", label: "Ask More Photos", icon: Camera, color: "#2E7D32" },
  { id: "OFFER_SWAP", label: "Offer Swap", icon: Repeat, color: "#2E7D32", requiresCoins: true },
  { id: "ACCEPT_SWAP", label: "Accept Swap", icon: Check, color: "#1B5E20", requiresCoins: true },
  { id: "REJECT_SWAP", label: "Reject Swap", icon: X, color: "#d32f2f" },
  { id: "PROPOSE_TIME", label: "Propose Time", icon: Clock, color: "#2E7D32" },
  { id: "PROPOSE_LOCATION", label: "Propose Location", icon: MapPin, color: "#2E7D32" },
  { id: "CONFIRM_MEETING", label: "Confirm Meeting", icon: CheckCircle, color: "#1B5E20" },
  { id: "READY_TO_SWAP", label: "Ready to Swap", icon: CheckCircle, color: "#1B5E20" },
];

const messages = [
  {
    id: 1,
    sender: "vintage_vibes",
    type: "ASK_CONDITION",
    text: MESSAGE_TYPE_MAPPING.ASK_CONDITION,
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "you",
    type: "ASK_SIZE",
    text: MESSAGE_TYPE_MAPPING.ASK_SIZE,
    time: "10:32 AM",
  },
];

const SWAP_COST = 20; // Cost per user for a swap

export function MessagingPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [chatMessages, setChatMessages] = useState(messages);
  const [userCoins, setUserCoins] = useState(80); // Mock user coin balance
  const [showInsufficientCoinsModal, setShowInsufficientCoinsModal] = useState(false);
  const [currentSwapId, setCurrentSwapId] = useState<number | null>(null);
  const [currentUserId] = useState(1); // Mock current user ID

  // Load messages from backend when swap is selected
  useEffect(() => {
    if (currentSwapId) {
      loadSwapMessages(currentSwapId);
    }
  }, [currentSwapId]);

  const loadSwapMessages = async (swapId: number) => {
    try {
      const messages = await api.getSwapMessages(swapId);
      const formattedMessages = messages.map((msg) => ({
        id: msg.id,
        sender: msg.sender_id === currentUserId ? "you" : selectedConversation.username,
        type: msg.message_type,
        text: msg.rendered_text,
        time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }));
      setChatMessages(formattedMessages);
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  const checkSwapEligibility = () => {
    return userCoins >= SWAP_COST;
  };

  const handleMessageAction = async (action: any) => {
    // Check if action requires coins
    if (action.requiresCoins && !checkSwapEligibility()) {
      // Show insufficient coins message
      const insufficientCoinsMessage = {
        id: chatMessages.length + 1,
        sender: "system",
        type: "NOT_ELIGIBLE_SWAP",
        text: MESSAGE_TYPE_MAPPING.NOT_ELIGIBLE_SWAP,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages([...chatMessages, insufficientCoinsMessage]);
      setShowInsufficientCoinsModal(true);
      return;
    }

    // Send message to backend if swap exists
    if (currentSwapId) {
      try {
        const response = await api.sendMessage({
          swap_id: currentSwapId,
          sender_id: currentUserId,
          message_type: action.id as MessageType,
        });

        const newMessage = {
          id: response.id,
          sender: "you",
          type: response.message_type,
          text: response.rendered_text,
          time: new Date(response.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setChatMessages([...chatMessages, newMessage]);

        // If ACCEPT_SWAP was sent, reload messages to see if coins were deducted
        if (action.id === "ACCEPT_SWAP") {
          setTimeout(() => loadSwapMessages(currentSwapId), 500);
        }
      } catch (error: any) {
        console.error("Failed to send message:", error);
        // Show error message
        alert(error.message || "Failed to send message");
      }
    } else {
      // Fallback to local state if no swap ID
      const humanReadableText = MESSAGE_TYPE_MAPPING[action.id] || action.label;
      const newMessage = {
        id: chatMessages.length + 1,
        sender: "you",
        type: action.id,
        text: humanReadableText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages([...chatMessages, newMessage]);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <div className="max-w-[1440px] mx-auto px-8 h-[calc(100vh-5rem)]">
        <div className="grid lg:grid-cols-[320px_1fr] gap-6 h-full">
          {/* Left Sidebar - Conversations */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-200 overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold">Swap Negotiations</h2>
              
              {/* User Coins Display */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9]"
              >
                <Coins className="w-4 h-4 text-[#2E7D32]" />
                <span className="font-bold text-[#2E7D32] text-sm">Your Coins: {userCoins}</span>
              </motion.div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 cursor-pointer border-b border-gray-100 transition-colors ${
                    selectedConversation.id === conversation.id ? "bg-[#E8F5E9]" : "hover:bg-[#E8F5E9]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={conversation.avatar}
                        alt={conversation.username}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#2E7D32] rounded-full border-2 border-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-medium truncate">@{conversation.username}</p>
                        <span className="text-xs text-gray-500">{conversation.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Panel - Structured Chat */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-200 overflow-hidden flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-gray-200 flex items-center gap-3">
              <img
                src={selectedConversation.avatar}
                alt={selectedConversation.username}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold">@{selectedConversation.username}</h3>
                <p className="text-sm text-[#2E7D32]">Active now</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.sender === "you" ? "justify-end" : 
                    message.sender === "system" ? "justify-center" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] ${
                      message.sender === "you"
                        ? "bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white"
                        : message.sender === "system"
                        ? "bg-red-100 text-red-800 border border-red-300"
                        : "bg-gray-100 text-gray-900"
                    } px-4 py-3 rounded-2xl`}
                  >
                    <p>{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "you" ? "text-white/70" : 
                        message.sender === "system" ? "text-red-600" : "text-gray-500"
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Structured Message Buttons */}
            <div className="p-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4 text-center">Select an action to continue the swap negotiation</p>
              <div className="grid grid-cols-3 gap-2">
                {messageActions.map((action) => {
                  const Icon = action.icon;
                  const isDisabled = action.requiresCoins && !checkSwapEligibility();
                  return (
                    <motion.button
                      key={action.id}
                      whileHover={!isDisabled ? { scale: 1.05, y: -2 } : {}}
                      whileTap={!isDisabled ? { scale: 0.95 } : {}}
                      onClick={() => handleMessageAction(action)}
                      disabled={isDisabled}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                        isDisabled 
                          ? "border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed" 
                          : "border-gray-200 hover:border-[#2E7D32] hover:bg-[#E8F5E9]"
                      }`}
                      style={{ borderColor: isDisabled ? "#e5e7eb" : `${action.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: isDisabled ? "#9ca3af" : action.color }} />
                      <span className={`text-xs text-center font-medium ${isDisabled ? "text-gray-400" : "text-gray-700"}`}>
                        {action.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Insufficient Coins Modal */}
      {showInsufficientCoinsModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowInsufficientCoinsModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coins className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Insufficient Coins</h3>
              <p className="text-gray-600 mb-6">
                You need at least <span className="font-bold text-[#2E7D32]">{SWAP_COST} coins</span> to perform a swap.
                <br />
                You currently have <span className="font-bold">{userCoins} coins</span>.
              </p>
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 px-6 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Buy Coins
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowInsufficientCoinsModal(false)}
                  className="w-full py-3 px-6 bg-gray-100 text-gray-700 rounded-xl font-medium"
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}