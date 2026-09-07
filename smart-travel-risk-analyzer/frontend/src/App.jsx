import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AskSentinelChatbot from './components/AskSentinelChatbot';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

const Home = lazy(() => import('./pages/Home'));
const Analyze = lazy(() => import('./pages/Analyze'));
const RiskResult = lazy(() => import('./pages/RiskResult'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const OfflineVault = lazy(() => import('./pages/OfflineVault'));
const ItineraryPlanner = lazy(() => import('./pages/ItineraryPlanner'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center text-cyan-400">
    <Loader2 className="w-8 h-8 animate-spin" />
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <Router>
      <div className="bg-[#070A11] font-body-md text-on-surface min-h-screen flex flex-col relative">
        <Navbar />
        <main className="flex-1 w-full pt-16">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/analyze" element={<Analyze />} />
              <Route path="/analysis/:id" element={<RiskResult />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetails />} />
              <Route path="/offline" element={<OfflineVault />} />
              <Route path="/itinerary" element={<ItineraryPlanner />} />
              
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        
        {/* Global Floating AI Travel Safety Concierge Widget */}
        <AskSentinelChatbot />
      </div>
    </Router>
    </ErrorBoundary>
  );
}

export default App;

