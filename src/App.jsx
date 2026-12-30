import React, { lazy, Suspense, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider, useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { CartProvider } from '@/hooks/useCart';
import { BasketProvider, useBasket } from '@/hooks/useBasket';
import BasketDrawer from '@/components/BasketDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import { triggerStripe } from '@/lib/checkout';

import ProvantNotFoundPage from '@/provant/ProvantNotFoundPage';
import ProvantLoginPage, { ProvantLearnSignIn, ProvantGrcSignIn } from '@/provant/ProvantLoginPage';
import ProvantConsultancyPage from '@/provant/ProvantConsultancyPage';
import ProvantAiPage from '@/provant/ProvantAiPage';
import ProvantLearnPage from '@/provant/ProvantLearnPage';
import ProvantGrcPage from '@/provant/ProvantGrcPage';
import ProvantCertPage from '@/provant/ProvantCertPage';
import ProvantStorePage from '@/provant/ProvantStorePage';
import ProvantTrainingPage from '@/provant/ProvantTrainingPage';
import ProvantHomeV2Page from '@/provant/ProvantHomeV2Page';
import ProvantContactPage from '@/provant/ProvantContactPage';
import ProvantPbqPage from '@/provant/ProvantPbqPage';
import ProvantShapingPage from '@/provant/ProvantShapingPage';
import ProvantFooter from '@/provant/ProvantFooter';
import { Band } from '@/provant/parts';
import ProvantPrivacyPage from '@/provant/ProvantPrivacyPage';
import ProvantTermsPage from '@/provant/ProvantTermsPage';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import usePageTracking from '@/hooks/usePageTracking';

import ProtectedRoute from '@/components/ProtectedRoute';
import AuthErrorInterceptor from '@/components/AuthErrorInterceptor';

// The admin screens are only needed at /admin, so they are fetched there and kept out of what every visitor downloads.
const PreLaunchChecklist = lazy(() => import('@/pages/PreLaunchChecklist'));
const MarketingInsights = lazy(() => import('@/pages/MarketingInsights'));
const PlanLogicGuide = lazy(() => import('@/pages/PlanLogicGuide'));
const LinkedinMarketingGenerator = lazy(() => import('@/pages/LinkedinMarketingGenerator'));
const AdminHomePage = lazy(() => import('@/pages/AdminHomePage'));
const AdminLogin = lazy(() => import('@/pages/AdminLogin'));
const AdminPlatformPage = lazy(() => import('@/pages/AdminPlatformPage'));
const AdminPagesList = lazy(() => import('@/pages/AdminPagesList'));
const StrategicRoadmap = lazy(() => import('@/pages/StrategicRoadmap'));
const FullAdminDashboard = lazy(() => import('@/pages/FullAdminDashboard'));



// The retired FortifyOne sign-in and sign-up addresses go to the Provant sign-in page.
function ToLearnSignIn() {
  return <Navigate to="/login" replace />;
}

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, session } = useAuth();
  
  usePageTracking();

  const handleSignOut = useCallback(async () => {
    await signOut();
    navigate('/', { replace: true });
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
  // Everything outside /admin is a Provant page with its own header and footer;
  // an address the site does not have gets the Provant not-found page.
  const isProvantPage = !isAdminPage;
  const isLegacyApp = isAdminPage;
  const isFramedPage = !isProvantPage && !isLegacyApp;

  // Homepage uses the standard fixed-navbar offset. (Was pt-0 for the old
  // immersive dark hero, which self-handled the offset; the new white
  // FortifyLearn hero needs the normal pt-24 like every other page.)
  const mainPaddingClass = !isLegacyApp ? "" : (isFortifyOnePage || isAdminPage ? "pt-20" : "pt-24");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {isFramedPage && <Band id="tf-frame" />}
      
      <div className={`flex-grow ${mainPaddingClass}${isFramedPage ? ' pvl' : ''}`}>
        <main>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<ProvantHomeV2Page />} />
            <Route path="/home-v1" element={<Navigate to="/" replace />} />
            <Route path="/home-v2" element={<Navigate to="/" replace />} />
            <Route path="/training" element={<ProvantTrainingPage />} />
            {/* The About page was removed for the soft launch (22 Dec 2026, Gaz). */}
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="/training/hybrid" element={<Navigate to="/training" replace />} />
            <Route path="/training/self-study" element={<Navigate to="/training" replace />} />
            <Route path="/training/instructor-led" element={<Navigate to="/training" replace />} />
            <Route path="/training/comptia-certifications" element={<Navigate to="/training" replace />} />
            <Route path="/training/certnexus-certifications" element={<Navigate to="/training" replace />} />
            <Route path="/fortify-one" element={<Navigate to="/grc" replace />} />
            {/* The old FortifyOne screens are retired (20 Dec 2026): most of the tables they read no longer exist. */}
            <Route path="/fortify-one/login" element={<ToLearnSignIn />} />
            <Route path="/fortify-one/signup" element={<ToLearnSignIn />} />
            <Route path="/security-suite/login" element={<ToLearnSignIn />} />
            <Route path="/security-suite/signup" element={<ToLearnSignIn />} />
            <Route path="/fortify-one/*" element={<Navigate to="/grc" replace />} />
            <Route path="/security-suite/*" element={<Navigate to="/grc" replace />} />
            {/* The Provant sign-in page. It signs the visitor in and hands the session to the product they use. */}
            <Route path="/login" element={<ProvantLoginPage />} />
            <Route path="/login/learn" element={<ProvantLearnSignIn />} />
            <Route path="/login/grc" element={<ProvantGrcSignIn />} />
            <Route path="/pricing" element={<Navigate to="/store" replace />} />
            <Route path="/contact" element={<ProvantContactPage />} />
            <Route path="/consultancy" element={<ProvantConsultancyPage />} />
            <Route path="/consultancy/ai" element={<ProvantAiPage />} />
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
            {/* Ideas being weighed for 2027; visitors say which they would use (28 Dec 2026, Gaz). */}
            <Route path="/shaping-2027" element={<ProvantShapingPage />} />
            <Route path="/comptia-cysa-plus-labs" element={<ProvantCertPage key="cysa" certKey="cysa" />} />
            <Route path="/comptia-security-plus-labs" element={<ProvantCertPage key="secplus" certKey="secplus" />} />
            <Route path="/comptia-network-plus-labs" element={<ProvantCertPage key="netplus" certKey="netplus" />} />
            <Route path="/comptia-aplus-core1-labs" element={<ProvantCertPage key="aplus_core1" certKey="aplus_core1" />} />
            <Route path="/comptia-aplus-core2-labs" element={<ProvantCertPage key="aplus_core2" certKey="aplus_core2" />} />
            <Route path="/what-is-a-comptia-pbq" element={<ProvantPbqPage />} />
            <Route path="/coming-soon" element={<Navigate to="/" replace />} />
            <Route path="/privacy-policy" element={<ProvantPrivacyPage />} />
            <Route path="/terms-of-service" element={<ProvantTermsPage />} />
            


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
            <Route path="*" element={<ProvantNotFoundPage />} />
          </Routes>
          </Suspense>
        </main>
      </div>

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

// Everything inside the router. The browser wraps it in BrowserRouter below;
// the build-time renderer (src/entry-prerender.jsx) wraps it in StaticRouter.
export function AppShell() {
  return (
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
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
