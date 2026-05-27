import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PageShell } from "./components/layout/page-shell";
import { AboutPage } from "./pages/about-page";
import { AdminDashboardPage } from "./pages/admin-dashboard-page";
import { AdminLoginPage } from "./pages/admin-login-page";
import { CaseStudyPage } from "./pages/case-study-page";
import { ContactPage } from "./pages/contact-page";
import { LandingPage } from "./pages/landing-page";
import { NotFoundPage } from "./pages/not-found-page";
import { ProjectsPage } from "./pages/projects-page";
import { ProtectedRoute } from "./components/layout/protected-route";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageShell />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
