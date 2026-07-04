import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CreateBooking from "./pages/CreateBooking";
import BookingList from "./pages/BookingList";
import TrackParcel from "./pages/TrackParcel";
import ReceiverChecker from "./pages/ReceiverChecker";
import MonthlyReport from "./pages/MonthlyReport";
import Customers from "./pages/Customers";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/booking" element={<CreateBooking />} />
        <Route path="/bookings" element={<BookingList />} />
        <Route path="/track" element={<TrackParcel />} />
        <Route path="/receiver" element={<ReceiverChecker />} />
        <Route path="/report" element={<MonthlyReport />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;