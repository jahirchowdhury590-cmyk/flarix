import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Send, ArrowLeft, MessageCircle } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { mockConversations, mockMessages, timeAgo } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";

export default function Messages() {
  const { user } = useAuth();
  const [selectedConv, setSelectedConv] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");
  const [allConvs] = useState(mockConversations);
  const [allMessages, setAllMessages] = useState<Record<string, any[]>>(mockMessages);

  const filteredConvs = allConvs.filter((conv) => {
    const other = conv.members.find((m) => m.id !== user?.id);
    return !search || (conv.name || other?.name || "").toLowerCase().includes(search.toLowerCase());
  });

  const currentConv = allConvs.find((c) => c.id === selectedConv);
  const currentMessages = selectedConv ? (allMessages[selectedConv] || []) : [];
  const otherMember = currentConv?.members.find((m) => m.id !== user?.id);

  const sendMessage = () => {
    if (!text.trim() || !selectedConv) return;
    const newMsg = {
      id: "msg_" + Date.now(),
      conversationId: selectedConv,
      sender: user,
      content: text,
      type: "text",
      replyTo: null,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setAllMessages((prev) => ({
      ...prev,
      [selectedConv]: [...(prev[selectedConv] || []), newMsg],
    }));
    setText("");
  };

  return (
    <AppLayout>
      <div className="max-w-[1200px] mx-auto h-[calc(100vh-4rem)] lg:h-screen flex">
        {/* Conversations list */}
        <div className={`w-full lg:w-80 xl:w-96 border-r border-border flex flex-col ${selectedConv ? "hidden lg:flex" : "flex"}`}>
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-lg">Messages</h2>
              <button className="p-2 rounded-xl hover:bg-muted transition-colors">
                <Plus size={18} />
              </button>
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search conversations"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-muted rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConvs.map((conv) => {
              const other = conv.members.find((m) => m.id !== user?.id);
              const displayName = conv.isGroup ? conv.name : other?.name;
              const displayAvatar = conv.isGroup ? null : other?.avatar;

              return (
                <motion.div
                  key={conv.id}
                  whileHover={{ backgroundColor: "hsl(var(--muted))" }}
                  onClick={() => setSelectedConv(conv.id)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${selectedConv === conv.id ? "bg-muted" : ""}`}
                >
                  <div className="relative flex-shrink-0">
                    {displayAvatar ? (
                      <div className="story-ring-seen">
                        <img src={displayAvatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                        {displayName?.[0]}
                      </div>
                    )}
                    {!conv.isGroup && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-sm truncate">{displayName}</p>
                      <p className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {conv.lastMessage ? timeAgo(conv.lastMessage.createdAt) : ""}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground truncate">
                        {conv.lastMessage?.content || "Start a conversation"}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="ml-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold flex-shrink-0">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Chat window */}
        <div className={`flex-1 flex flex-col ${!selectedConv ? "hidden lg:flex" : "flex"}`}>
          {selectedConv ? (
            <>
              {/* Chat header */}
              <div className="h-16 border-b border-border px-4 flex items-center gap-3">
                <button
                  onClick={() => setSelectedConv(null)}
                  className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft size={20} />
                </button>
                {currentConv?.isGroup ? (
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {currentConv.name?.[0]}
                  </div>
                ) : (
                  <img
                    src={otherMember?.avatar || ""}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-semibold text-sm">{currentConv?.isGroup ? currentConv.name : otherMember?.name}</p>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <p className="text-xs text-muted-foreground">Online</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {currentMessages.map((msg) => {
                  const isMe = msg.sender?.id === user?.id || msg.sender?.username === user?.username;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : ""}`}
                    >
                      {!isMe && (
                        <img src={msg.sender?.avatar || ""} alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                      )}
                      <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                        isMe
                          ? "gradient-primary text-white rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}>
                        {msg.content}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Typing indicator */}
                <div className="flex items-center gap-2">
                  <img src={otherMember?.avatar || ""} alt="" className="w-7 h-7 rounded-full object-cover" />
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border flex items-center gap-3">
                <img src={user?.avatar || ""} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 flex items-center bg-muted rounded-2xl px-4 py-2.5 gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={sendMessage}
                    disabled={!text.trim()}
                    className="text-primary disabled:text-muted-foreground transition-colors"
                  >
                    <Send size={18} />
                  </motion.button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 opacity-20">
                  <MessageCircle size={36} className="text-white" />
                </div>
                <p className="font-semibold text-lg mb-2">Your Messages</p>
                <p className="text-muted-foreground text-sm">Select a conversation to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
