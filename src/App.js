import './index.css';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Profile';
import AuthenticatedRoute from './components/AuthenticatedRoute';
import styled from 'styled-components';

function App() {
  return (
    <AppWrapper>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<AuthenticatedRoute><Login /></AuthenticatedRoute>} />
        <Route path='/signup' element={<AuthenticatedRoute><Signup /></AuthenticatedRoute>} />
        <Route path='/profile/:userId' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </AppWrapper>
  );
}

export default App;

const AppWrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
`