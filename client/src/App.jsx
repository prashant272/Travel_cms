import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import BookingList from './pages/BookingList';
import Booking360 from './pages/Booking360';
import NewBooking from './pages/NewBooking';
import Customers from './pages/Customers';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="bookings" element={<BookingList />} />
            <Route path="bookings/new" element={<NewBooking />} />
            <Route path="bookings/:id" element={<Booking360 />} />
            <Route path="customers" element={<Customers />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
