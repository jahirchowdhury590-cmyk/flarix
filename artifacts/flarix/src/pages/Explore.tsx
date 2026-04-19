import { useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockExplorePosts, mockUsers, mockTrendingHashtags, formatCount } from "@/lib/mockData";
import { Link } from "wouter";

const categories = ["All", "Photography", "Travel", "Art", "Tech", "Fitness", "Music", "Food", "Fashion"];

export default function Explore() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <AppLayout>
      <div className="max-w-[1000px] mx-auto px-4 py-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search people, hashtags, and places"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border rounded-2xl pl-12 pr-12 py-3.5 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "gradient-primary text-white shadow-lg"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Trending Hashtags */}
        <div>
          <h2 className="font-semibold mb-3">Trending Now</h2>
          <div className="flex gap-2 flex-wrap">
            {mockTrendingHashtags.map((tag) => (
              <motion.div
                key={tag.id}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full cursor-pointer hover:border-primary/50 transition-colors"
              >
                <span className="text-sm font-medium">#{tag.name}</span>
                <span className="text-xs text-muted-foreground">{formatCount(tag.postCount)}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Suggested users */}
        <div>
          <h2 className="font-semibold mb-3">People to Follow</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {mockUsers.map((user) => (
              <Link key={user.id} href={`/profile/${user.username}`}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-card border border-border rounded-2xl p-4 text-center cursor-pointer hover:border-primary/40 transition-all"
                >
                  <div className={`${user.isFollowing ? "story-ring-seen" : "story-ring-unseen"} mx-auto w-fit mb-3`}>
                    <img
                      src={user.avatar || ""}
                      alt={user.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </div>
                  <p className="font-semibold text-sm truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate mb-2">@{user.username}</p>
                  <p className="text-xs text-muted-foreground mb-3">{formatCount(user.followersCount)} followers</p>
                  <button className={`w-full text-xs font-semibold py-1.5 rounded-full transition-colors ${
                    user.isFollowing
                      ? "border border-border text-muted-foreground"
                      : "gradient-primary text-white"
                  }`}>
                    {user.isFollowing ? "Following" : "Follow"}
                  </button>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Masonry post grid */}
        <div>
          <h2 className="font-semibold mb-3">Discover Posts</h2>
          <div className="columns-2 sm:columns-3 gap-3 space-y-0">
            {mockExplorePosts.map((post, i) => (
              <Link key={post.id} href={`/post/${post.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className="relative group mb-3 rounded-xl overflow-hidden cursor-pointer block"
                >
                  <img
                    src={post.media[0]?.url || ""}
                    alt=""
                    className="w-full object-cover"
                    style={{ aspectRatio: i % 3 === 0 ? "1/1.2" : "1/1" }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <div className="text-white">
                      <p className="text-xs font-semibold">@{post.user.username}</p>
                      <p className="text-xs opacity-80">{formatCount(post.likesCount)} likes</p>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
