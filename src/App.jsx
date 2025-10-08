import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './users/pages/Home';
import Preloader from './components/Preloader';
import { useEffect, useState } from 'react';
import Auth from './pages/Auth';
import Pnf from './pages/Pnf';
import AllBooks from './users/pages/AllBooks';
import ViewBook from './users/pages/ViewBook';
import Profile from './users/pages/Profile';
import Careers from './users/pages/Careers';
import Contact from './users/pages/Contact';
import AdminDasboard from './admin/pages/AdminDasboard';
import CareerAdmin from './admin/pages/CareerAdmin';
import ResourceAdmin from './admin/pages/ResourceAdmin';
import SettingAdmin from './admin/pages/SettingAdmin';

function App() {
  // FIX 1: Use camelCase for the state setter
  const [loading, setLoading] = useState(true);

  // FIX 2: Add empty dependency array []
  useEffect(() => {
    // Note: This 7-second delay is still not ideal for UX.
    // In a real app, you would set loading to false after an API call.
    const timer = setTimeout(() => {
      setLoading(false);
    }, 7000);

    // Cleanup function to prevent memory leaks
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Routes>
        <Route path='/' element={loading ? <Preloader /> : <Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/all-books' element={<AllBooks />} />
        <Route path='/book/:id/view' element={<ViewBook />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/admin-dashboard' element={loading ? <Preloader /> : <AdminDasboard />} />
        <Route path='/admin-resources' element={<ResourceAdmin />} />
        <Route path='/admin-careers' element={<CareerAdmin />} />
        <Route path='/admin-settings' element={<SettingAdmin />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>
    </>
  );
}

export default App;