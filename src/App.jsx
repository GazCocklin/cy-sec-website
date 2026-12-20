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
import ProvantHomePage from '@/provant/ProvantHomePage';
import ProvantConsultancyPage from '@/provant/ProvantConsultancyPage';
import ProvantLearnPage from '@/provant/ProvantLearnPage';
import ProvantGrcPage from '@/provant/ProvantGrcPage';
import ProvantCertPage from '@/provant/ProvantCertPage';
import ProvantStorePage from '@/provant/ProvantStorePage';
import ProvantTrainingPage from '@/provant/ProvantTrainingPage';
import ProvantAboutPage from '@/provant/ProvantAboutPage';
import ProvantHomeV2Page from '@/provant/ProvantHomeV2Page';
import ProvantContactPage from '@/provant/ProvantContactPage';
import ProvantPbqPage from '@/provant/ProvantPbqPage';
import ProvantFooter from '@/provant/ProvantFooter';
import { Band } from '@/provant/parts';
import SecuritySuiteLogin from '@/pages/SecuritySuiteLogin';
import SignUpPage from '@/pages/SignUpPage';
import LeadMagnetPage from '@/pages/LeadMagnetPage';
import ProvantPrivacyPage from '@/provant/ProvantPrivacyPage';
import ProvantTermsPage from '@/provant/ProvantTermsPage';
import PreLaunchChecklist from '@/pages/PreLaunchChecklist';
import MarketingInsights from '@/pages/MarketingInsights';
import PlanLogicGuide from '@/pages/PlanLogicGuide';
import SecurityCalendar from '@/pages/security-suite/SecurityCalendar';
import LinkedinMarketingGenerator from '@/pages/LinkedinMarketingGenerator';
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

// /login used to be a separate sign-in page. Sign-in, sign-up and password reset all
// live in Provant Learn, so this just sends people there.
function ToLearnSignIn() {
  React.useEffect(() => { window.location.replace('https://fortifylearn.co.uk'); }, []);
  return null;
}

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
  // Provant rebuild. Three kinds of page:
  //  - rebuilt pages carry their own Provant header and footer (isProvantPage);
  //  - the legacy sign-in screens, the signed-in FortifyOne screens and /admin
  //    keep the legacy Navbar and Footer (isLegacyApp);
  //  - every other public page is not rebuilt yet, so it sits under the Provant
  //    header band and footer until it is (isFramedPage).
  const PROVANT_PATHS = ['/login', '/', '/home-v1', '/consultancy', '/learn', '/grc', '/store', '/training', '/about', '/contact', '/what-is-a-comptia-pbq', '/privacy-policy', '/terms-of-service',
    '/comptia-cysa-plus-labs', '/comptia-security-plus-labs', '/comptia-network-plus-labs',
    '/comptia-aplus-core1-labs', '/comptia-aplus-core2-labs'];
  const isProvantPage = PROVANT_PATHS.includes(location.pathname);
  const isLegacyApp = isAdminPage || location.pathname.startsWith('/fortify-one/');
  const isFramedPage = !isProvantPage && !isLegacyApp;

  // Homepage uses the standard fixed-navbar offset. (Was pt-0 for the old
  // immersive dark hero, which self-handled the offset; the new white
  // FortifyLearn hero needs the normal pt-24 like every other page.)
  const mainPaddingClass = !isLegacyApp ? "" : (isFortifyOnePage || isAdminPage ? "pt-20" : "pt-24");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isAdminPage && isLegacyApp && <Navbar />}
      {isFramedPage && <Band id="tf-frame" />}
      
      <div className={`flex-grow ${mainPaddingClass}${isFramedPage ? ' pvl' : ''}`}>
        <main>
          <Routes>
            <Route path="/" element={<ProvantHomeV2Page />} />
            <Route path="/home-v1" element={<ProvantHomePage />} />
            <Route path="/home-v2" element={<Navigate to="/" replace />} />
            <Route path="/training" element={<ProvantTrainingPage />} />
            <Route path="/about" element={<ProvantAboutPage />} />
            <Route path="/training/hybrid" element={<Navigate to="/training" replace />} />
            <Route path="/training/self-study" element={<Navigate to="/training" replace />} />
            <Route path="/training/instructor-led" element={<Navigate to="/training" replace />} />
            <Route path="/training/comptia-certifications" element={<Navigate to="/training" replace />} />
            <Route path="/training/certnexus-certifications" element={<Navigate to="/training" replace />} />
            <Route path="/fortify-one" element={<Navigate to="/grc" replace />} />
            <Route path="/fortify-one/login" element={<SecuritySuiteLogin />} />
            {/* One sign-in, in Provant Learn. vercel.json redirects /login at the edge; this covers in-app navigation. */}
            <Route path="/login" element={<ToLearnSignIn />} />
            <Route path="/fortify-one/signup" element={<SignUpPage />} />
            <Route path="/pricing" element={<Navigate to="/store" replace />} />
            <Route path="/contact" element={<ProvantContactPage />} />
            <Route path="/consultancy" element={<ProvantConsultancyPage />} />
            <Route path="/learn" element={<ProvantLearnPage />} />
            <Route path="/grc" element={<ProvantGrcPage />} />
            {/* Old addresses of pages folded into the Provant rebuild */}
            <Route path="/vciso" element={<Navigate to="/consultancy#vciso" replace />} />
            <Route path="/dora-compliance" element={<Navigate to="/consultancy#dora" replace />} />
            <Route path="/nis2-compliance" element={<Navigate to="/consultancy#nis2" replace />} />
            <Route path="/fortifylearn" element={<Navigate to="/learn" replace />} />
            <Route path="/pbq-engine" element={<Navigate to="/learn" replace />} />
            <Route path="/fortifyone" element={<Navigate to="/grc" replace />} />
            <Route path="/store" element={<ProvantStorePage />} />
            <Route path="/comptia-cysa-plus-labs" element={<ProvantCertPage key="cysa" certKey="cysa" />} />
            <Route path="/comptia-security-plus-labs" element={<ProvantCertPage key="secplus" certKey="secplus" />} />
            <Route path="/comptia-network-plus-labs" element={<ProvantCertPage key="netplus" certKey="netplus" />} />
            <Route path="/comptia-aplus-core1-labs" element={<ProvantCertPage key="aplus_core1" certKey="aplus_core1" />} />
            <Route path="/comptia-aplus-core2-labs" element={<ProvantCertPage key="aplus_core2" certKey="aplus_core2" />} />
            <Route path="/what-is-a-comptia-pbq" element={<ProvantPbqPage />} />
            <Route path="/coming-soon" element={<Navigate to="/" replace />} />
            <Route path="/privacy-policy" element={<ProvantPrivacyPage />} />
            <Route path="/terms-of-service" element={<ProvantTermsPage />} />
            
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
            <Route path="/security-suite" element={<Navigate to="/grc" replace />} />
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

      {!isAdminPage && isLegacyApp && <Footer />}
      {isFramedPage && <ProvantFooter />}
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
  const { items, closeDrawer } = useBasket();
  const { session } = useAuth();
  const [authOpen, setAuthOpen] = React.useState(false);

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