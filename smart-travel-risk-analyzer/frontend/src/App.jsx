import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import AskSentinelChatbot from './components/AskSentinelChatbot';
import Home from './pages/Home';
import Analyze from './pages/Analyze';
import RiskResult from './pages/RiskResult';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import OfflineVault from './pages/OfflineVault';
import ItineraryPlanner from './pages/ItineraryPlanner';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Router>
      <div className="bg-[#070A11] font-body-md text-on-surface min-h-screen flex flex-col relative">
        <Navbar />
        <main className="flex-1 w-full pt-16">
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
        </main>
        
        {/* Global Floating AI Travel Safety Concierge Widget */}
        <AskSentinelChatbot />
      </div>
    </Router>
    </ErrorBoundary>
  );
}

export default App;

