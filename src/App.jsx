import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import User from './pages/User';
import MedicineManagement from './pages/MedicineManagement';
import AddMedicine from './pages/AddMedicine';
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<User />} />
          <Route path="/medicine-management" element={<MedicineManagement />} />
          <Route path="/add-medicine" element={<AddMedicine />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
