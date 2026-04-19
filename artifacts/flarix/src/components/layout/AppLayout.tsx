import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { CreatePostModal } from "@/components/post/CreatePostModal";

export function AppLayout({ children }: { children: ReactNode }) {
  const [showCreatePost, setShowCreatePost] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar onCreatePost={() => setShowCreatePost(true)} />
      <main className="lg:ml-64 pb-16 lg:pb-0 min-h-screen">
        {children}
      </main>
      <BottomNav />
      {showCreatePost && <CreatePostModal onClose={() => setShowCreatePost(false)} />}
    </div>
  );
}
