import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, Hash } from "lucide-react";
import { mockUsers, mockTrendingHashtags, formatCount } from "@/lib/mockData";

export function RightSidebar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <aside className="w-80 flex-shrink-0 hidden xl:block">
      <div className="sticky top-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search Flarix..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
          />
        </div>

        {/* Trending */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-sm mb-3">Trending on Flarix</h3>
          <div className="space-y-3">
            {mockTrendingHashtags.map((tag, i) => (
              <Link key={tag.id} href={`/explore?tag=${tag.name}`}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className="flex items-center justify-between cursor-pointer group py-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-4">{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium group-hover:text-primary transition-colors">#{tag.name}</p>
                      <p className="text-xs text-muted-foreground">{formatCount(tag.postCount)} posts</p>
                    </div>
                  </div>
                  <Hash size={14} className="text-muted-foreground" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Suggested Users */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-sm mb-3">Who to Follow</h3>
          <div className="space-y-3">
            {mockUsers.slice(0, 5).map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <Link href={`/profile/${user.username}`}>
                  <div className={user.isFollowing ? "story-ring-seen" : "story-ring-unseen"}>
                    <img
                      src={user.avatar || ""}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover cursor-pointer"
                    />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <Link href={`/profile/${user.username}`}>
                      <span className="text-sm font-medium hover:text-primary transition-colors cursor-pointer truncate">{user.name}</span>
                    </Link>
                    {user.isVerified && (
                      <span className="w-3.5 h-3.5 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[8px] font-bold">✓</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
                </div>
                <button className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${
                  user.isFollowing
                    ? "border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                    : "gradient-primary text-white"
                }`}>
                  {user.isFollowing ? "Following" : "Follow"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-muted-foreground px-2">
          &copy; 2026 Flarix. Express Yourself. Connect Deeper.
        </p>
      </div>
    </aside>
  );
}
