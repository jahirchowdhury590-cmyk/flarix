import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Clock, Zap } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { StoriesBar } from "@/components/stories/StoriesBar";
import { PostCard } from "@/components/post/PostCard";
import { CommentsSheet } from "@/components/post/CommentsSheet";
import { mockPosts } from "@/lib/mockData";

export default function Home() {
  const [feedMode, setFeedMode] = useState<"smart" | "chronological">("smart");
  const [posts, setPosts] = useState(mockPosts);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const sortedPosts = feedMode === "chronological"
    ? [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    : posts;

  return (
    <AppLayout>
      <div className="max-w-[1200px] mx-auto px-4 py-6 flex gap-8">
        {/* Main feed */}
        <div className="flex-1 max-w-[600px] space-y-6">
          {/* Stories */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <StoriesBar />
          </div>

          {/* Feed mode toggle */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Your Feed</h2>
            <div className="flex items-center gap-1 bg-card border border-border rounded-full p-1">
              <button
                onClick={() => setFeedMode("smart")}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all ${
                  feedMode === "smart" ? "gradient-primary text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Zap size={12} />
                Smart
              </button>
              <button
                onClick={() => setFeedMode("chronological")}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all ${
                  feedMode === "chronological" ? "gradient-primary text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Clock size={12} />
                Recent
              </button>
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {sortedPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onComment={(id) => setSelectedPostId(id)}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Load more skeleton */}
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="p-4 flex items-center gap-3">
                  <div className="skeleton w-10 h-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="skeleton h-3 w-32 rounded" />
                    <div className="skeleton h-2 w-20 rounded" />
                  </div>
                </div>
                <div className="skeleton w-full h-64" />
                <div className="p-4 space-y-2">
                  <div className="skeleton h-3 w-24 rounded" />
                  <div className="skeleton h-3 w-full rounded" />
                  <div className="skeleton h-3 w-3/4 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <RightSidebar />
      </div>

      {/* Comments sheet */}
      <AnimatePresence>
        {selectedPostId && (
          <CommentsSheet
            postId={selectedPostId}
            onClose={() => setSelectedPostId(null)}
          />
        )}
      </AnimatePresence>
    </AppLayout>
  );
}
