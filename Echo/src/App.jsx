import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SharedLayout } from './components/SharedLayout';
import { LoginPage } from './pages/LoginPage';

// Client Pages
import { ClientTickets } from './pages/client/Tickets';
import { ClientApply } from './pages/client/Apply';
import { ClientAccount } from './pages/client/Account';
import { ClientChat } from './pages/client/Chat';

// Admin Pages
import { AdminTickets } from './pages/admin/Tickets';
import { AdminReview } from './pages/admin/Review';
import { AdminReports } from './pages/admin/Reports';
import { AdminChat } from './pages/admin/Chat';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route path="/" element={<LoginPage />} />

        {/* Client Routes */}
        <Route
          path="/client/*"
          element={
            <SharedLayout role="client">
              <Routes>
                <Route path="tickets" element={<ClientTickets />} />
                <Route path="apply" element={<ClientApply />} />
                <Route path="account" element={<ClientAccount />} />
                <Route path="chat" element={<ClientChat />} />
                <Route path="/" element={<Navigate to="tickets" replace />} />
              </Routes>
            </SharedLayout>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/*"
          element={
            <SharedLayout role="admin">
              <Routes>
                <Route path="tickets" element={<AdminTickets />} />
                <Route path="review" element={<AdminReview />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="chat" element={<AdminChat />} />
                <Route path="/" element={<Navigate to="review" replace />} />
              </Routes>
            </SharedLayout>
          }
        />

        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
