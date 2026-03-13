import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SeatBooking from './pages/SeatBooking';
import MeetingRooms from './pages/MeetingRooms';
import QRCodeScanner from './pages/QRCodeScanner';
import MyBookings from './pages/MyBookings';

//jjj

import Analytics from './pages/Analytics';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes Wrapper */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="seats" element={<SeatBooking />} />
          <Route path="rooms" element={<MeetingRooms />} />
          <Route path="scan" element={<QRCodeScanner />} />
          <Route path="my-bookings" element={<MyBookings />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
