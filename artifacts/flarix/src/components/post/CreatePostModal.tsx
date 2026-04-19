import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Image, Video, Type, MapPin, Users, ChevronDown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface CreatePostModalProps {
  onClose: () => void;
}

export function CreatePostModal({ onClose }: CreatePostModalProps) {
  const { user } = useAuth();
  const [caption, setCaption] = useState("");
  const [audience, setAudience] = useState("public");
  const [postType, setPostType] = useState<"photo" | "video" | "text">("photo");

  const handleSubmit = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25 }}
          className="bg-card border border-border rounded-2xl w-full max-w-lg overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold">Create Post</h2>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
              <X size={20} />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* User */}
            <div className="flex items-center gap-3">
              <div className="story-ring-unseen">
                <img src={user?.avatar || ""} alt={user?.name} className="w-10 h-10 rounded-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-sm">{user?.name}</p>
                <button className="flex items-center gap-1 text-xs bg-muted px-2 py-0.5 rounded-full text-foreground">
                  <span className="capitalize">{audience}</span>
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Post type tabs */}
            <div className="flex gap-2">
              {(["photo", "video", "text"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setPostType(type)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    postType === type ? "gradient-primary text-white" : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {type === "photo" && <Image size={14} />}
                  {type === "video" && <Video size={14} />}
                  {type === "text" && <Type size={14} />}
                  <span className="capitalize">{type}</span>
                </button>
              ))}
            </div>

            {/* Upload area */}
            {postType !== "text" && (
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                {postType === "photo" ? <Image size={32} className="mx-auto text-muted-foreground mb-2" /> : <Video size={32} className="mx-auto text-muted-foreground mb-2" />}
                <p className="text-sm text-muted-foreground">
                  Click to upload {postType === "photo" ? "photos" : "video"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {postType === "photo" ? "PNG, JPG up to 10MB each" : "MP4 up to 60 seconds"}
                </p>
              </div>
            )}

            {/* Caption */}
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption... Use #hashtags and @mentions"
              rows={3}
              className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
            />

            {/* Location */}
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <MapPin size={16} />
              Add location
            </button>
          </div>

          {/* Footer */}
          <div className="flex gap-2 p-4 border-t border-border">
            <button onClick={onClose} className="flex-1 border border-border text-foreground font-medium py-2 rounded-xl hover:bg-muted transition-colors">
              Cancel
            </button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              className="flex-1 gradient-primary text-white font-semibold py-2 rounded-xl"
            >
              Share Post
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
