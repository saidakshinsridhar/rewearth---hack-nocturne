import { motion } from "motion/react";
import { Upload, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export function AddItemPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    size: "",
    condition: "",
  });
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate upload
    setTimeout(() => {
      navigate("/marketplace");
    }, 1000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-[#2E7D32] bg-clip-text text-transparent">
            Add to Your Wardrobe
          </h1>
          <p className="text-gray-600 mb-12">Upload items to your Digital Wardrobe</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <motion.div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              whileHover={{ scale: 1.01 }}
              className={`relative p-12 rounded-3xl border-2 border-dashed transition-all ${
                dragActive
                  ? "border-[#2E7D32] bg-[#2E7D32]/5"
                  : "border-gray-300 bg-white/80 backdrop-blur-xl"
              }`}
            >
              {uploadedImage ? (
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-12 h-12 rounded-full bg-[#2E7D32] flex items-center justify-center shadow-lg"
                  >
                    <Check className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-medium mb-2">Drag and drop your image here</p>
                  <p className="text-sm text-gray-500">or click to browse files</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const file = e.target.files[0];
                    const reader = new FileReader();
                    reader.onload = () => {
                      setUploadedImage(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </motion.div>

            {/* Form Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                label="Title"
                value={formData.title}
                onChange={(value) => setFormData({ ...formData, title: value })}
                placeholder="Vintage Denim Jacket"
              />
              <FormField
                label="Category"
                value={formData.category}
                onChange={(value) => setFormData({ ...formData, category: value })}
                placeholder="Outerwear"
                select
                options={["Tops", "Bottoms", "Outerwear", "Dresses", "Accessories"]}
              />
              <FormField
                label="Size"
                value={formData.size}
                onChange={(value) => setFormData({ ...formData, size: value })}
                placeholder="M"
                select
                options={["XS", "S", "M", "L", "XL", "XXL"]}
              />
              <FormField
                label="Condition"
                value={formData.condition}
                onChange={(value) => setFormData({ ...formData, condition: value })}
                placeholder="Excellent"
                select
                options={["Like New", "Excellent", "Good", "Fair"]}
              />
            </div>

            <FormField
              label="Description"
              value={formData.description}
              onChange={(value) => setFormData({ ...formData, description: value })}
              placeholder="Tell us about this item..."
              multiline
            />

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(46, 125, 50, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-medium shadow-lg shadow-[#2E7D32]/30"
            >
              Upload Item
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  select?: boolean;
  options?: string[];
}

function FormField({ label, value, onChange, placeholder, multiline, select, options }: FormFieldProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={multiline ? "md:col-span-2" : ""}
    >
      <label className="block mb-2 font-medium text-gray-700">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all resize-none"
        />
      ) : select ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
        >
          <option value="">{placeholder}</option>
          {options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
        />
      )}
    </motion.div>
  );
}