
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

import PublicLayout from "@/layouts/PublicLayout";
import AppLayout from "@/layouts/AppLayout";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import CreateTask from "@/pages/CreateTask";
import Team from "@/pages/Team";
import NotFound from "@/pages/NotFound";

import { getCurrentUser } from "@/lib/auth";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function ProtectedRoute({ children }) {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="tasks/new" element={<CreateTask />} />
          <Route path="team" element={<Team />} />
        </Route>

        <Route
          path="/dashboard"
          element={<Navigate to="/app" replace />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
