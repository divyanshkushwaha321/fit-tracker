// App.jsx - Main App Component
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Layout/Header";
import Sidebar from "./components/Layout/Sidebar";
import LoginScreen from "./components/auth/LoginScreen";
import Signup from "./components/auth/Signup";
import Dashboard from "./components/Dashboard/Dashboard";
import WorkoutsView from "./components/Workouts/WorkoutsView";
import NutritionView from "./components/Nutrition/NutritionView";
import ProgressView from "./components/Progress/ProgressView";
import GoalsView from "./components/Goals/GoalsView";
import CommunityView from "./components/Community/CommunityView";

const App = () => {
  const [user, setUser] = useState({
    name: "Alex Johnson",
    email: "alex@example.com",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  });

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<Signup />} />

          {/* Root route - redirect to dashboard */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Main App Layout with Header + Sidebar */}
          <Route
            path="/dashboard"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <Dashboard />
                  </main>
                </div>
              </>
            }
          />

          <Route
            path="/workouts"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <WorkoutsView />
                  </main>
                </div>
              </>
            }
          />

          <Route
            path="/nutrition"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <NutritionView />
                  </main>
                </div>
              </>
            }
          />

          <Route
            path="/progress"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <ProgressView />
                  </main>
                </div>
              </>
            }
          />

          <Route
            path="/goals"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <GoalsView />
                  </main>
                </div>
              </>
            }
          />

          <Route
            path="/community"
            element={
              <>
                <Header user={user} />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 p-6">
                    <CommunityView />
                  </main>
                </div>
              </>
            }
          />

          {/* Catch all other routes and redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
