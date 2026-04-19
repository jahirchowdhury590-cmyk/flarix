import { useState } from "react";
import { motion } from "framer-motion";
import { X, Heart, Send, CornerDownRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockComments, timeAgo } from "@/lib/mockData";

interface CommentsSheetProps {
  postId: string;
  onClose: () => void;
}

function CommentItem({ comment, isReply = false }: { comment: any; isReply?: boolean }) {
  const [liked, setLiked] = useState(comment.isLiked);
  const [count, setCount] = useState(comment.likesCount);
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className={isReply ? "ml-10 mt-2" : ""}>
      <div className="flex items-start gap-3">
        <img
          src={comment.user.avatar || ""}
          alt={comment.user.name}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="bg-muted rounded-2xl px-3 py-2">
            <p className="text-xs font-semibold">{comment.user.name}</p>
            <p className="text-sm">{comment.content}</p>
          </div>
          <div className="flex items-center gap-4 mt-1 px-1">
            <span className="text-xs text-muted-foreground">{timeAgo(comment.createdAt)}</span>
            <button
              onClick={() => { setLiked(!liked); setCount(liked ? count - 1 : count + 1); }}
              className={`flex items-center gap-1 text-xs ${liked ? "text-red-500" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Heart size={12} className={liked ? "fill-red-500" : ""} />
              {count > 0 && count}
            </button>
            {!isReply && comment.replies?.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="text-xs text-primary hover:text-primary/80 flex items-center gap-1"
              >
                <CornerDownRight size={10} />
                {comment.replies.length} {comment.replies.length === 1 ? "reply" : "replies"}
              </button>
            )}
            {comment.isPinned && (
              <span className="text-xs text-primary font-medium">Pinned</span>
            )}
          </div>
        </div>
      </div>
      {showReplies && comment.replies?.map((reply: any) => (
        <CommentItem key={reply.id} comment={reply} isReply />
      ))}
    </div>
  );
}

export function CommentsSheet({ postId, onClose }: CommentsSheetProps) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [comments, setComments] = useState(mockComments.filter((c) => c.postId === postId || true));

  const handleSend = () => {
    if (!text.trim()) return;
    const newComment = {
      id: "new_" + Date.now(),
      user: { id: user?.id || "me", username: user?.username || "you", name: user?.name || "You", avatar: user?.avatar || "", isVerified: false, isFollowing: false, followersCount: 0 },
      postId,
      parentId: null,
      content: text,
      likesCount: 0,
      isLiked: false,
      replies: [],
      isPinned: false,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [newComment, ...prev]);
    setText("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        transition={{ type: "spring", damping: 25 }}
        className="w-full sm:max-w-lg bg-card border border-border rounded-t-3xl sm:rounded-2xl max-h-[80vh] flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold">Comments</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>

        <div className="p-4 border-t border-border flex items-center gap-3">
          <img src={user?.avatar || ""} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
          <div className="flex-1 flex items-center bg-muted rounded-full px-4 py-2 gap-2">
            <input
              type="text"
              placeholder="Add a comment..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
            />
            <button
              onClick={handleSend}
              disabled={!text.trim()}
              className="text-primary disabled:text-muted-foreground transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
