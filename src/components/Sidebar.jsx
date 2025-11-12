// src/components/Sidebar.js
import React from "react";
import {
  Home,
  BookOpen,
  Target,
  Medal,
  MessageSquare,
  BarChart3,
  LogOut,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

/**
 * Sidebar - styled like original App.js
 * props:
 *   currentPage, setCurrentPage
 */
const Sidebar = ({ currentPage, setCurrentPage }) => {
  const { currentUser } = useAuth();

  // Base Navigation Template for Students
  const navTemplate = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "quiz", label: "Quiz", icon: Target },
    { id: "leaderboard", label: "Leaderboard", icon: Medal },
    { id: "forum", label: "Forum", icon: MessageSquare },
    { id: "pathway", label: "Learning Pathway", icon: Sparkles }, // ✅ Added Pathway tab here
  ];

  // Teacher navigation includes Analytics
  const navItems =
    currentUser?.role === "teacher"
      ? [...navTemplate.filter(item => item.id !== "pathway"), { id: "analytics", label: "Analytics", icon: BarChart3 }]
      : navTemplate;

  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-blue-700 text-white p-6 flex flex-col min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-white p-2 rounded-xl shadow-sm">
          <BookOpen className="w-7 h-7 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">EduVerse</h1>
          <p className="text-xs opacity-75">
            {currentUser?.role === "teacher" ? "Teacher Portal" : "Student Portal"}
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                active
                  ? "bg-white text-purple-700"
                  : "text-white hover:bg-white hover:bg-opacity-10"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  item.id === "pathway" && active
                    ? "animate-pulse text-yellow-300"
                    : ""
                }`}
              />
              <span className="font-semibold">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 bg-white text-purple-700 py-2 rounded-xl font-semibold hover:shadow"
          >
            Reload
          </button>
          <button className="p-2 bg-white bg-opacity-10 rounded-xl">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
