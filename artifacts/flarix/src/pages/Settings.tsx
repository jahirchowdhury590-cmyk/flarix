import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Bell, Lock, Eye, Moon, Palette, Shield, LogOut,
  ChevronRight, Check, Sun, HelpCircle, Trash2, Download
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

const settingSections = [
  {
    title: "Account",
    icon: User,
    items: [
      { label: "Edit Profile", desc: "Name, bio, website, location", id: "profile" },
      { label: "Change Password", desc: "Update your password", id: "password" },
      { label: "Email Settings", desc: "Manage email preferences", id: "email" },
    ],
  },
  {
    title: "Privacy",
    icon: Lock,
    items: [
      { label: "Account Privacy", desc: "Control who can see your posts", id: "privacy" },
      { label: "Close Friends", desc: "Choose who can see your close friends stories", id: "close-friends" },
      { label: "Blocked Accounts", desc: "Manage blocked users", id: "blocked" },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      { label: "Push Notifications", desc: "Likes, comments, follows", id: "push" },
      { label: "Email Notifications", desc: "Newsletter and updates", id: "email-notifs" },
      { label: "Story Notifications", desc: "When friends post stories", id: "story-notifs" },
    ],
  },
  {
    title: "Support",
    icon: HelpCircle,
    items: [
      { label: "Help Center", desc: "FAQs and guides", id: "help" },
      { label: "Report a Problem", desc: "Tell us what went wrong", id: "report" },
      { label: "Download Your Data", desc: "Export your Flarix data", id: "export" },
    ],
  },
];

export default function Settings() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isPrivate, setIsPrivate] = useState(false);
  const [notifications, setNotifications] = useState({ push: true, email: false, stories: true });
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <AppLayout>
      <div className="max-w-[700px] mx-auto px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold">Settings</h1>

        {/* Profile card */}
        <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
          <div className="story-ring-unseen">
            <img src={user?.avatar || ""} alt={user?.name} className="w-14 h-14 rounded-full object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-bold">{user?.name}</p>
            <p className="text-sm text-muted-foreground">@{user?.username}</p>
          </div>
          <button className="text-sm text-primary font-semibold">Edit</button>
        </div>

        {/* Appearance */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Appearance</p>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <Moon size={18} className="text-primary" /> : <Sun size={18} className="text-primary" />}
                <div>
                  <p className="font-medium text-sm">Theme</p>
                  <p className="text-xs text-muted-foreground capitalize">{theme} mode</p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative w-12 h-6 rounded-full transition-colors ${theme === "dark" ? "bg-primary" : "bg-muted"}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${theme === "dark" ? "translate-x-6" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Privacy toggle */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Privacy</p>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye size={18} className="text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Private Account</p>
                  <p className="text-xs text-muted-foreground">Only followers can see your posts</p>
                </div>
              </div>
              <button
                onClick={() => setIsPrivate(!isPrivate)}
                className={`relative w-12 h-6 rounded-full transition-colors ${isPrivate ? "bg-primary" : "bg-muted"}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${isPrivate ? "translate-x-6" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Notifications</p>
          </div>
          <div className="divide-y divide-border">
            {[
              { key: "push", label: "Push Notifications", desc: "Get notified about likes, comments, and more" },
              { key: "email", label: "Email Notifications", desc: "Receive weekly digest emails" },
              { key: "stories", label: "Story Alerts", desc: "When friends you follow post a story" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <button
                  onClick={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof notifications] }))}
                  className={`relative w-12 h-6 rounded-full transition-colors ${notifications[key as keyof typeof notifications] ? "bg-primary" : "bg-muted"}`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifications[key as keyof typeof notifications] ? "translate-x-6" : ""}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Setting sections */}
        {settingSections.map((section) => (
          <div key={section.title} className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-2">
              <section.icon size={16} className="text-muted-foreground" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{section.title}</p>
            </div>
            <div className="divide-y divide-border">
              {section.items.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ backgroundColor: "hsl(var(--muted))" }}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left"
                >
                  <div>
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </motion.button>
              ))}
            </div>
          </div>
        ))}

        {/* Danger zone */}
        <div className="bg-card border border-destructive/20 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <p className="text-xs font-semibold text-destructive uppercase tracking-wider">Danger Zone</p>
          </div>
          <div className="divide-y divide-border">
            <button className="w-full flex items-center gap-3 px-4 py-3.5 text-destructive hover:bg-destructive/5 transition-colors">
              <Trash2 size={16} />
              <span className="text-sm font-medium">Delete Account</span>
            </button>
          </div>
        </div>

        {/* Logout */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 border border-border text-foreground font-semibold py-3 rounded-2xl hover:bg-muted transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </motion.button>

        <p className="text-center text-xs text-muted-foreground pb-4">
          Flarix v1.0 · &copy; 2026 Flarix, Inc.
        </p>
      </div>
    </AppLayout>
  );
}
