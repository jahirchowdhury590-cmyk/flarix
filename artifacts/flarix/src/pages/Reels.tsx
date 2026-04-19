import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockReels, formatCount } from "@/lib/mockData";

function ReelItem({ reel, isActive }: { reel: any; isActive: boolean }) {
  const [liked, setLiked] = useState(reel.isLiked);
  const [likesCount, setLikesCount] = useState(reel.likesCount);
  const [muted, setMuted] = useState(true);
  const [saved, setSaved] = useState(false);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) videoRef.current.pause();
      else videoRef.current.play();
      setPlaying(!playing);
    }
  };

  return (
    <div className="relative w-full h-screen max-h-screen flex-shrink-0 snap-start bg-black flex items-center justify-center overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        src={reel.videoUrl}
        className="w-full h-full object-cover"
        loop
        muted={muted}
        autoPlay={isActive}
        playsInline
        onClick={togglePlay}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

      {/* Play/pause overlay */}
      <AnimatePresence>
        {!playing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Play size={28} className="text-white ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom creator info */}
      <div className="absolute bottom-20 left-4 right-16 space-y-2">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${reel.user.username}`}>
            <div className="story-ring-unseen cursor-pointer">
              <img src={reel.user.avatar || ""} alt={reel.user.name} className="w-10 h-10 rounded-full object-cover" />
            </div>
          </Link>
          <div>
            <p className="text-white font-semibold text-sm">{reel.user.name}</p>
            <p className="text-white/70 text-xs">@{reel.user.username}</p>
          </div>
          <button className="border border-white text-white text-xs font-semibold px-3 py-1 rounded-full">
            Follow
          </button>
        </div>

        {reel.caption && (
          <p className="text-white text-sm leading-relaxed max-w-[280px]">{reel.caption}</p>
        )}

        <div className="flex gap-2 flex-wrap">
          {reel.hashtags.map((tag: string) => (
            <span key={tag} className="text-xs text-primary font-medium">#{tag}</span>
          ))}
        </div>

        <div className="flex items-center gap-1 text-white/70 text-xs">
          <span>{formatCount(reel.viewsCount)} views</span>
        </div>
      </div>

      {/* Right action buttons */}
      <div className="absolute right-3 bottom-24 flex flex-col gap-4 items-center">
        <motion.button
          whileTap={{ scale: 1.3 }}
          onClick={() => { setLiked(!liked); setLikesCount(liked ? likesCount - 1 : likesCount + 1); }}
          className="flex flex-col items-center gap-1"
        >
          <div className={`w-10 h-10 flex items-center justify-center ${liked ? "text-red-500" : "text-white"}`}>
            <Heart size={26} className={liked ? "fill-red-500" : ""} />
          </div>
          <span className="text-white text-xs font-medium">{formatCount(likesCount)}</span>
        </motion.button>

        <button className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 flex items-center justify-center text-white">
            <MessageCircle size={26} />
          </div>
          <span className="text-white text-xs">{formatCount(reel.commentsCount)}</span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 flex items-center justify-center text-white">
            <Share2 size={26} />
          </div>
          <span className="text-white text-xs">Share</span>
        </button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setSaved(!saved)}
          className="flex flex-col items-center gap-1"
        >
          <div className={`w-10 h-10 flex items-center justify-center ${saved ? "text-primary" : "text-white"}`}>
            <Bookmark size={26} className={saved ? "fill-primary" : ""} />
          </div>
          <span className="text-white text-xs">Save</span>
        </motion.button>

        <button
          onClick={() => setMuted(!muted)}
          className="w-10 h-10 flex items-center justify-center text-white"
        >
          {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
        </button>
      </div>
    </div>
  );
}

export default function Reels() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <AppLayout>
      <div className="fixed inset-0 lg:left-64 pb-16 lg:pb-0 bg-black overflow-hidden">
        <div
          ref={containerRef}
          className="w-full h-full overflow-y-scroll snap-y snap-mandatory"
          onScroll={(e) => {
            const scrollTop = e.currentTarget.scrollTop;
            const height = e.currentTarget.clientHeight;
            const index = Math.round(scrollTop / height);
            setActiveIndex(index);
          }}
        >
          {mockReels.map((reel, i) => (
            <ReelItem key={reel.id} reel={reel} isActive={i === activeIndex} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
