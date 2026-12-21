import React, { useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider, useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { CartProvider } from '@/hooks/useCart';
import { BasketProvider, useBasket } from '@/hooks/useBasket';
import BasketDrawer from '@/components/BasketDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import { triggerStripe } from '@/lib/checkout';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import SecuritySuiteLogin from '@/pages/SecuritySuiteLogin';
import SignUpPage from '@/pages/SignUpPage';
import ContactPage from '@/pages/ContactPage'; 
import HybridCoursesPage from '@/pages/HybridCoursesPage';
import SelfStudyModulesPage from '@/pages/SelfStudyModulesPage';
import InstructorLedPage from '@/pages/InstructorLedPage';
import CompTIACertificationsPage from '@/pages/CompTIACertificationsPage';
import CertNexusCertificationsPage from '@/pages/CertNexusCertificationsPage';
import PricingPage from '@/pages/PricingPage';
import LeadMagnetPage from '@/pages/LeadMagnetPage';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import PreLaunchChecklist from '@/pages/PreLaunchChecklist';
import MarketingInsights from '@/pages/MarketingInsights';
import PlanLogicGuide from '@/pages/PlanLogicGuide';
import SecurityCalendar from '@/pages/security-suite/SecurityCalendar';
import LinkedinMarketingGenerator from '@/pages/LinkedinMarketingGenerator';
import VCISOPage from '@/pages/VCISOPage';
import DORAComplianceSprintPage from '@/pages/DORAComplianceSprintPage';
import NIS2CompliancePage from '@/pages/NIS2CompliancePage';
import ComingSoonPage from '@/pages/ComingSoonPage';
import FortifyLearnPage from '@/pages/FortifyLearnPage';
import FortifyOnePage from '@/pages/FortifyOnePage';
import StorePage from '@/pages/StorePage';
import CySAPlusLabsPage from '@/pages/CySAPlusLabsPage';
import SecurityPlusLabsPage from '@/pages/SecurityPlusLabsPage';
import NetworkPlusLabsPage from '@/pages/NetworkPlusLabsPage';
import APlusCore1LabsPage from '@/pages/APlusCore1LabsPage';
import APlusCore2LabsPage from '@/pages/APlusCore2LabsPage';
import WhatIsAComptiaPbqPage from '@/pages/WhatIsAComptiaPbqPage';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import usePageTracking from '@/hooks/usePageTracking';

import ProtectedRoute from '@/components/ProtectedRoute';
import AuthErrorInterceptor from '@/components/AuthErrorInterceptor';

import SecurityDashboard from '@/pages/security-suite/SecurityDashboard';
import ComplianceAssessments from '@/pages/security-suite/ComplianceAssessments';
import VendorRiskManagement from '@/pages/security-suite/VendorRiskManagement';
import VendorDetailsPage from '@/pages/security-suite/VendorDetailsPage';
import VendorAssessmentWizard from '@/pages/security-suite/VendorAssessmentWizard';
import VendorAssessmentReport from '@/pages/security-suite/VendorAssessmentReport';
import SecuritySettings from '@/pages/security-suite/SecuritySettings';
import SecurityReports from '@/pages/security-suite/SecurityReports';
import AssessmentReport from '@/pages/security-suite/AssessmentReport';
import AdminHomePage from '@/pages/AdminHomePage';
import AdminLogin from '@/pages/AdminLogin';

import AdminPlatformPage from '@/pages/AdminPlatformPage';
import AdminPagesList from '@/pages/AdminPagesList';
import StrategicRoadmap from '@/pages/StrategicRoadmap';
import FullAdminDashboard from '@/pages/FullAdminDashboard';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, session } = useAuth();
  
  usePageTracking();

  const handleSignOut = useCallback(async () => {
    await signOut();
    navigate('/fortify-one/login', { 
      state: { 
        from: location, 
        message: 'Your session has expired. Please sign in again.' 
      },
      replace: true 
    });
  }, [signOut, navigate, location]);

  useEffect(() => {
    if (!session && localStorage.getItem('sb-aixxbakynzjkdezzklbk-auth-token')) {
      supabase.auth.signOut();
    }
  }, [session]);

  const isFortifyOnePage = location.pathname.startsWith('/fortify-one/') || location.pathname === '/fortifyone' && 
                              location.pathname !== '/fortify-one' && 
                              location.pathname !== '/fortify-one/login' &&
                              location.pathname !== '/fortify-one/signup';
  const isAdminPage = location.pathname.startsWith('/admin');

  // Homepage uses the standard fixed-navbar offset. (Was pt-0 for the old
  // immersive dark hero, which self-handled the offset; the new white
  // FortifyLearn hero needs the normal pt-24 like every other page.)
  const mainPaddingClass = isFortifyOnePage || isAdminPage ? "pt-20" : "pt-24";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isAdminPage && <Navbar />}
      
      <div className={`flex-grow ${mainPaddingClass}`}>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/training/hybrid" element={<HybridCoursesPage />} />
            <Route path="/training/self-study" element={<SelfStudyModulesPage />} />
            <Route path="/training/instructor-led" element={<InstructorLedPage />} />
            <Route path="/training/comptia-certifications" element={<CompTIACertificationsPage />} />
            <Route path="/training/certnexus-certifications" element={<CertNexusCertificationsPage />} />
            <Route path="/fortify-one" element={<Navigate to="/fortifyone" replace />} />
            <Route path="/fortify-one/login" element={<SecuritySuiteLogin />} />
            <Route path="/login" element={<SecuritySuiteLogin />} />
            <Route path="/fortify-one/signup" element={<SignUpPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/vciso" element={<VCISOPage />} />
            <Route path="/dora-compliance" element={<DORAComplianceSprintPage />} />
            <Route path="/nis2-compliance" element={<NIS2CompliancePage />} />
            <Route path="/fortifylearn" element={<FortifyLearnPage />} />
            <Route path="/pbq-engine" element={<Navigate to="/fortifylearn" replace />} />
            <Route path="/fortifyone" element={<FortifyOnePage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/comptia-cysa-plus-labs" element={<CySAPlusLabsPage />} />
            <Route path="/comptia-security-plus-labs" element={<SecurityPlusLabsPage />} />
            <Route path="/comptia-network-plus-labs" element={<NetworkPlusLabsPage />} />
            <Route path="/comptia-aplus-core1-labs" element={<APlusCore1LabsPage />} />
            <Route path="/comptia-aplus-core2-labs" element={<APlusCore2LabsPage />} />
            <Route path="/what-is-a-comptia-pbq" element={<WhatIsAComptiaPbqPage />} />
            <Route path="/coming-soon" element={<ComingSoonPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            
            <Route path="/fortify-one/dashboard" element={<ProtectedRoute><SecurityDashboard /></ProtectedRoute>} />
            <Route path="/fortify-one/compliance" element={<ProtectedRoute><ComplianceAssessments /></ProtectedRoute>} />
            <Route path="/fortify-one/vendor-risk" element={<ProtectedRoute><VendorRiskManagement /></ProtectedRoute>} />
            <Route path="/fortify-one/vendor-risk/:vendorId" element={<ProtectedRoute><VendorDetailsPage /></ProtectedRoute>} />
            <Route path="/fortify-one/vendor-assessment/:questionnaireId" element={<ProtectedRoute><VendorAssessmentWizard /></ProtectedRoute>} />
            <Route path="/fortify-one/vendor-assessment-report/:questionnaireId" element={<ProtectedRoute><VendorAssessmentReport /></ProtectedRoute>} />
            <Route path="/fortify-one/settings" element={<ProtectedRoute><SecuritySettings /></ProtectedRoute>} />
            <Route path="/fortify-one/reports" element={<ProtectedRoute><SecurityReports /></ProtectedRoute>} />
            <Route path="/fortify-one/assessment-report/:id" element={<ProtectedRoute><AssessmentReport /></ProtectedRoute>} />
            <Route path="/fortify-one/calendar" element={<ProtectedRoute><SecurityCalendar /></ProtectedRoute>} />

            {/* Legacy /security-suite/* redirects → /fortify-one/* */}
            <Route path="/security-suite" element={<Navigate to="/fortifyone" replace />} />
            <Route path="/security-suite/login" element={<Navigate to="/fortify-one/login" replace />} />
            <Route path="/security-suite/signup" element={<Navigate to="/fortify-one/signup" replace />} />
            <Route path="/security-suite/dashboard" element={<Navigate to="/fortify-one/dashboard" replace />} />
            <Route path="/security-suite/compliance" element={<Navigate to="/fortify-one/compliance" replace />} />
            <Route path="/security-suite/vendor-risk" element={<Navigate to="/fortify-one/vendor-risk" replace />} />
            <Route path="/security-suite/settings" element={<Navigate to="/fortify-one/settings" replace />} />
            <Route path="/security-suite/reports" element={<Navigate to="/fortify-one/reports" replace />} />
            <Route path="/security-suite/calendar" element={<Navigate to="/fortify-one/calendar" replace />} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminHomePage /></ProtectedRoute>} />
            <Route path="/admin/crm" element={<Navigate to="/admin" replace />} />
            <Route path="/admin/platform" element={<ProtectedRoute adminOnly={true}><AdminPlatformPage /></ProtectedRoute>} />
            <Route path="/admin/pages" element={<ProtectedRoute adminOnly={true}><AdminPagesList /></ProtectedRoute>} />
            <Route path="/admin/legacy" element={<ProtectedRoute adminOnly={true}><FullAdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/pre-launch-checklist" element={<ProtectedRoute adminOnly={true}><PreLaunchChecklist /></ProtectedRoute>} />
            <Route path="/admin/marketing-insights" element={<ProtectedRoute adminOnly={true}><MarketingInsights /></ProtectedRoute>} />
            <Route path="/admin/plan-logic-guide" element={<ProtectedRoute adminOnly={true}><PlanLogicGuide /></ProtectedRoute>} />
            <Route path="/admin/strategic-roadmap" element={<ProtectedRoute adminOnly={true}><StrategicRoadmap /></ProtectedRoute>} />
            <Route path="/admin/linkedin-marketing" element={<ProtectedRoute adminOnly={true}><LinkedinMarketingGenerator /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>

      {!isAdminPage && <Footer />}
      <CookieConsentBanner />
      <Toaster />
    </div>
  );
}

// ── Basket layer ─────────────────────────────────────────────────────────────
// Mounts the one basket drawer for the whole site. Checkout goes straight to
// Stripe when a session already exists; otherwise the extracted CheckoutModal
// collects sign-in / sign-up first, exactly as the old StorePage did.
function BasketLayer() {
  const { items, openDrawer, closeDrawer } = useBasket();
  const { session } = useAuth();
  const [authOpen, setAuthOpen] = React.useState(false);

  // A new buyer returning from the sign-up confirmation email arrives on
  // ?basket=open (see BASKET_RETURN_PATH in CheckoutModal). Reopen the basket
  // once, then drop the flag so a refresh or a shared link does not reopen it.
  // The hash is kept as it is: Supabase may still be reading its tokens from it.
  const location = useLocation();
  const navigate = useNavigate();
  const wantsBasket = new URLSearchParams(location.search).get('basket') === 'open';
  React.useEffect(() => {
    if (!wantsBasket) return;
    if (items.length) openDrawer();
    const next = new URLSearchParams(location.search);
    next.delete('basket');
    navigate({ pathname: location.pathname, search: next.toString(), hash: location.hash }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantsBasket]);

  const handleCheckout = React.useCallback(async () => {
    if (!items.length) return;
    if (session) {
      await triggerStripe(items, session);
      return;
    }
    closeDrawer();
    setAuthOpen(true);
  }, [items, session, closeDrawer]);

  return (
    <>
      <BasketDrawer onCheckout={handleCheckout} />
      {authOpen && <CheckoutModal basket={items} onClose={() => setAuthOpen(false)} />}
    </>
  );
}

function App() {
  return (
    <Router>
      <CartProvider>
        <BasketProvider>
          <AuthProvider>
            <AuthErrorInterceptor>
              <AppContent />
              <BasketLayer />
            </AuthErrorInterceptor>
          </AuthProvider>
        </BasketProvider>
      </CartProvider>
    </Router>
  );
}

export default App;