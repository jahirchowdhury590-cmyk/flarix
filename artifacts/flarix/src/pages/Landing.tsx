import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Zap, Shield, MessageCircle, Users, Compass, Play,
  Star, ChevronRight, Check, ArrowRight
} from "lucide-react";

const features = [
  { icon: Zap, title: "Smart Feed Algorithm", desc: "Intelligent content curation based on your real interests, not ad revenue." },
  { icon: Users, title: "Real Communities", desc: "Join interest-based groups and connect with people who share your passions." },
  { icon: MessageCircle, title: "Rich Direct Messages", desc: "Voice notes, reactions, reply threads, and real-time presence — messaging done right." },
  { icon: Play, title: "Vertical Video Reels", desc: "Full-screen immersive video feed powered by creators you actually care about." },
  { icon: Compass, title: "Chronological Feed", desc: "See posts in the order they were made. You control what you see." },
  { icon: Shield, title: "Privacy First", desc: "Granular controls over who sees your content, no dark patterns, no hidden tracking." },
];

const steps = [
  { step: "01", title: "Create Your Profile", desc: "Set up your account in under a minute. Choose your interests to power your personal feed." },
  { step: "02", title: "Follow & Connect", desc: "Find creators, friends, and communities that match what you love." },
  { step: "03", title: "Create & Share", desc: "Post photos, videos, reels, and stories. Express yourself without limits." },
];

const testimonials = [
  { name: "Zara K.", username: "@zarakapoor", text: "Finally a platform that doesn't make me feel like a product. The chronological feed alone is worth switching.", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop" },
  { name: "Marcus T.", username: "@marcustone", text: "The DM features are miles ahead. Voice messages, reactions, reply threads — this is how messaging should work.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" },
  { name: "Priya S.", username: "@priyasharma", text: "Communities changed everything for me. Found my people, discovered creators I actually care about.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-bold gradient-text">Flarix</span>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2">
                Sign in
              </button>
            </Link>
            <Link href="/signup">
              <button className="gradient-primary text-white text-sm font-semibold px-5 py-2 rounded-full">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm font-medium px-4 py-2 rounded-full mb-8"
          >
            <Zap size={14} />
            The social platform that actually cares
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 leading-tight"
          >
            Express Yourself.
            <br />
            <span className="gradient-text">Connect Deeper.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Flarix is the social platform built for genuine expression. No ads. No algorithm games.
            Just you, your people, and the content that actually matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="gradient-primary text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-2"
              >
                Get Started Free
                <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="border border-border text-foreground font-semibold text-lg px-8 py-4 rounded-2xl hover:bg-muted transition-colors"
              >
                Sign In
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex justify-center gap-12 mt-16"
          >
            {[
              { label: "Creators", value: "2M+" },
              { label: "Posts Shared", value: "48M+" },
              { label: "Countries", value: "120+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Phone mockup placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 relative"
          >
            <div className="w-60 h-[480px] mx-auto bg-card border-2 border-border rounded-[2.5rem] overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 gradient-primary opacity-10" />
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-border rounded-full" />
              <div className="p-4 pt-12">
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="bg-muted rounded-xl p-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20" />
                        <div className="h-2 bg-border rounded flex-1" />
                      </div>
                      <div className="w-full h-32 bg-border rounded-lg" style={{ background: "linear-gradient(135deg, #7c3aed22, #ec489922)" }} />
                      <div className="h-2 bg-border rounded w-3/4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 gradient-primary opacity-5 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Everything you love. <span className="gradient-text">Nothing you don't.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              We rebuilt social media from scratch with one goal: give you the best possible experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass border border-border rounded-2xl p-6 space-y-4"
              >
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                  <feature.icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Up and running in <span className="gradient-text">3 steps</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-7xl font-black gradient-text opacity-30 mb-4">{step.step}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute -right-4 top-12 text-muted-foreground">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Loved by <span className="gradient-text">creators worldwide</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.username}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass border border-border rounded-2xl p-6 space-y-4"
              >
                <div className="flex">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.username}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass border border-border rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 gradient-primary opacity-5" />
            <h2 className="text-4xl font-bold mb-4 relative z-10">
              Ready to join Flarix?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg relative z-10">
              No ads. No manipulation. Just pure creative expression.
            </p>
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="gradient-primary text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl relative z-10 flex items-center gap-2 mx-auto"
              >
                Create Free Account
                <ArrowRight size={20} />
              </motion.button>
            </Link>

            <div className="flex justify-center gap-6 mt-8 relative z-10">
              {["No credit card required", "Free forever", "No ads ever"].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Check size={14} className="text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="text-xl font-bold gradient-text">Flarix</span>
            <div className="flex gap-6 text-sm text-muted-foreground">
              {["About", "Privacy", "Terms", "Blog", "Careers", "Contact"].map((link) => (
                <a key={link} href="#" className="hover:text-foreground transition-colors">{link}</a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">&copy; 2026 Flarix, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
