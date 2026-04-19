import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, UserPlus, AtSign, Check, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockNotifications, timeAgo } from "@/lib/mockData";

const filterTabs = ["All", "Mentions", "Likes", "Follows"];

function NotifIcon({ type }: { type: string }) {
  if (type === "like") return <Heart size={14} className="text-red-500 fill-red-500" />;
  if (type === "comment") return <MessageCircle size={14} className="text-blue-500" />;
  if (type === "follow") return <UserPlus size={14} className="text-green-500" />;
  if (type === "mention") return <AtSign size={14} className="text-primary" />;
  return null;
}

function notifText(n: any) {
  if (n.type === "like") return "liked your post";
  if (n.type === "comment") return "commented on your post";
  if (n.type === "follow") return "started following you";
  if (n.type === "mention") return "mentioned you in a post";
  return "";
}

export default function Notifications() {
  const [filter, setFilter] = useState("All");
  const [notifs, setNotifs] = useState(mockNotifications);

  const filtered = notifs.filter((n) => {
    if (filter === "All") return true;
    if (filter === "Mentions") return n.type === "mention";
    if (filter === "Likes") return n.type === "like";
    if (filter === "Follows") return n.type === "follow";
    return true;
  });

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })));
  const clearAll = () => setNotifs([]);

  return (
    <AppLayout>
      <div className="max-w-[700px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Notifications</h1>
          <div className="flex gap-2">
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border px-3 py-1.5 rounded-full transition-colors"
            >
              <Check size={12} />
              Mark all read
            </button>
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive border border-border px-3 py-1.5 rounded-full transition-colors"
            >
              <Trash2 size={12} />
              Clear
            </button>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1 no-scrollbar">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === tab
                  ? "gradient-primary text-white"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notifications */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg font-medium mb-2">All caught up!</p>
            <p className="text-sm">No notifications to show here.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-colors ${
                  notif.isRead ? "bg-card border border-border" : "bg-primary/5 border border-primary/20"
                }`}
              >
                {/* Avatar with type icon */}
                <div className="relative flex-shrink-0">
                  <Link href={`/profile/${notif.sender.username}`}>
                    <img
                      src={notif.sender.avatar || ""}
                      alt={notif.sender.name}
                      className="w-11 h-11 rounded-full object-cover cursor-pointer"
                    />
                  </Link>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-card border border-border rounded-full flex items-center justify-center">
                    <NotifIcon type={notif.type} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <Link href={`/profile/${notif.sender.username}`}>
                      <span className="font-semibold cursor-pointer hover:text-primary transition-colors">{notif.sender.name}</span>
                    </Link>
                    {" "}{notifText(notif)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{timeAgo(notif.createdAt)}</p>
                </div>

                {/* Unread dot */}
                {!notif.isRead && (
                  <div className="w-2.5 h-2.5 gradient-primary rounded-full flex-shrink-0" />
                )}

                {/* Follow CTA */}
                {notif.type === "follow" && (
                  <button className="gradient-primary text-white text-xs font-semibold px-4 py-1.5 rounded-full flex-shrink-0">
                    Follow back
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
