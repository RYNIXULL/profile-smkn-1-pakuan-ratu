import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from './lib/api';
import { SeoManager } from './components/common/SeoManager';
import { MaintenancePage } from './components/common/MaintenancePage';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/public/HomePage';

// Lazy-loaded Public Pages (Route-based Code Splitting for faster LCP)
const ProfilPage = lazy(() => import('./pages/public/ProfilPage').then((m) => ({ default: m.ProfilPage })));
const ProgramsPage = lazy(() => import('./pages/public/ProgramsPage').then((m) => ({ default: m.ProgramsPage })));
const ProgramDetailPage = lazy(() => import('./pages/public/ProgramDetailPage').then((m) => ({ default: m.ProgramDetailPage })));
const NewsPage = lazy(() => import('./pages/public/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() => import('./pages/public/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage })));
const EventsPage = lazy(() => import('./pages/public/EventsPage').then((m) => ({ default: m.EventsPage })));
const AnnouncementsPage = lazy(() => import('./pages/public/AnnouncementsPage').then((m) => ({ default: m.AnnouncementsPage })));
const AchievementsPage = lazy(() => import('./pages/public/AchievementsPage').then((m) => ({ default: m.AchievementsPage })));
const TeachersPage = lazy(() => import('./pages/public/TeachersPage').then((m) => ({ default: m.TeachersPage })));
const FacilitiesPage = lazy(() => import('./pages/public/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage })));
const GalleriesPage = lazy(() => import('./pages/public/GalleriesPage').then((m) => ({ default: m.GalleriesPage })));
const GalleryDetailPage = lazy(() => import('./pages/public/GalleryDetailPage').then((m) => ({ default: m.GalleryDetailPage })));
const ContactPage = lazy(() => import('./pages/public/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const PpdbPage = lazy(() => import('./pages/public/PpdbPage').then((m) => ({ default: m.PpdbPage })));
const BkkPage = lazy(() => import('./pages/public/BkkPage').then((m) => ({ default: m.BkkPage })));
const DownloadsPage = lazy(() => import('./pages/public/DownloadsPage').then((m) => ({ default: m.DownloadsPage })));

// Lazy-loaded Admin Layout & Pages (excluded from public initial bundle)
const AdminLayout = lazy(() => import('./layouts/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminNewsListPage = lazy(() => import('./pages/admin/AdminNewsListPage').then((m) => ({ default: m.AdminNewsListPage })));
const AdminNewsEditorPage = lazy(() => import('./pages/admin/AdminNewsEditorPage').then((m) => ({ default: m.AdminNewsEditorPage })));
const AdminEventsPage = lazy(() => import('./pages/admin/AdminEventsPage').then((m) => ({ default: m.AdminEventsPage })));
const AdminAnnouncementsPage = lazy(() => import('./pages/admin/AdminAnnouncementsPage').then((m) => ({ default: m.AdminAnnouncementsPage })));
const AdminAchievementsPage = lazy(() => import('./pages/admin/AdminAchievementsPage').then((m) => ({ default: m.AdminAchievementsPage })));
const AdminProgramsPage = lazy(() => import('./pages/admin/AdminProgramsPage').then((m) => ({ default: m.AdminProgramsPage })));
const AdminTeachersPage = lazy(() => import('./pages/admin/AdminTeachersPage').then((m) => ({ default: m.AdminTeachersPage })));
const AdminFacilitiesPage = lazy(() => import('./pages/admin/AdminFacilitiesPage').then((m) => ({ default: m.AdminFacilitiesPage })));
const AdminGalleriesPage = lazy(() => import('./pages/admin/AdminGalleriesPage').then((m) => ({ default: m.AdminGalleriesPage })));
const AdminMediaPage = lazy(() => import('./pages/admin/AdminMediaPage').then((m) => ({ default: m.AdminMediaPage })));
const AdminPagesEditorPage = lazy(() => import('./pages/admin/AdminPagesEditorPage').then((m) => ({ default: m.AdminPagesEditorPage })));
const AdminHomepageEditorPage = lazy(() => import('./pages/admin/AdminHomepageEditorPage').then((m) => ({ default: m.AdminHomepageEditorPage })));
const AdminContactsPage = lazy(() => import('./pages/admin/AdminContactsPage').then((m) => ({ default: m.AdminContactsPage })));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage').then((m) => ({ default: m.AdminUsersPage })));
const AdminAuditLogsPage = lazy(() => import('./pages/admin/AdminAuditLogsPage').then((m) => ({ default: m.AdminAuditLogsPage })));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage })));
const AdminPpdbPage = lazy(() => import('./pages/admin/AdminPpdbPage').then((m) => ({ default: m.AdminPpdbPage })));
const AdminBkkPage = lazy(() => import('./pages/admin/AdminBkkPage').then((m) => ({ default: m.AdminBkkPage })));
const AdminDownloadsPage = lazy(() => import('./pages/admin/AdminDownloadsPage').then((m) => ({ default: m.AdminDownloadsPage })));

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-forest-800 border-t-transparent animate-spin" />
  </div>
);

export const App: React.FC = () => {
  const { data: publicSettings } = useQuery<Record<string, string>>({
    queryKey: ['publicSettings'],
    queryFn: () => api.get('/public/settings'),
    staleTime: 30_000,
  });

  const isMaintenanceMode = publicSettings?.maintenance_mode === 'true';
  const maintenanceMessage = publicSettings?.maintenance_message;

  return (
    <>
      <SeoManager />
      <Suspense fallback={<PageLoader />}>
      <Routes>
      {/* ------------------------------------------------------------- */}
      {/* PUBLIC WEBSITE ROUTES */}
      {/* ------------------------------------------------------------- */}
      {isMaintenanceMode ? (
        <>
          <Route path="/" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/profil/*" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/program-keahlian/*" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/berita/*" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/agenda" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/pengumuman" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/prestasi" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/guru" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/fasilitas" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/galeri/*" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/ppdb" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/bkk" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/unduhan" element={<MaintenancePage message={maintenanceMessage} />} />
          <Route path="/kontak" element={<MaintenancePage message={maintenanceMessage} />} />
        </>
      ) : (
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        
        {/* Profil Sub-routes */}
        <Route path="/profil" element={<ProfilPage />} />
        <Route path="/profil/:slug" element={<ProfilPage />} />

        {/* Program Keahlian */}
        <Route path="/program-keahlian" element={<ProgramsPage />} />
        <Route path="/program-keahlian/:slug" element={<ProgramDetailPage />} />

        {/* Warta & Berita */}
        <Route path="/berita" element={<NewsPage />} />
        <Route path="/berita/:slug" element={<NewsDetailPage />} />

        {/* Agenda & Pengumuman */}
        <Route path="/agenda" element={<EventsPage />} />
        <Route path="/pengumuman" element={<AnnouncementsPage />} />

        {/* Prestasi */}
        <Route path="/prestasi" element={<AchievementsPage />} />

        {/* Guru & Fasilitas */}
        <Route path="/guru" element={<TeachersPage />} />
        <Route path="/fasilitas" element={<FacilitiesPage />} />

        {/* Galeri */}
        <Route path="/galeri" element={<GalleriesPage />} />
        <Route path="/galeri/:slug" element={<GalleryDetailPage />} />

        {/* Layanan Sekolah Baru */}
        <Route path="/ppdb" element={<PpdbPage />} />
        <Route path="/bkk" element={<BkkPage />} />
        <Route path="/unduhan" element={<DownloadsPage />} />

        {/* Kontak */}
        <Route path="/kontak" element={<ContactPage />} />

        {/* Fallback 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      )}

      {/* ------------------------------------------------------------- */}
      {/* ADMIN CMS ROUTES */}
      {/* ------------------------------------------------------------- */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="news" element={<AdminNewsListPage />} />
        <Route path="news/create" element={<AdminNewsEditorPage />} />
        <Route path="news/:id/edit" element={<AdminNewsEditorPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="events" element={<AdminEventsPage />} />
        <Route path="achievements" element={<AdminAchievementsPage />} />
        <Route path="programs" element={<AdminProgramsPage />} />
        <Route path="teachers" element={<AdminTeachersPage />} />
        <Route path="facilities" element={<AdminFacilitiesPage />} />
        <Route path="galleries" element={<AdminGalleriesPage />} />
        <Route path="media" element={<AdminMediaPage />} />
        <Route path="pages" element={<AdminPagesEditorPage />} />
        <Route path="homepage" element={<AdminHomepageEditorPage />} />
        <Route path="contacts" element={<AdminContactsPage />} />
        <Route path="ppdb" element={<AdminPpdbPage />} />
        <Route path="bkk" element={<AdminBkkPage />} />
        <Route path="downloads" element={<AdminDownloadsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="audit-logs" element={<AdminAuditLogsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>
      </Routes>
      </Suspense>
    </>
  );
};
