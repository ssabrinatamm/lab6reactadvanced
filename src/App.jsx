import './App.css'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import { AppBar, Toolbar, Typography, Badge, Box } from "@mui/material";
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import Home from './pages/Home';
import EmployeeManagement from './pages/EmployeeManagement';
import NameInput from './components/NameInput';
import { NameProvider} from './context/NameContext';

function App() {

  return (
    <> 
    <NameProvider> 
      <BrowserRouter>
          <Header />
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/EmployeeManagement" element={<EmployeeManagement />} />
            </Routes>
          <Footer /> 
        </BrowserRouter>
    </NameProvider>
    </>
  )
}

export default App
