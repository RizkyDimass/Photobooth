import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FrameProvider } from './context/FrameContext';
import { PhotoSessionProvider } from './context/PhotoSessionContext';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';

import { LandingPage } from './pages/LandingPage';
import { FrameSelectionPage } from './pages/FrameSelectionPage';
import { CameraPage } from './pages/CameraPage';
import { EditPage } from './pages/EditPage';
import { DownloadPage } from './pages/DownloadPage';

import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';
import { AdminFramesPage } from './pages/admin/AdminFramesPage';
import { AdminFrameFormPage } from './pages/admin/AdminFrameFormPage';

// Protected Route wrapper for Admin section
const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAdminAuth();
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <FrameProvider>
          <PhotoSessionProvider>
            <Routes>
              {/* Public Photobooth User Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/frames" element={<FrameSelectionPage />} />
              <Route path="/booth" element={<CameraPage />} />
              <Route path="/edit" element={<EditPage />} />
              <Route path="/download" element={<DownloadPage />} />

              {/* Admin Auth Route */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminDashboardPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/gallery"
                element={
                  <ProtectedAdminRoute>
                    <AdminGalleryPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/frames"
                element={
                  <ProtectedAdminRoute>
                    <AdminFramesPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/frames/new"
                element={
                  <ProtectedAdminRoute>
                    <AdminFrameFormPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/frames/:id/edit"
                element={
                  <ProtectedAdminRoute>
                    <AdminFrameFormPage />
                  </ProtectedAdminRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PhotoSessionProvider>
        </FrameProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
};

export default App;
