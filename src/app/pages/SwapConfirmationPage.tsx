import { motion } from "motion/react";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function SwapConfirmationPage() {
  const [generatedOTP, setGeneratedOTP] = useState<string | null>(null);
  const [enteredOTP, setEnteredOTP] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateOTP = () => {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOTP(otp);
  };

  const handleVerifyOTP = () => {
    if (enteredOTP === generatedOTP) {
      setIsVerified(true);
    } else {
      alert("Incorrect OTP. Please try again.");
    }
  };

  const copyToClipboard = () => {
    if (generatedOTP) {
      // Try using the Clipboard API first
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(generatedOTP)
          .then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          })
          .catch(() => {
            // Fallback to textarea method
            fallbackCopyToClipboard(generatedOTP);
          });
      } else {
        // Use fallback method if Clipboard API is not available
        fallbackCopyToClipboard(generatedOTP);
      }
    }
  };

  const fallbackCopyToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Fallback: Unable to copy', err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-2xl mx-auto px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Confirm Swap</h1>
          <p className="text-gray-600">
            Both users must verify the swap to complete the exchange
          </p>
        </motion.div>

        {/* Swap Item Info */}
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
              <p className="text-sm text-gray-500 mt-1">20 coins will be deducted</p>
            </div>
          </div>
        </motion.div>

        {!isVerified ? (
          <>
            {/* Step 1: Generate OTP */}
            {!generatedOTP ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-black/5"
              >
                <h2 className="text-2xl font-bold mb-4 text-center">Step 1: Generate OTP</h2>
                <p className="text-gray-600 mb-6 text-center">
                  Press the button below to generate a 4-digit verification code. Share this code with your swap partner.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={generateOTP}
                  className="w-full py-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Confirm Swap & Generate OTP
                </motion.button>
              </motion.div>
            ) : (
              <>
                {/* OTP Display */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-2xl p-8 shadow-lg mb-6 border border-[#2E7D32]/20"
                >
                  <h2 className="text-2xl font-bold mb-4 text-center text-[#2E7D32]">Your OTP Code</h2>
                  <p className="text-gray-700 mb-6 text-center">
                    Share this code with your swap partner to verify the exchange
                  </p>
                  <div className="bg-white rounded-xl p-6 mb-4">
                    <div className="text-6xl font-bold text-center text-[#2E7D32] tracking-[0.3em] mb-4">
                      {generatedOTP}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={copyToClipboard}
                      className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-green-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Code
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Step 2: Enter Partner's OTP */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-black/5"
                >
                  <h2 className="text-2xl font-bold mb-4 text-center">Step 2: Enter Partner's OTP</h2>
                  <p className="text-gray-600 mb-6 text-center">
                    Ask your swap partner for their OTP code and enter it below to verify the swap
                  </p>
                  <input
                    type="text"
                    maxLength={4}
                    value={enteredOTP}
                    onChange={(e) => setEnteredOTP(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 4-digit OTP"
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl text-center text-3xl font-bold tracking-[0.3em] mb-6 focus:border-[#2E7D32] focus:outline-none transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleVerifyOTP}
                    disabled={enteredOTP.length !== 4}
                    className={`w-full py-4 rounded-xl font-semibold shadow-lg transition-all ${
                      enteredOTP.length === 4
                        ? "bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white hover:shadow-xl"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Verify Swap
                  </motion.button>
                </motion.div>
              </>
            )}
          </>
        ) : (
          /* Success State */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-2xl p-12 shadow-2xl border border-[#2E7D32]/20 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 bg-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4 text-[#2E7D32]">Swap Completed!</h2>
            <p className="text-gray-700 mb-2">
              Your swap has been successfully verified.
            </p>
            <p className="text-sm text-gray-600 mb-8">
              20 coins have been deducted from your account.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/marketplace"}
              className="px-8 py-3 bg-white text-[#2E7D32] rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Return to Marketplace
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
