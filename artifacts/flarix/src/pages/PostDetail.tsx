import { useState } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark, Send, MoreHorizontal, MapPin } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockPosts, mockComments, timeAgo, formatCount } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";

export default function PostDetail() {
  const { user } = useAuth();
  const [, params] = useRoute("/post/:id");
  const [, navigate] = useLocation();
  const post = mockPosts.find((p) => p.id === params?.id) || mockPosts[0];

  const [liked, setLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [saved, setSaved] = useState(post.isSaved);
  const [text, setText] = useState("");
  const [comments, setComments] = useState(mockComments);

  const sendComment = () => {
    if (!text.trim()) return;
    const newComment = {
      id: "c_" + Date.now(),
      user: { id: user?.id || "me", username: user?.username || "you", name: user?.name || "You", avatar: user?.avatar || "", isVerified: false, isFollowing: false, followersCount: 0 },
      postId: post.id,
      parentId: null,
      content: text,
      likesCount: 0,
      isLiked: false,
      replies: [],
      isPinned: false,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [...prev, newComment]);
    setText("");
  };

  return (
    <AppLayout>
      <div className="max-w-[1000px] mx-auto px-4 py-6">
        {/* Back */}
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Media */}
          <div className="lg:w-[480px] flex-shrink-0">
            <div className="bg-black rounded-2xl overflow-hidden aspect-square">
              <img
                src={post.media[0]?.url || ""}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex-1 flex flex-col max-h-[600px] bg-card border border-border rounded-2xl overflow-hidden">
            {/* Post header */}
            <div className="flex items-center justify-between p-4 border-b border-border flex-shrink-0">
              <div className="flex items-center gap-3">
                <Link href={`/profile/${post.user.username}`}>
                  <div className="story-ring-unseen cursor-pointer">
                    <img src={post.user.avatar || ""} alt="" className="w-9 h-9 rounded-full object-cover" />
                  </div>
                </Link>
                <div>
                  <div className="flex items-center gap-1">
                    <Link href={`/profile/${post.user.username}`}>
                      <span className="font-semibold text-sm hover:text-primary cursor-pointer">{post.user.name}</span>
                    </Link>
                    {post.user.isVerified && (
                      <span className="w-3.5 h-3.5 rounded-full gradient-primary flex items-center justify-center">
                        <span className="text-white text-[8px]">✓</span>
                      </span>
                    )}
                  </div>
                  {post.location && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={10} />
                      <span>{post.location}</span>
                    </div>
                  )}
                </div>
              </div>
              <button className="text-muted-foreground hover:text-foreground p-1">
                <MoreHorizontal size={18} />
              </button>
            </div>

            {/* Comments */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Caption as first comment */}
              {post.caption && (
                <div className="flex items-start gap-3">
                  <img src={post.user.avatar || ""} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                  <div>
                    <p className="text-sm">
                      <span className="font-semibold">{post.user.name} </span>
                      {post.caption}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{timeAgo(post.createdAt)}</p>
                  </div>
                </div>
              )}

              {/* Comments */}
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-3">
                  <img src={comment.user.avatar || ""} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{comment.user.name} </span>
                      {comment.content}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-xs text-muted-foreground">{timeAgo(comment.createdAt)}</p>
                      <button className="text-xs text-muted-foreground hover:text-foreground">Reply</button>
                      <button className="text-xs text-muted-foreground hover:text-red-500 flex items-center gap-1">
                        <Heart size={10} /> {comment.likesCount > 0 && comment.likesCount}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="border-t border-border p-4 space-y-3 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <motion.button
                    whileTap={{ scale: 1.3 }}
                    onClick={() => { setLiked(!liked); setLikesCount(liked ? likesCount - 1 : likesCount + 1); }}
                    className={liked ? "text-red-500" : "text-muted-foreground hover:text-foreground"}
                  >
                    <Heart size={22} className={liked ? "fill-red-500" : ""} />
                  </motion.button>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MessageCircle size={22} />
                  </button>
                  <button className="text-muted-foreground hover:text-foreground">
                    <Share2 size={22} />
                  </button>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSaved(!saved)}
                  className={saved ? "text-primary" : "text-muted-foreground hover:text-foreground"}
                >
                  <Bookmark size={22} className={saved ? "fill-primary" : ""} />
                </motion.button>
              </div>
              <p className="text-sm font-semibold">{formatCount(likesCount)} likes</p>

              {/* Add comment */}
              <div className="flex items-center gap-2">
                <img src={user?.avatar || ""} alt="" className="w-7 h-7 rounded-full object-cover" />
                <div className="flex-1 flex items-center bg-muted rounded-full px-3 py-2 gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendComment()}
                    className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    onClick={sendComment}
                    disabled={!text.trim()}
                    className="text-primary disabled:text-muted-foreground"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
