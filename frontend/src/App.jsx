import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UploadTrades from './pages/UploadTrades'
import Reports from './pages/Reports'
import Layout from './components/Layout'
// import './App.css'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage/>} />
          <Route path="/signup" element={<Signup/>} />  
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<Layout/>}>
            <Route index element={<Dashboard />} />
            <Route path="upload-trade" element={<UploadTrades />} />
            <Route path="reports" element={<Reports />} />


            {/* Add more nested routes as needed */}
          </Route>

        
          {/* Add more routes as needed */}
        </Routes>
      </Router>
    </>
  )
}

export default App
