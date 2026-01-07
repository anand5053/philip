import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Layout from "./layout/Layout";
import "./App.css";
import { ThemeProvider } from "@/components/theme-provider";
import Index from "@/pages/index";
import WhatsAppButton from "@/components/WhatsAppButton";
import SplashScreen from "@/components/SplashScreen";
import Preschool from "@/pages/Program_page/Preschool_Piano";
import Kids_teens from "@/pages/Program_page/Kids_teens";
import Adult from "@/pages/Program_page/Adult";
import Professional from "@/pages/Program_page/Professional";
import Career from "@/pages/Careers";
import Online_class from "@/pages/Online_class";
import Gallery from "@/pages/Gallery";
import Contact_us from "@/pages/landing_sections/Contact_us";
import { AdminPanel, AdminLogin, ContactManagement, CertificateAdmin, StudentAdmin, ProfessionalInquiriesAdmin, CareerAdmin, GalleryAdmin, CareerApplicationsAdmin } from "@/admin";
import ChangePassword from "@/admin/ChangePassword";
import AdminLayout from "@/admin/AdminLayout";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ThankYou from "@/pages/ThankYou";

// Simple admin protection component
const AdminRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  return isAdmin ? children : <AdminLogin />;
};

function App() {

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>

      <GoogleAnalytics />
        {/* Show WhatsApp button only if NOT admin route */}
        {!isAdminRoute && <WhatsAppButton />}
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route element={<Layout />}>
           <Route index element={<Index />} />

            <Route path="/preschool" element={<Preschool />} />
            <Route path="/kids_teens" element={<Kids_teens />} />
            <Route path="/adult" element={<Adult />} />
            <Route path="/professional" element={<Professional />} />
            <Route path="/career" element={<Career />} />
            <Route path="/online_class" element={<Online_class />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact_us />} />
             <Route path="thank-you" element={<ThankYou />} />
            <Route path="/admin/login" element={<AdminLogin />} />
          </Route>
          <Route path="/admin" element={<AdminRoute><AdminLayout><AdminPanel /></AdminLayout></AdminRoute>} />
          <Route path="/admin/contacts" element={<AdminRoute><AdminLayout><ContactManagement /></AdminLayout></AdminRoute>} />
          <Route path="/admin/certificates" element={<AdminRoute><AdminLayout><CertificateAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/students" element={<AdminRoute><AdminLayout><StudentAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/professional-inquiries" element={<AdminRoute><AdminLayout><ProfessionalInquiriesAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/careers" element={<AdminRoute><AdminLayout><CareerAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/gallery" element={<AdminRoute><AdminLayout><GalleryAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/career-applications" element={<AdminRoute><AdminLayout><CareerApplicationsAdmin /></AdminLayout></AdminRoute>} />
          <Route path="/admin/change-password" element={<AdminRoute><AdminLayout><ChangePassword /></AdminLayout></AdminRoute>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;