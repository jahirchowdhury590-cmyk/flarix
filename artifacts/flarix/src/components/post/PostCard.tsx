import { useState, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, MapPin } from "lucide-react";
import { formatCount, timeAgo } from "@/lib/mockData";

interface PostCardProps {
  post: any;
  onComment?: (postId: string) => void;
}

export function PostCard({ post, onComment }: PostCardProps) {
  const [liked, setLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [saved, setSaved] = useState(post.isSaved);
  const [showHeart, setShowHeart] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isFollowing, setIsFollowing] = useState(post.user.isFollowing);

  const handleLike = useCallback(() => {
    setLiked((prev: boolean) => {
      const next = !prev;
      setLikesCount((c: number) => next ? c + 1 : c - 1);
      return next;
    });
  }, []);

  const handleDoubleTap = useCallback(() => {
    if (!liked) {
      setLiked(true);
      setLikesCount((c: number) => c + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 700);
  }, [liked]);

  const caption = post.caption || "";
  const isLong = caption.length > 120;
  const displayCaption = isLong && !expanded ? caption.slice(0, 120) + "..." : caption;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${post.user.username}`}>
            <div className="story-ring-unseen cursor-pointer">
              <img
                src={post.user.avatar}
                alt={post.user.name}
                className="w-9 h-9 rounded-full object-cover"
              />
            </div>
          </Link>
          <div>
            <div className="flex items-center gap-1">
              <Link href={`/profile/${post.user.username}`}>
                <span className="font-semibold text-sm hover:text-primary transition-colors cursor-pointer">
                  {post.user.name}
                </span>
              </Link>
              {post.user.isVerified && (
                <span className="w-3.5 h-3.5 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-[8px] font-bold">✓</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {post.location && (
                <>
                  <MapPin size={10} />
                  <span>{post.location}</span>
                  <span>·</span>
                </>
              )}
              <span>{timeAgo(post.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isFollowing && (
            <button
              onClick={() => setIsFollowing(true)}
              className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Follow
            </button>
          )}
          <button className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Media */}
      {post.media.length > 0 && (
        <div className="relative" onDoubleClick={handleDoubleTap}>
          <img
            src={post.media[currentMediaIndex]?.url}
            alt={`Post by ${post.user.name}`}
            className="w-full aspect-square object-cover"
          />
          {/* Double-tap heart */}
          <AnimatePresence>
            {showHeart && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 1.5, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <Heart size={80} className="text-white fill-white drop-shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
          {/* Carousel indicators */}
          {post.media.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {post.media.map((_: any, i: number) => (
                <button
                  key={i}
                  onClick={() => setCurrentMediaIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentMediaIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 1.3 }}
              onClick={handleLike}
              className={`transition-colors ${liked ? "text-red-500" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Heart size={22} className={liked ? "fill-red-500" : ""} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => onComment?.(post.id)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <MessageCircle size={22} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Share2 size={22} />
            </motion.button>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setSaved((s: boolean) => !s)}
            className={`transition-colors ${saved ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Bookmark size={22} className={saved ? "fill-primary" : ""} />
          </motion.button>
        </div>

        {/* Likes count */}
        <p className="text-sm font-semibold mb-1">{formatCount(likesCount)} likes</p>

        {/* Caption */}
        {caption && (
          <p className="text-sm">
            <Link href={`/profile/${post.user.username}`}>
              <span className="font-semibold cursor-pointer hover:text-primary transition-colors">{post.user.name} </span>
            </Link>
            <span className="text-foreground/90">{displayCaption}</span>
            {isLong && !expanded && (
              <button onClick={() => setExpanded(true)} className="text-muted-foreground ml-1 hover:text-foreground text-xs">
                more
              </button>
            )}
          </p>
        )}

        {/* Hashtags */}
        {post.hashtags.length > 0 && (
          <p className="text-sm text-primary mt-1">
            {post.hashtags.map((tag: string) => `#${tag}`).join(" ")}
          </p>
        )}

        {/* Comments preview */}
        {post.commentsCount > 0 && (
          <button
            onClick={() => onComment?.(post.id)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors mt-1"
          >
            View all {formatCount(post.commentsCount)} comments
          </button>
        )}
      </div>
    </motion.article>
  );
}
