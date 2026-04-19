import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Users, Lock, Globe } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockCommunities, mockPosts, formatCount, timeAgo } from "@/lib/mockData";

const categories = ["All", "Photography", "Tech", "Travel", "Art", "Fitness", "Music"];

export default function Communities() {
  const [tab, setTab] = useState<"discover" | "joined">("discover");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [communities, setCommunities] = useState(mockCommunities);

  const filtered = communities.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    const matchTab = tab === "discover" ? true : c.isMember;
    return matchSearch && matchCat && matchTab;
  });

  const toggleMember = (id: string) => {
    setCommunities((prev) => prev.map((c) => c.id === id ? { ...c, isMember: !c.isMember, membersCount: c.isMember ? c.membersCount - 1 : c.membersCount + 1 } : c));
  };

  return (
    <AppLayout>
      <div className="max-w-[900px] mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Communities</h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="gradient-primary text-white font-semibold px-4 py-2 rounded-xl flex items-center gap-2 text-sm shadow-lg"
          >
            <Plus size={16} />
            Create
          </motion.button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-card border border-border rounded-xl p-1 w-fit">
          {(["discover", "joined"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "gradient-primary text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search communities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                category === cat ? "gradient-primary text-white" : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Communities grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Users size={40} className="mx-auto mb-3 opacity-20" />
            <p className="font-medium">No communities found</p>
            <p className="text-sm">Try different search or categories</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((community, i) => (
              <motion.div
                key={community.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="bg-card border border-border rounded-2xl overflow-hidden group"
              >
                {/* Banner */}
                <div className="h-24 bg-muted relative overflow-hidden">
                  <img
                    src={community.photo || ""}
                    alt={community.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    {community.isPrivate ? (
                      <span className="flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                        <Lock size={10} /> Private
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                        <Globe size={10} /> Public
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-base group-hover:text-primary transition-colors">{community.name}</h3>
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full flex-shrink-0">{community.category}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{community.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{formatCount(community.membersCount)} members</span>
                    <span>{formatCount(community.postsCount)} posts</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[0, 1, 2].map((j) => (
                        <img
                          key={j}
                          src={`https://images.unsplash.com/photo-${1494790108755 + j * 1000}-2616b612b786?w=40&h=40&fit=crop`}
                          alt=""
                          className="w-6 h-6 rounded-full border-2 border-card object-cover"
                        />
                      ))}
                      <div className="w-6 h-6 rounded-full border-2 border-card gradient-primary flex items-center justify-center">
                        <span className="text-[9px] text-white font-bold">+</span>
                      </div>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleMember(community.id)}
                      className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-all ${
                        community.isMember
                          ? "border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                          : "gradient-primary text-white shadow-sm"
                      }`}
                    >
                      {community.isMember ? "Joined" : "Join"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
