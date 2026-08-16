import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AdminAuthProvider, AdminAuthContext } from './contexts/AdminAuthContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import CategoriesPage from './pages/CategoriesPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SubmitProjectPage from './pages/SubmitProjectPage';
import AboutLabPage from './pages/AboutLabPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProjectsPage from './pages/admin/AdminProjectsPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminFilesPage from './pages/admin/AdminFilesPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

const AdminRoute = ({ children }) => {
  const { adminInfo } = useContext(AdminAuthContext);
  if (!adminInfo) {
    return <AdminLoginPage />;
  }
  return children;
};

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />

        <Route path="/projects" element={
          <MainLayout>
            <ProjectsPage />
          </MainLayout>
        } />

        <Route path="/project/:id" element={
          <MainLayout>
            <ProjectDetailPage />
          </MainLayout>
        } />

        <Route path="/category/:slug" element={
          <MainLayout>
            <ProjectsPage />
          </MainLayout>
        } />

        <Route path="/categories" element={
          <MainLayout>
            <CategoriesPage />
          </MainLayout>
        } />

        <Route path="/submit" element={
          <MainLayout>
            <SubmitProjectPage />
          </MainLayout>
        } />

        <Route path="/about" element={
          <MainLayout>
            <AboutLabPage />
          </MainLayout>
        } />

        <Route path="/admin/login" element={<AdminLoginPage />} />

        <Route path="/admin/*" element={
          <AdminAuthProvider>
            <AdminLayout>
              <Routes>
                <Route
                  path="dashboard"
                  element={
                    <AdminRoute>
                      <AdminDashboardPage />
                    </AdminRoute>
                  }
                />
                <Route
                  path="pending"
                  element={
                    <AdminRoute>
                      <AdminProjectsPage status="pending" />
                    </AdminRoute>
                  }
                />
                <Route
                  path="approved"
                  element={
                    <AdminRoute>
                      <AdminProjectsPage status="approved" />
                    </AdminRoute>
                  }
                />
                <Route
                  path="rejected"
                  element={
                    <AdminRoute>
                      <AdminProjectsPage status="rejected" />
                    </AdminRoute>
                  }
                />
                <Route
                  path="projects"
                  element={
                    <AdminRoute>
                      <AdminProjectsPage status="all" />
                    </AdminRoute>
                  }
                />
                <Route
                  path="analytics"
                  element={
                    <AdminRoute>
                      <AdminAnalyticsPage />
                    </AdminRoute>
                  }
                />
                <Route
                  path="files"
                  element={
                    <AdminRoute>
                      <AdminFilesPage />
                    </AdminRoute>
                  }
                />
                <Route
                  path="settings"
                  element={
                    <AdminRoute>
                      <AdminSettingsPage />
                    </AdminRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AdminLayout>
          </AdminAuthProvider>
        } />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Toaster position="top-right" />
    </>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;
