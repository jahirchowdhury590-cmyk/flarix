import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Home, Compass, Play, MessageCircle, Bell, User, Settings,
  Plus, LogOut, Sun, Moon, Zap
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { mockUsers, mockNotifications } from "@/lib/mockData";

const navItems = [
  { icon: Home, label: "Home", href: "/home" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Play, label: "Reels", href: "/reels" },
  { icon: MessageCircle, label: "Messages", href: "/messages" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: User, label: "Profile", href: "/profile/you" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

interface SidebarProps {
  onCreatePost?: () => void;
}

export function Sidebar({ onCreatePost }: SidebarProps) {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const unreadNotifs = mockNotifications.filter((n) => !n.isRead).length;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-sidebar flex flex-col z-40 hidden lg:flex">
      {/* Logo */}
      <div className="p-6 pb-4">
        <Link href="/home">
          <span className="text-2xl font-bold gradient-text cursor-pointer select-none">Flarix</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive = location === href || (href !== "/home" && location.startsWith(href));
          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
                {label === "Notifications" && unreadNotifs > 0 && (
                  <span className="ml-auto bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {unreadNotifs}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full gradient-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Create Post Button */}
      <div className="px-3 pb-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onCreatePost}
          className="w-full gradient-primary text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus size={18} />
          Create Post
        </motion.button>
      </div>

      {/* Suggested Users */}
      <div className="px-4 pb-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Suggested</p>
        <div className="space-y-3">
          {mockUsers.slice(0, 3).map((u) => (
            <Link key={u.id} href={`/profile/${u.username}`}>
              <div className="flex items-center gap-2 cursor-pointer group">
                <div className={u.isFollowing ? "story-ring-seen" : "story-ring-unseen"}>
                  <img src={u.avatar || ""} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{u.name}</p>
                  <p className="text-xs text-muted-foreground truncate">@{u.username}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="border-t border-border p-4 flex items-center gap-2">
        <Link href={`/profile/${user?.username}`}>
          <div className="story-ring-unseen cursor-pointer">
            <img
              src={user?.avatar || ""}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        </Link>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{user?.name}</p>
          <p className="text-xs text-muted-foreground truncate">@{user?.username}</p>
        </div>
        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button onClick={logout} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}
