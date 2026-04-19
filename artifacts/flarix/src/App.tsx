import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ReactNode } from "react";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import InterestSelection from "@/pages/InterestSelection";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import Reels from "@/pages/Reels";
import Messages from "@/pages/Messages";
import Notifications from "@/pages/Notifications";
import Profile from "@/pages/Profile";
import PostDetail from "@/pages/PostDetail";
import Communities from "@/pages/Communities";
import Settings from "@/pages/Settings";
import Admin from "@/pages/Admin";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!isAuthenticated) return <Redirect to="/login" />;
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Switch>
      <Route path="/">{isAuthenticated ? <Redirect to="/home" /> : <Landing />}</Route>
      <Route path="/login">{isAuthenticated ? <Redirect to="/home" /> : <Login />}</Route>
      <Route path="/signup">{isAuthenticated ? <Redirect to="/home" /> : <Signup />}</Route>
      <Route path="/signup/interests">
        <ProtectedRoute><InterestSelection /></ProtectedRoute>
      </Route>
      <Route path="/home">
        <ProtectedRoute><Home /></ProtectedRoute>
      </Route>
      <Route path="/explore">
        <ProtectedRoute><Explore /></ProtectedRoute>
      </Route>
      <Route path="/reels">
        <ProtectedRoute><Reels /></ProtectedRoute>
      </Route>
      <Route path="/messages">
        <ProtectedRoute><Messages /></ProtectedRoute>
      </Route>
      <Route path="/notifications">
        <ProtectedRoute><Notifications /></ProtectedRoute>
      </Route>
      <Route path="/profile/:username">
        <ProtectedRoute><Profile /></ProtectedRoute>
      </Route>
      <Route path="/post/:id">
        <ProtectedRoute><PostDetail /></ProtectedRoute>
      </Route>
      <Route path="/communities">
        <ProtectedRoute><Communities /></ProtectedRoute>
      </Route>
      <Route path="/settings">
        <ProtectedRoute><Settings /></ProtectedRoute>
      </Route>
      <Route path="/admin">
        <ProtectedRoute><Admin /></ProtectedRoute>
      </Route>
      <Route><Redirect to="/" /></Route>
    </Switch>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppRoutes />
        </WouterRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
