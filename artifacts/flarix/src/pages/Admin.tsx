import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, FileText, Flag, TrendingUp, AlertTriangle, Check, X,
  Ban, Shield, BarChart2, Activity, UserCheck, MessageSquare
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockUsers, mockPosts, formatCount } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Redirect } from "wouter";

const statsCards = [
  { label: "Total Users", value: "2.4M", change: "+12%", icon: Users, color: "from-purple-500 to-purple-700" },
  { label: "Total Posts", value: "48.2M", change: "+8%", icon: FileText, color: "from-pink-500 to-pink-700" },
  { label: "Active Today", value: "128K", change: "+5%", icon: Activity, color: "from-blue-500 to-blue-700" },
  { label: "Reports Open", value: "142", change: "-23%", icon: Flag, color: "from-orange-500 to-orange-700" },
];

const tabs = ["Overview", "Users", "Posts", "Reports", "Analytics"];

export default function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Overview");
  const [users, setUsers] = useState(mockUsers);

  if (!user?.isAdmin) return <Redirect to="/home" />;

  const toggleBan = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isBanned: !u.isBanned } : u));
  };

  const toggleVerify = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isVerified: !u.isVerified } : u));
  };

  return (
    <AppLayout>
      <div className="max-w-[1100px] mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Platform overview and management</p>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm font-medium px-3 py-1.5 rounded-full">
            <Shield size={14} />
            Admin Panel
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-2xl p-5 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${card.color} opacity-10 rounded-bl-full`} />
              <card.icon size={20} className="text-muted-foreground mb-3" />
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <span className={`text-xs font-semibold mt-1 block ${card.change.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                {card.change} this week
              </span>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-card border border-border rounded-xl p-1 overflow-x-auto no-scrollbar w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab ? "gradient-primary text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {activeTab === "Overview" && (
          <div className="space-y-4">
            {/* Activity chart placeholder */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-semibold mb-4">Platform Activity (Last 7 Days)</h3>
              <div className="flex items-end gap-2 h-32">
                {[65, 80, 55, 90, 75, 95, 85].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.07, type: "spring" }}
                      className="w-full gradient-primary rounded-t-lg"
                    />
                    <span className="text-xs text-muted-foreground">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent reports */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Flag size={16} className="text-orange-500" />
                Recent Reports
              </h3>
              <div className="space-y-3">
                {[
                  { user: "spammer123", reason: "Spam content", type: "Post", severity: "High" },
                  { user: "hateful_guy", reason: "Hate speech", type: "Comment", severity: "Critical" },
                  { user: "bot_account", reason: "Bot behavior", type: "Account", severity: "Medium" },
                ].map((report, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                    <div>
                      <p className="text-sm font-medium">@{report.user}</p>
                      <p className="text-xs text-muted-foreground">{report.reason} · {report.type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        report.severity === "Critical" ? "bg-red-500/20 text-red-500" :
                        report.severity === "High" ? "bg-orange-500/20 text-orange-500" :
                        "bg-yellow-500/20 text-yellow-500"
                      }`}>
                        {report.severity}
                      </span>
                      <button className="text-green-500 p-1 hover:bg-green-500/10 rounded-lg">
                        <Check size={16} />
                      </button>
                      <button className="text-destructive p-1 hover:bg-destructive/10 rounded-lg">
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users tab */}
        {activeTab === "Users" && (
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">All Users</h3>
              <p className="text-sm text-muted-foreground">{mockUsers.length} users</p>
            </div>
            <div className="divide-y divide-border">
              {users.map((u) => (
                <div key={u.id} className="flex items-center gap-4 p-4">
                  <img src={u.avatar || ""} alt={u.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{u.name}</p>
                      {u.isVerified && <span className="text-xs text-primary">✓ Verified</span>}
                      {u.isBanned && <span className="text-xs text-destructive font-medium">Banned</span>}
                    </div>
                    <p className="text-xs text-muted-foreground">@{u.username} · {formatCount(u.followersCount)} followers</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleVerify(u.id)}
                      className={`p-2 rounded-xl transition-colors ${u.isVerified ? "bg-primary/10 text-primary" : "hover:bg-muted text-muted-foreground"}`}
                      title="Toggle Verification"
                    >
                      <UserCheck size={16} />
                    </button>
                    <button
                      onClick={() => toggleBan(u.id)}
                      className={`p-2 rounded-xl transition-colors ${u.isBanned ? "bg-destructive/10 text-destructive" : "hover:bg-muted text-muted-foreground"}`}
                      title="Toggle Ban"
                    >
                      <Ban size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Posts tab */}
        {activeTab === "Posts" && (
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Recent Posts</h3>
            </div>
            <div className="divide-y divide-border">
              {mockPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-4 p-4">
                  <img
                    src={post.media[0]?.url || ""}
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">@{post.user.username}</p>
                    <p className="text-xs text-muted-foreground truncate">{post.caption.slice(0, 60)}...</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{formatCount(post.likesCount)} likes · {formatCount(post.commentsCount)} comments</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-destructive p-2 rounded-xl hover:bg-destructive/10 transition-colors" title="Remove Post">
                      <X size={16} />
                    </button>
                    <button className="text-muted-foreground p-2 rounded-xl hover:bg-muted transition-colors" title="Flag">
                      <Flag size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics tab */}
        {activeTab === "Analytics" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "User Growth", icon: TrendingUp, value: "+12.4%", desc: "vs last month" },
              { title: "Engagement Rate", icon: Activity, value: "8.7%", desc: "avg per post" },
              { title: "Stories Views", icon: BarChart2, value: "2.1M/day", desc: "daily average" },
              { title: "New Signups", icon: UserCheck, value: "4,200", desc: "this week" },
            ].map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                    <stat.icon size={18} className="text-white" />
                  </div>
                  <p className="font-medium">{stat.title}</p>
                </div>
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Reports tab */}
        {activeTab === "Reports" && (
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold flex items-center gap-2"><Flag size={16} className="text-orange-500" /> Open Reports</h3>
              </div>
              <div className="divide-y divide-border">
                {[
                  { reporter: "@alex", target: "@spammer123", reason: "Spam", content: "Repeated promotional posts with fake engagement", date: "2h ago" },
                  { reporter: "@sarah", target: "@hateful_99", reason: "Hate Speech", content: "Offensive comments targeting a minority group", date: "5h ago" },
                  { reporter: "@mike", target: "@fakebot", reason: "Fake Account", content: "Automated bot posting misleading content", date: "1d ago" },
                ].map((report, i) => (
                  <div key={i} className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm">
                          <span className="font-medium">{report.reporter}</span>
                          <span className="text-muted-foreground"> reported </span>
                          <span className="font-medium text-destructive">{report.target}</span>
                        </p>
                        <span className="text-xs bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-full font-medium">{report.reason}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{report.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{report.content}</p>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20 transition-colors">
                        <Check size={12} /> Dismiss
                      </button>
                      <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-orange-500/10 text-orange-500 rounded-lg hover:bg-orange-500/20 transition-colors">
                        <AlertTriangle size={12} /> Warn User
                      </button>
                      <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors">
                        <Ban size={12} /> Ban User
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
