import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Grid, Bookmark, Play, Settings, ExternalLink, MapPin, Calendar, MoreHorizontal } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockUsers, mockPosts, currentUser, formatCount } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";

const tabs = [
  { id: "posts", icon: Grid, label: "Posts" },
  { id: "reels", icon: Play, label: "Reels" },
  { id: "saved", icon: Bookmark, label: "Saved" },
];

export default function Profile() {
  const { user: authUser } = useAuth();
  const [, params] = useRoute("/profile/:username");
  const username = params?.username;

  const profileData =
    username === authUser?.username || username === "you"
      ? currentUser
      : mockUsers.find((u) => u.username === username) || mockUsers[0];

  const isOwn = profileData.id === "me" || profileData.username === authUser?.username;
  const userPosts = mockPosts.filter((_, i) => i % 2 === 0);

  const [activeTab, setActiveTab] = useState("posts");
  const [isFollowing, setIsFollowing] = useState(profileData.isFollowing);

  return (
    <AppLayout>
      <div className="max-w-[900px] mx-auto">
        {/* Cover photo */}
        <div className="relative h-48 sm:h-60 bg-muted overflow-hidden">
          {profileData.coverPhoto && (
            <img
              src={profileData.coverPhoto}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>

        {/* Profile header */}
        <div className="px-4 sm:px-6 pb-6">
          <div className="flex items-end justify-between -mt-16 mb-4">
            {/* Avatar */}
            <div className="story-ring-unseen relative z-10">
              <img
                src={profileData.avatar || ""}
                alt={profileData.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-background"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-4">
              {isOwn ? (
                <>
                  <Link href="/settings">
                    <button className="border border-border text-foreground font-medium px-5 py-2 rounded-full text-sm hover:bg-muted transition-colors">
                      Edit Profile
                    </button>
                  </Link>
                  <Link href="/settings">
                    <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                      <Settings size={16} />
                    </button>
                  </Link>
                </>
              ) : (
                <>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`font-semibold px-6 py-2 rounded-full text-sm transition-all ${
                      isFollowing
                        ? "border border-border text-foreground hover:border-destructive hover:text-destructive"
                        : "gradient-primary text-white shadow-lg"
                    }`}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </motion.button>
                  <button className="border border-border text-foreground font-medium px-5 py-2 rounded-full text-sm hover:bg-muted transition-colors">
                    Message
                  </button>
                  <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                    <MoreHorizontal size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Name & bio */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{profileData.name}</h1>
              {profileData.isVerified && (
                <span className="w-5 h-5 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-[10px] font-bold">✓</span>
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-sm">@{profileData.username}</p>
            {profileData.bio && <p className="text-sm leading-relaxed max-w-md">{profileData.bio}</p>}

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {profileData.location && (
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{profileData.location}</span>
                </div>
              )}
              {profileData.website && (
                <a href={`https://${profileData.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                  <ExternalLink size={14} />
                  <span>{profileData.website}</span>
                </a>
              )}
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>Joined {new Date(profileData.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6 pt-1">
              {[
                { label: "Posts", value: profileData.postsCount },
                { label: "Followers", value: profileData.followersCount },
                { label: "Following", value: profileData.followingCount },
              ].map((stat) => (
                <button key={stat.label} className="text-center hover:text-primary transition-colors">
                  <p className="font-bold text-lg">{formatCount(stat.value)}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-border">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors border-t-2 ${
                  activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-0.5 sm:gap-1 p-0.5 sm:p-1"
          >
            {(activeTab === "saved" ? mockPosts : userPosts).map((post, i) => (
              <Link key={post.id} href={`/post/${post.id}`}>
                <motion.div
                  whileHover={{ opacity: 0.85 }}
                  className="relative aspect-square cursor-pointer overflow-hidden rounded-sm"
                >
                  <img
                    src={post.media[0]?.url || ""}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  {post.media.length > 1 && (
                    <div className="absolute top-2 right-2">
                      <Grid size={14} className="text-white drop-shadow" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <span className="text-white text-sm font-semibold">{formatCount(post.likesCount)} ❤️</span>
                    <span className="text-white text-sm font-semibold">{formatCount(post.commentsCount)} 💬</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {activeTab === "reels" && (
          <div className="text-center py-16 text-muted-foreground px-4">
            <Play size={40} className="mx-auto mb-3 opacity-20" />
            <p className="font-medium">No reels yet</p>
            <p className="text-sm">Create your first reel to get started</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
