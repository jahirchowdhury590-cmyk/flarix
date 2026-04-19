import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const interests = [
  { id: "gaming", label: "Gaming", icon: "🎮" },
  { id: "food", label: "Food", icon: "🍕" },
  { id: "fitness", label: "Fitness", icon: "💪" },
  { id: "music", label: "Music", icon: "🎵" },
  { id: "travel", label: "Travel", icon: "✈️" },
  { id: "art", label: "Art", icon: "🎨" },
  { id: "tech", label: "Tech", icon: "💻" },
  { id: "fashion", label: "Fashion", icon: "👗" },
  { id: "sports", label: "Sports", icon: "⚽" },
  { id: "photography", label: "Photography", icon: "📷" },
  { id: "movies", label: "Movies", icon: "🎬" },
  { id: "books", label: "Books", icon: "📚" },
  { id: "comedy", label: "Comedy", icon: "😂" },
  { id: "business", label: "Business", icon: "📈" },
  { id: "science", label: "Science", icon: "🔬" },
];

export default function InterestSelection() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length >= 3) {
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-2xl font-black gradient-text block mb-2">Flarix</span>
          <h1 className="text-3xl font-bold mb-3">What do you love?</h1>
          <p className="text-muted-foreground">
            Select at least 3 interests to personalize your feed. We'll show you content you actually care about.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-primary/10 text-primary text-sm px-4 py-2 rounded-full">
            {selected.length}/15 selected
            {selected.length >= 3 && <Check size={14} />}
          </div>
        </div>

        {/* Interests grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-8">
          {interests.map((interest, i) => {
            const isSelected = selected.includes(interest.id);
            return (
              <motion.button
                key={interest.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggle(interest.id)}
                className={`relative flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                {isSelected && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 gradient-primary rounded-full flex items-center justify-center">
                    <Check size={10} className="text-white" />
                  </div>
                )}
                <span className="text-2xl">{interest.icon}</span>
                <span className={`text-xs font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
                  {interest.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Continue button */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: selected.length >= 3 ? 1.05 : 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleContinue}
            disabled={selected.length < 3}
            className={`flex items-center gap-2 font-semibold px-10 py-4 rounded-2xl transition-all shadow-lg ${
              selected.length >= 3
                ? "gradient-primary text-white"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            Continue to Flarix
            <ArrowRight size={18} />
          </motion.button>
        </div>

        {selected.length < 3 && (
          <p className="text-center text-sm text-muted-foreground mt-4">
            Select {3 - selected.length} more interest{3 - selected.length !== 1 ? "s" : ""} to continue
          </p>
        )}
      </motion.div>
    </div>
  );
}
