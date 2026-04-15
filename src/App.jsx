import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Home from '@/pages/Home';
import WeeklyPoolService from '@/pages/WeeklyPoolService';
import Contact from '@/pages/Contact';
import Pumps from '@/pages/upgrades/Pumps';
import Filters from '@/pages/upgrades/Filters';
import Heaters from '@/pages/upgrades/Heaters';
import Automation from '@/pages/upgrades/Automation';
import SaltwaterPools from '@/pages/upgrades/SaltwaterPools';
import TileCleaning from '@/pages/upgrades/TileCleaning';
import AcidChlorineWash from '@/pages/upgrades/AcidChlorineWash';
import ScrollToTop from '@/components/ScrollToTop';
// Add page imports here

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weekly-pool-service" element={<WeeklyPoolService />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/upgrades/pumps" element={<Pumps />} />
      <Route path="/upgrades/filters" element={<Filters />} />
      <Route path="/upgrades/heaters" element={<Heaters />} />
      <Route path="/upgrades/automation" element={<Automation />} />
      <Route path="/upgrades/saltwater-pools" element={<SaltwaterPools />} />
      <Route path="/upgrades/tile-cleaning" element={<TileCleaning />} />
      <Route path="/upgrades/acid-chlorine-wash" element={<AcidChlorineWash />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
    </>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App