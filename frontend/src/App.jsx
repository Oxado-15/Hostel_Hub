import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import StudentHome from './pages/StudentHome';
import RoomDetails from './pages/RoomDetails';
import AdminDashboard from './pages/AdminDashboard';
import AboutMe from './pages/AboutMe';
import SavedRooms from './pages/SavedRooms';
import NotInterested from './pages/NotInterested';
import Housefull from './pages/Housefull';
import MyRequests from './pages/MyRequests';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/home" element={<StudentHome />} />
        <Route path="/room/:id" element={<RoomDetails />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/about-me" element={<AboutMe />} />
        <Route path="/saved" element={<SavedRooms />} />
        <Route path="/not-interested" element={<NotInterested />} />
        <Route path="/housefull" element={<Housefull />} />
        <Route path="/my-requests" element={<MyRequests />} />
        {/* We will add more routes here later */}
      </Routes>
    </Router>
  );
}

export default App;
