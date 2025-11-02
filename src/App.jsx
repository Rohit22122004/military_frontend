import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Inbox from './pages/Inbox';
import SendMessage from './pages/SendMessage';
import './index.css';

// Simple HomeRedirect component
const HomeRedirect = () => {
  return <Navigate to="/login" replace />;
};

// Main AppContent component with routes
const AppContent = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/send" element={<SendMessage />} />
            <Route 
              path="*" 
              element={
                <div className="text-center py-12">
                  <h1 className="text-4xl font-bold text-gray-900">404</h1>
                  <p className="mt-2 text-lg text-gray-600">Page not found</p>
                </div>
              } 
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

// Main App component
function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;