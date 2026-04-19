import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockStories, timeAgo } from "@/lib/mockData";

interface StoryViewerProps {
  storyGroup: any;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function StoryViewer({ storyGroup, onClose, onNext, onPrev }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const story = storyGroup.stories[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      <div className="relative w-full max-w-sm h-full max-h-screen">
        {/* Progress bars */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
          {storyGroup.stories.map((_: any, i: number) => (
            <div key={i} className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: i < currentIndex ? "100%" : i === currentIndex ? "0%" : "0%" }}
                animate={{ width: i < currentIndex ? "100%" : i === currentIndex ? "100%" : "0%" }}
                transition={i === currentIndex ? { duration: 5, ease: "linear" } : { duration: 0 }}
                onAnimationComplete={() => {
                  if (i === currentIndex && currentIndex < storyGroup.stories.length - 1) {
                    setCurrentIndex(i + 1);
                  } else if (i === currentIndex) {
                    onNext();
                  }
                }}
              />
            </div>
          ))}
        </div>

        {/* User info */}
        <div className="absolute top-10 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <img
              src={storyGroup.user.avatar || ""}
              alt={storyGroup.user.name}
              className="w-8 h-8 rounded-full object-cover border-2 border-white"
            />
            <div>
              <p className="text-white text-sm font-semibold">{storyGroup.user.name}</p>
              <p className="text-white/70 text-xs">{timeAgo(story.createdAt)}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white p-1">
            <X size={20} />
          </button>
        </div>

        {/* Story content */}
        <div className="w-full h-full" style={{ background: story.bgColor || "#000" }}>
          {story.mediaUrl && (
            <img src={story.mediaUrl} alt="" className="w-full h-full object-cover" />
          )}
          {story.textContent && !story.mediaUrl && (
            <div className="w-full h-full flex items-center justify-center p-8">
              <p className="text-white text-2xl font-bold text-center">{story.textContent}</p>
            </div>
          )}
        </div>

        {/* Nav overlay */}
        <button
          onClick={() => currentIndex > 0 ? setCurrentIndex(currentIndex - 1) : onPrev()}
          className="absolute left-0 top-0 bottom-0 w-1/2 z-10"
        />
        <button
          onClick={() => currentIndex < storyGroup.stories.length - 1 ? setCurrentIndex(currentIndex + 1) : onNext()}
          className="absolute right-0 top-0 bottom-0 w-1/2 z-10"
        />
      </div>
    </motion.div>
  );
}

export function StoriesBar() {
  const { user } = useAuth();
  const [viewingIndex, setViewingIndex] = useState<number | null>(null);

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {/* Your story */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group">
          <div className="relative">
            <div className="story-ring-seen">
              <img
                src={user?.avatar || ""}
                alt="Your story"
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 gradient-primary rounded-full flex items-center justify-center border-2 border-background">
              <Plus size={10} className="text-white" />
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Your story</span>
        </div>

        {/* Other stories */}
        {mockStories.map((group, i) => (
          <motion.div
            key={group.user.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewingIndex(i)}
            className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer"
          >
            <div className={group.hasUnviewed ? "story-ring-unseen" : "story-ring-seen"}>
              <img
                src={group.user.avatar || ""}
                alt={group.user.name}
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
            <span className="text-xs text-muted-foreground truncate max-w-[64px] text-center">
              {group.user.name.split(" ")[0]}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Story Viewer */}
      <AnimatePresence>
        {viewingIndex !== null && (
          <StoryViewer
            storyGroup={mockStories[viewingIndex]}
            onClose={() => setViewingIndex(null)}
            onNext={() => viewingIndex < mockStories.length - 1 ? setViewingIndex(viewingIndex + 1) : setViewingIndex(null)}
            onPrev={() => viewingIndex > 0 ? setViewingIndex(viewingIndex - 1) : null}
          />
        )}
      </AnimatePresence>
    </>
  );
}
