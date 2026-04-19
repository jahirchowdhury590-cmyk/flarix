import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, Compass, Play, MessageCircle, Bell } from "lucide-react";
import { mockNotifications } from "@/lib/mockData";

const tabs = [
  { icon: Home, label: "Home", href: "/home" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Play, label: "Reels", href: "/reels" },
  { icon: MessageCircle, label: "Messages", href: "/messages" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
];

export function BottomNav() {
  const [location] = useLocation();
  const unread = mockNotifications.filter((n) => !n.isRead).length;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border glass lg:hidden">
      <div className="flex items-center justify-around py-2">
        {tabs.map(({ icon: Icon, label, href }) => {
          const isActive = location === href;
          return (
            <Link key={href} href={href}>
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="relative flex flex-col items-center gap-0.5 px-3 py-2 cursor-pointer"
              >
                <Icon size={22} className={isActive ? "text-primary" : "text-muted-foreground"} />
                <span className={`text-[10px] ${isActive ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
                {label === "Notifications" && unread > 0 && (
                  <span className="absolute -top-0.5 right-1 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {unread}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="bottom-tab-indicator"
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full gradient-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
